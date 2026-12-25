(() => {
  const COLS = 10;
  const ROWS = 20;
  const BLOCK = 30;
  const BEST_KEY = 'tetris_neon_best_v1';

  const SHAPES = {
    I: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    O: [
      [1, 1],
      [1, 1],
    ],
    T: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
    S: [
      [0, 1, 1],
      [1, 1, 0],
      [0, 0, 0],
    ],
    Z: [
      [1, 1, 0],
      [0, 1, 1],
      [0, 0, 0],
    ],
    J: [
      [1, 0, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
    L: [
      [0, 0, 1],
      [1, 1, 1],
      [0, 0, 0],
    ],
  };

  const COLORS = {
    I: '#22d3ee',
    O: '#facc15',
    T: '#a855f7',
    S: '#4ade80',
    Z: '#f43f5e',
    J: '#3b82f6',
    L: '#fb923c',
  };

  const LINE_POINTS = [0, 100, 300, 500, 800];

  const boardCanvas = document.getElementById('board-canvas');
  const boardCtx = boardCanvas.getContext('2d');
  const holdCanvas = document.getElementById('hold-canvas');
  const holdCtx = holdCanvas.getContext('2d');
  const nextCanvas = document.getElementById('next-canvas');
  const nextCtx = nextCanvas.getContext('2d');

  const scoreEl = document.getElementById('score-value');
  const bestEl = document.getElementById('best-value');
  const levelEl = document.getElementById('level-value');
  const linesEl = document.getElementById('lines-value');

  const overlay = document.getElementById('game-overlay');
  const overlayTitle = document.getElementById('overlay-title');
  const overlayMessage = document.getElementById('overlay-message');
  const overlayScoreBox = document.getElementById('overlay-score-box');
  const overlayFinalScore = document.getElementById('overlay-final-score');
  const startBtn = document.getElementById('btn-start');
  const pauseBtn = document.getElementById('btn-pause');
  const soundBtn = document.getElementById('btn-sound');

  // Audio sintetizado ligero con Web Audio API
  let audioCtx = null;
  let soundEnabled = true;

  function playTone(freq, duration = 0.06, type = 'triangle', gainVal = 0.06) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (_) {
      // Ignorar si el navegador bloquea audio antes de interacción
    }
  }

  let board = createEmptyBoard();
  let bag = [];
  let queue = [];
  let current = null;
  let holdType = null;
  let canHold = true;

  let score = 0;
  let bestScore = Number(localStorage.getItem(BEST_KEY) || 0);
  let lines = 0;
  let level = 1;

  let isRunning = false;
  let isPaused = false;
  let isGameOver = false;

  let dropAccumulator = 0;
  let lastTimestamp = 0;
  let rafId = null;

  bestEl.textContent = String(bestScore);

  function createEmptyBoard() {
    return Array.from({ length: ROWS }, () => Array(COLS).fill(null));
  }

  function cloneMatrix(matrix) {
    return matrix.map((row) => [...row]);
  }

  function refillBag() {
    const types = Object.keys(SHAPES);
    for (let i = types.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [types[i], types[j]] = [types[j], types[i]];
    }
    bag.push(...types);
  }

  function takeNextType() {
    if (bag.length < 4) refillBag();
    return bag.shift();
  }

  function ensureQueue() {
    while (queue.length < 3) {
      queue.push(takeNextType());
    }
  }

  function createPiece(type) {
    const matrix = cloneMatrix(SHAPES[type]);
    const x = Math.floor((COLS - matrix[0].length) / 2);
    const y = type === 'I' ? -1 : 0;
    return { type, matrix, x, y };
  }

  function collides(piece, offsetX = 0, offsetY = 0, testMatrix = piece.matrix) {
    for (let r = 0; r < testMatrix.length; r++) {
      for (let c = 0; c < testMatrix[r].length; c++) {
        if (!testMatrix[r][c]) continue;
        const nx = piece.x + c + offsetX;
        const ny = piece.y + r + offsetY;
        if (nx < 0 || nx >= COLS || ny >= ROWS) return true;
        if (ny >= 0 && board[ny][nx] !== null) return true;
      }
    }
    return false;
  }

  function rotateMatrixCW(matrix) {
    const n = matrix.length;
    const rotated = Array.from({ length: n }, () => Array(n).fill(0));
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        rotated[c][n - 1 - r] = matrix[r][c];
      }
    }
    return rotated;
  }

  function spawnPiece() {
    ensureQueue();
    const type = queue.shift();
    ensureQueue();
    current = createPiece(type);
    canHold = true;

    if (collides(current, 0, 0)) {
      triggerGameOver();
    }
    renderPreviews();
  }

  function mergePiece() {
    for (let r = 0; r < current.matrix.length; r++) {
      for (let c = 0; c < current.matrix[r].length; c++) {
        if (!current.matrix[r][c]) continue;
        const by = current.y + r;
        const bx = current.x + c;
        if (by >= 0 && by < ROWS && bx >= 0 && bx < COLS) {
          board[by][bx] = current.type;
        }
      }
    }
  }

  function clearCompletedLines() {
    let cleared = 0;
    for (let r = ROWS - 1; r >= 0; r--) {
      if (board[r].every((cell) => cell !== null)) {
        board.splice(r, 1);
        board.unshift(Array(COLS).fill(null));
        cleared++;
        r++;
      }
    }

    if (cleared > 0) {
      lines += cleared;
      score += LINE_POINTS[cleared] * level;
      level = Math.floor(lines / 10) + 1;
      updateBestScore();
      updateHud();
      playTone(cleared === 4 ? 740 : 520, 0.14, 'square', 0.08);
    } else {
      playTone(210, 0.04, 'triangle', 0.04);
    }
  }

  function updateBestScore() {
    if (score > bestScore) {
      bestScore = score;
      localStorage.setItem(BEST_KEY, String(bestScore));
    }
  }

  function updateHud() {
    scoreEl.textContent = String(score);
    bestEl.textContent = String(bestScore);
    levelEl.textContent = String(level);
    linesEl.textContent = String(lines);
  }

  function getDropIntervalMs() {
    return Math.max(90, 820 - (level - 1) * 65);
  }

  function moveHorizontal(dx) {
    if (!canAct()) return;
    if (!collides(current, dx, 0)) {
      current.x += dx;
      playTone(300, 0.025, 'sine', 0.03);
      render();
    }
  }

  function moveDown(isSoftDrop = false) {
    if (!canAct()) return false;
    if (!collides(current, 0, 1)) {
      current.y += 1;
      if (isSoftDrop) {
        score += 1;
        updateBestScore();
        updateHud();
      }
      render();
      return true;
    }

    mergePiece();
    clearCompletedLines();
    spawnPiece();
    render();
    return false;
  }

  function hardDrop() {
    if (!canAct()) return;
    let dropped = 0;
    while (!collides(current, 0, 1)) {
      current.y += 1;
      dropped++;
    }
    score += dropped * 2;
    updateBestScore();
    updateHud();
    playTone(150, 0.07, 'sawtooth', 0.06);
    mergePiece();
    clearCompletedLines();
    spawnPiece();
    dropAccumulator = 0;
    render();
  }

  function rotateCurrent() {
    if (!canAct() || current.type === 'O') return;
    const rotated = rotateMatrixCW(current.matrix);
    const kicks = [0, -1, 1, -2, 2];
    for (const kickX of kicks) {
      if (!collides(current, kickX, 0, rotated)) {
        current.matrix = rotated;
        current.x += kickX;
        playTone(440, 0.035, 'triangle', 0.04);
        render();
        return;
      }
    }
  }

  function holdCurrent() {
    if (!canAct() || !canHold) return;
    const prevHold = holdType;
    holdType = current.type;
    if (prevHold) {
      current = createPiece(prevHold);
    } else {
      spawnPiece();
    }
    canHold = false;
    playTone(360, 0.05, 'sine', 0.05);
    renderPreviews();
    render();
  }

  function canAct() {
    return isRunning && !isPaused && !isGameOver && current !== null;
  }

  function getGhostY() {
    let gy = current.y;
    while (!collides(current, 0, gy - current.y + 1)) {
      gy++;
    }
    return gy;
  }

  function drawBlock(ctx, x, y, size, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    const pad = 1.5;
    const bx = x * size + pad;
    const by = y * size + pad;
    const bw = size - pad * 2;

    ctx.fillStyle = color;
    ctx.fillRect(bx, by, bw, bw);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.fillRect(bx, by, bw, Math.max(3, bw * 0.18));

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 1;
    ctx.strokeRect(bx + 0.5, by + 0.5, bw - 1, bw - 1);
    ctx.restore();
  }

  function drawGrid() {
    boardCtx.strokeStyle = 'rgba(148, 163, 184, 0.07)';
    boardCtx.lineWidth = 1;
    for (let c = 1; c < COLS; c++) {
      boardCtx.beginPath();
      boardCtx.moveTo(c * BLOCK, 0);
      boardCtx.lineTo(c * BLOCK, ROWS * BLOCK);
      boardCtx.stroke();
    }
    for (let r = 1; r < ROWS; r++) {
      boardCtx.beginPath();
      boardCtx.moveTo(0, r * BLOCK);
      boardCtx.lineTo(COLS * BLOCK, r * BLOCK);
      boardCtx.stroke();
    }
  }

  function render() {
    boardCtx.clearRect(0, 0, boardCanvas.width, boardCanvas.height);
    drawGrid();

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const cell = board[r][c];
        if (cell) {
          drawBlock(boardCtx, c, r, BLOCK, COLORS[cell]);
        }
      }
    }

    if (current && !isGameOver) {
      const ghostY = getGhostY();
      for (let r = 0; r < current.matrix.length; r++) {
        for (let c = 0; c < current.matrix[r].length; c++) {
          if (!current.matrix[r][c]) continue;
          const gy = ghostY + r;
          if (gy >= 0) {
            drawBlock(boardCtx, current.x + c, gy, BLOCK, COLORS[current.type], 0.22);
          }
        }
      }

      for (let r = 0; r < current.matrix.length; r++) {
        for (let c = 0; c < current.matrix[r].length; c++) {
          if (!current.matrix[r][c]) continue;
          const py = current.y + r;
          if (py >= 0) {
            drawBlock(boardCtx, current.x + c, py, BLOCK, COLORS[current.type]);
          }
        }
      }
    }
  }

  function drawMiniPiece(ctx, type, offsetX, offsetY, cellSize) {
    const matrix = SHAPES[type];
    const rows = matrix.length;
    const cols = matrix[0].length;
    const startX = offsetX + (4 - cols) * 0.5;
    const startY = offsetY + (3 - rows) * 0.5;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (matrix[r][c]) {
          drawBlock(ctx, startX + c, startY + r, cellSize, COLORS[type]);
        }
      }
    }
  }

  function renderPreviews() {
    holdCtx.clearRect(0, 0, holdCanvas.width, holdCanvas.height);
    if (holdType) {
      drawMiniPiece(holdCtx, holdType, 0.2, 0.2, 20);
    }

    nextCtx.clearRect(0, 0, nextCanvas.width, nextCanvas.height);
    queue.slice(0, 3).forEach((type, idx) => {
      drawMiniPiece(nextCtx, type, 0.2, idx * 3.4 + 0.3, 19);
    });
  }

  function gameLoop(timestamp) {
    if (!isRunning || isPaused || isGameOver) return;
    if (!lastTimestamp) lastTimestamp = timestamp;
    const delta = timestamp - lastTimestamp;
    lastTimestamp = timestamp;

    dropAccumulator += delta;
    const interval = getDropIntervalMs();
    if (dropAccumulator >= interval) {
      dropAccumulator %= interval;
      moveDown(false);
    }

    rafId = requestAnimationFrame(gameLoop);
  }

  function startNewGame() {
    if (rafId) cancelAnimationFrame(rafId);
    board = createEmptyBoard();
    bag = [];
    queue = [];
    holdType = null;
    canHold = true;
    score = 0;
    lines = 0;
    level = 1;
    isRunning = true;
    isPaused = false;
    isGameOver = false;
    dropAccumulator = 0;
    lastTimestamp = 0;

    updateHud();
    spawnPiece();
    hideOverlay();
    pauseBtn.textContent = '⏸';
    render();
    rafId = requestAnimationFrame(gameLoop);
  }

  function togglePause() {
    if (!isRunning || isGameOver) return;
    isPaused = !isPaused;
    if (isPaused) {
      if (rafId) cancelAnimationFrame(rafId);
      pauseBtn.textContent = '▶';
      showOverlay('PAUSA', 'Pulsa continuar para seguir jugando.', false, 'CONTINUAR');
    } else {
      pauseBtn.textContent = '⏸';
      hideOverlay();
      lastTimestamp = 0;
      rafId = requestAnimationFrame(gameLoop);
    }
  }

  function triggerGameOver() {
    isGameOver = true;
    isRunning = false;
    if (rafId) cancelAnimationFrame(rafId);
    updateBestScore();
    updateHud();
    playTone(130, 0.28, 'sawtooth', 0.08);
    showOverlay('FIN DEL JUEGO', '¿Listo para otra partida?', true, 'REINTENTAR');
  }

  function showOverlay(title, message, showScore, btnLabel) {
    overlayTitle.textContent = title;
    overlayMessage.textContent = message;
    overlayFinalScore.textContent = String(score);
    overlayScoreBox.classList.toggle('hidden', !showScore);
    startBtn.textContent = btnLabel;
    overlay.classList.add('visible');
  }

  function hideOverlay() {
    overlay.classList.remove('visible');
  }

  // Eventos de UI y teclado
  startBtn.addEventListener('click', () => {
    if (isPaused && !isGameOver) {
      togglePause();
    } else {
      startNewGame();
    }
  });

  pauseBtn.addEventListener('click', togglePause);

  soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundBtn.textContent = soundEnabled ? '🔊' : '🔇';
  });

  document.addEventListener('keydown', (e) => {
    if (e.code === 'KeyP' || e.code === 'Escape') {
      e.preventDefault();
      togglePause();
      return;
    }

    if (!canAct()) {
      if (e.code === 'Enter' && overlay.classList.contains('visible')) {
        startBtn.click();
      }
      return;
    }

    switch (e.code) {
      case 'ArrowLeft':
      case 'KeyA':
        e.preventDefault();
        moveHorizontal(-1);
        break;
      case 'ArrowRight':
      case 'KeyD':
        e.preventDefault();
        moveHorizontal(1);
        break;
      case 'ArrowDown':
      case 'KeyS':
        e.preventDefault();
        moveDown(true);
        break;
      case 'ArrowUp':
      case 'KeyW':
      case 'KeyX':
        e.preventDefault();
        rotateCurrent();
        break;
      case 'Space':
        e.preventDefault();
        hardDrop();
        break;
      case 'KeyC':
      case 'ShiftLeft':
        e.preventDefault();
        holdCurrent();
        break;
    }
  });

  // Controles táctiles con repetición cómoda en botones de movimiento
  function bindTouchAction(id, action, repeatable = false) {
    const btn = document.getElementById(id);
    let repeatTimer = null;
    let delayTimer = null;

    const clearTimers = () => {
      clearTimeout(delayTimer);
      clearInterval(repeatTimer);
      delayTimer = null;
      repeatTimer = null;
    };

    const start = (e) => {
      e.preventDefault();
      action();
      if (repeatable) {
        clearTimers();
        delayTimer = setTimeout(() => {
          repeatTimer = setInterval(action, 75);
        }, 180);
      }
    };

    btn.addEventListener('pointerdown', start);
    btn.addEventListener('pointerup', clearTimers);
    btn.addEventListener('pointercancel', clearTimers);
    btn.addEventListener('pointerleave', clearTimers);
  }

  bindTouchAction('touch-left', () => moveHorizontal(-1), true);
  bindTouchAction('touch-right', () => moveHorizontal(1), true);
  bindTouchAction('touch-down', () => moveDown(true), true);
  bindTouchAction('touch-rotate', rotateCurrent, false);
  bindTouchAction('touch-drop', hardDrop, false);
  bindTouchAction('touch-hold', holdCurrent, false);

  // Gestos táctiles directos sobre el tablero
  let touchStartX = 0;
  let touchStartY = 0;
  let touchMoved = false;

  boardCanvas.addEventListener('touchstart', (e) => {
    if (!canAct() || e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    touchMoved = false;
  }, { passive: true });

  boardCanvas.addEventListener('touchmove', (e) => {
    if (!canAct() || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - touchStartX;
    const dy = e.touches[0].clientY - touchStartY;

    if (Math.abs(dx) > 26) {
      moveHorizontal(dx > 0 ? 1 : -1);
      touchStartX = e.touches[0].clientX;
      touchMoved = true;
    } else if (dy > 30) {
      moveDown(true);
      touchStartY = e.touches[0].clientY;
      touchMoved = true;
    }
  }, { passive: true });

  boardCanvas.addEventListener('touchend', (e) => {
    if (!canAct()) return;
    if (!touchMoved && e.changedTouches.length === 1) {
      rotateCurrent();
    }
  }, { passive: true });

  render();
  renderPreviews();
})();
