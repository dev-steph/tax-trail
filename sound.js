// sound.js — Web Audio API sound engine

const Sound = (() => {
  let ctx = null;
  let muted = false;

  function getCtx() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, dur, vol = 0.18, type = 'square', startT = 0) {
    if (muted) return;
    const ac = getCtx();
    const t = ac.currentTime + startT;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain); gain.connect(ac.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.start(t); osc.stop(t + dur + 0.01);
  }

  function noise(dur, vol = 0.08, startT = 0) {
    if (muted) return;
    const ac = getCtx();
    const buf = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = ac.createBufferSource();
    const gain = ac.createGain();
    src.buffer = buf; src.connect(gain); gain.connect(ac.destination);
    gain.gain.setValueAtTime(vol, ac.currentTime + startT);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + startT + dur);
    src.start(ac.currentTime + startT);
  }

  function titleJingle() {
    [196, 247, 294, 392, 523].forEach((f, i) => tone(f, 0.12, 0.14, 'square', i * 0.11));
    tone(659, 0.28, 0.16, 'square', 0.55);
  }

  function startGame() {
    [[523,0],[659,0.12],[784,0.24],[1047,0.38]].forEach(([f,t]) => tone(f, 0.18, 0.2, 'square', t));
    tone(1047, 0.4, 0.22, 'triangle', 0.58);
  }

  function choiceGood() {
    [[440,0],[554,0.09],[659,0.18],[880,0.29]].forEach(([f,t]) => tone(f, 0.12, 0.16, 'triangle', t));
  }

  function choiceBad() {
    [[330,0],[262,0.12],[220,0.26],[165,0.42]].forEach(([f,t]) => tone(f, 0.16, 0.18, 'square', t));
  }

  function click() { tone(660, 0.06, 0.1, 'square'); }

  function travel() {
    tone(392, 0.08, 0.12, 'square', 0);
    tone(523, 0.08, 0.12, 'square', 0.1);
    tone(659, 0.14, 0.14, 'square', 0.2);
  }

  function cityArrive() {
    [[262,0],[330,0.08],[392,0.16],[523,0.26],[659,0.38]].forEach(([f,t]) => tone(f, 0.1, 0.15, 'square', t));
    tone(784, 0.3, 0.18, 'triangle', 0.5);
  }

  function diceRoll() {
    for (let i = 0; i < 6; i++) {
      noise(0.04, 0.12, i * 0.08);
      tone(200 + Math.random() * 200, 0.04, 0.08, 'square', i * 0.08 + 0.01);
    }
  }

  function diceWin() {
    [[523,0],[659,0.1],[784,0.2],[1047,0.32]].forEach(([f,t]) => tone(f, 0.1, 0.18, 'triangle', t));
    tone(1319, 0.35, 0.2, 'triangle', 0.45);
  }

  function diceLoss() {
    noise(0.08, 0.1, 0);
    [[247,0.1],[220,0.22],[196,0.35]].forEach(([f,t]) => tone(f, 0.14, 0.14, 'square', t));
  }

  function badge() {
    tone(1047, 0.06, 0.16, 'triangle', 0);
    tone(1319, 0.06, 0.16, 'triangle', 0.07);
    tone(1568, 0.14, 0.18, 'triangle', 0.14);
  }

  function gameOver() {
    [[330,0],[294,0.14],[262,0.3],[220,0.48],[185,0.68],[147,0.9]].forEach(([f,t]) => tone(f, 0.22, 0.18, 'sawtooth', t));
    noise(0.5, 0.05, 1.15);
  }

  function victory() {
    [[523,0],[659,0.1],[784,0.2],[1047,0.32],[784,0.48],[1047,0.6],[1319,0.76]].forEach(([f,t]) => tone(f, 0.14, 0.18, 'triangle', t));
    tone(1047, 0.5, 0.22, 'triangle', 0.95);
  }

  function toggleMute() {
    muted = !muted;
    return muted;
  }

  return { titleJingle, startGame, choiceGood, choiceBad, click, travel, cityArrive, diceRoll, diceWin, diceLoss, badge, gameOver, victory, toggleMute, get muted() { return muted; } };
})();
