// Interactive 3x3 Signal Sequence Mini-Game (Mouse, Touch & Keyboard 1-9 operable).
(function () {
  'use strict';

  const boardEl = document.getElementById('minigame-board');
  const startBtn = document.getElementById('minigame-start-btn');
  const statusEl = document.getElementById('minigame-status');
  const levelEl = document.getElementById('minigame-level');
  const bestEl = document.getElementById('minigame-best');

  if (!boardEl || !startBtn) return;

  const STORAGE_KEY = 'ld-signal-best';
  let bestScore = parseInt(localStorage.getItem(STORAGE_KEY) || '0', 10) || 0;
  if (bestEl) bestEl.textContent = String(bestScore);

  let sequence = [];
  let playerStep = 0;
  let acceptingInput = false;
  let isPlayingSequence = false;
  let timers = [];

  // Build 9 accessible pads
  const pads = [];
  let padsHtml = '';
  for (let i = 0; i < 9; i++) {
    padsHtml += `
      <button
        type="button"
        class="minigame-pad"
        data-pad-idx="${i}"
        aria-label="Celda ${i + 1}"
      >0${i + 1}</button>
    `;
  }
  boardEl.innerHTML = padsHtml;
  boardEl.querySelectorAll('.minigame-pad').forEach((btn) => pads.push(btn));

  function clearTimers() {
    timers.forEach((t) => clearTimeout(t));
    timers = [];
  }

  function clearLitPads() {
    pads.forEach((p) => {
      p.classList.remove('is-lit', 'is-miss');
    });
  }

  function flashPad(idx, duration = 340, cls = 'is-lit') {
    const pad = pads[idx];
    if (!pad) return;
    pad.classList.add(cls);
    const t = setTimeout(() => {
      pad.classList.remove(cls);
    }, duration);
    timers.push(t);
  }

  function setStatus(text) {
    if (statusEl) statusEl.textContent = text;
  }

  function updateScores(currentLevel) {
    if (levelEl) levelEl.textContent = String(currentLevel);
    if (currentLevel > bestScore) {
      bestScore = currentLevel;
      localStorage.setItem(STORAGE_KEY, String(bestScore));
      if (bestEl) bestEl.textContent = String(bestScore);
    }
  }

  function playRound() {
    clearTimers();
    clearLitPads();
    acceptingInput = false;
    isPlayingSequence = true;
    playerStep = 0;

    // Pick next pad avoiding immediate triple repeats
    const nextIdx = Math.floor(Math.random() * 9);
    sequence.push(nextIdx);

    const roundNum = sequence.length;
    if (levelEl) levelEl.textContent = String(roundNum);
    setStatus(`Memorizá la secuencia (${roundNum})...`);
    startBtn.textContent = 'Reiniciar';

    const stepInterval = Math.max(260, 480 - roundNum * 18);
    const flashLen = Math.max(180, stepInterval - 110);

    sequence.forEach((padIdx, i) => {
      const t = setTimeout(() => {
        flashPad(padIdx, flashLen, 'is-lit');
      }, 280 + i * stepInterval);
      timers.push(t);
    });

    const unlockTimer = setTimeout(() => {
      isPlayingSequence = false;
      acceptingInput = true;
      setStatus('Tu turno: repetí el patrón.');
    }, 300 + sequence.length * stepInterval);
    timers.push(unlockTimer);
  }

  function startNewGame() {
    clearTimers();
    clearLitPads();
    sequence = [];
    playerStep = 0;
    if (levelEl) levelEl.textContent = '1';
    playRound();
  }

  function handlePadPress(idx) {
    if (isPlayingSequence) return;

    // Allow starting directly by tapping any pad before a game has started
    if (!acceptingInput && sequence.length === 0) {
      startNewGame();
      return;
    }

    if (!acceptingInput) return;

    const expected = sequence[playerStep];
    if (idx === expected) {
      flashPad(idx, 200, 'is-lit');
      playerStep += 1;

      if (playerStep === sequence.length) {
        acceptingInput = false;
        updateScores(sequence.length);
        setStatus(`Nivel ${sequence.length} superado.`);
        const nextT = setTimeout(playRound, 620);
        timers.push(nextT);
      }
    } else {
      acceptingInput = false;
      flashPad(idx, 480, 'is-miss');
      flashPad(expected, 480, 'is-lit');
      const achieved = Math.max(0, sequence.length - 1);
      updateScores(achieved);
      setStatus(`Fallaste en nivel ${sequence.length}. Récord: ${bestScore}.`);
      sequence = [];
      startBtn.textContent = 'Jugar de nuevo';
    }
  }

  pads.forEach((pad, idx) => {
    pad.addEventListener('click', () => handlePadPress(idx));
  });

  startBtn.addEventListener('click', startNewGame);

  // Keyboard 1-9 support when not typing in an input/textarea
  window.addEventListener('keydown', (e) => {
    if (!acceptingInput) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key >= '1' && e.key <= '9') {
      const idx = parseInt(e.key, 10) - 1;
      handlePadPress(idx);
    }
  });
})();
