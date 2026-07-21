// sound.js — soft, modern UI tones (Web Audio API)

const Sound = (() => {
  let ctx = null;
  let muted = false;

  function getCtx() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  /** Soft sine/triangle blip with gentle envelope */
  function tone(freq, dur, vol = 0.08, type = 'sine', startT = 0, slideTo = null) {
    if (muted) return;
    const ac = getCtx();
    const t = ac.currentTime + startT;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, t);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo != null) {
      osc.frequency.linearRampToValueAtTime(slideTo, t + dur * 0.9);
    }
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(Math.max(vol, 0.001), t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  function noise(dur, vol = 0.03, startT = 0) {
    if (muted) return;
    const ac = getCtx();
    const t0 = ac.currentTime + startT;
    const buf = ac.createBuffer(1, Math.max(1, ac.sampleRate * dur), ac.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const src = ac.createBufferSource();
    const gain = ac.createGain();
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 800;
    src.buffer = buf;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    gain.gain.setValueAtTime(vol, t0);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.start(t0);
  }

  function titleJingle() {
    // soft rising fifths
    [196, 247, 294].forEach((f, i) => tone(f, 0.28, 0.06, 'sine', i * 0.16));
    tone(392, 0.45, 0.07, 'triangle', 0.52);
  }

  function startGame() {
    tone(262, 0.2, 0.06, 'sine', 0);
    tone(330, 0.22, 0.06, 'sine', 0.14);
    tone(392, 0.35, 0.07, 'triangle', 0.28);
  }

  function choiceGood() {
    tone(523, 0.12, 0.06, 'sine', 0, 659);
    tone(659, 0.18, 0.05, 'triangle', 0.1);
  }

  function choiceBad() {
    tone(300, 0.2, 0.05, 'triangle', 0, 220);
    noise(0.12, 0.02, 0.05);
  }

  function click() {
    tone(720, 0.04, 0.04, 'sine');
  }

  function travel() {
    tone(220, 0.15, 0.05, 'sine', 0, 280);
    tone(280, 0.18, 0.045, 'sine', 0.12, 340);
    noise(0.2, 0.015, 0.05);
  }

  function cityArrive() {
    tone(294, 0.16, 0.055, 'sine', 0);
    tone(370, 0.16, 0.055, 'sine', 0.12);
    tone(440, 0.28, 0.06, 'triangle', 0.24);
  }

  function diceRoll() {
    for (let i = 0; i < 4; i++) noise(0.03, 0.025, i * 0.05);
  }

  function diceWin() {
    tone(440, 0.1, 0.05, 'sine', 0);
    tone(554, 0.12, 0.05, 'sine', 0.1);
    tone(659, 0.22, 0.06, 'triangle', 0.2);
  }

  function diceLoss() {
    tone(280, 0.18, 0.05, 'triangle', 0, 200);
  }

  function badge() {
    tone(520, 0.08, 0.05, 'sine', 0);
    tone(680, 0.12, 0.05, 'triangle', 0.08);
  }

  function buy() {
    tone(400, 0.06, 0.045, 'sine', 0);
    tone(520, 0.1, 0.05, 'sine', 0.06);
  }

  function gameOver() {
    tone(330, 0.25, 0.05, 'sine', 0, 262);
    tone(262, 0.3, 0.045, 'triangle', 0.22, 196);
    noise(0.35, 0.02, 0.4);
  }

  function victory() {
    [392, 494, 587, 784].forEach((f, i) => tone(f, 0.16, 0.055, 'sine', i * 0.12));
    tone(784, 0.4, 0.06, 'triangle', 0.5);
  }

  function toggleMute() {
    muted = !muted;
    return muted;
  }

  return {
    titleJingle, startGame, choiceGood, choiceBad, click, travel, cityArrive,
    diceRoll, diceWin, diceLoss, badge, buy, gameOver, victory, toggleMute,
    get muted() { return muted; }
  };
})();
