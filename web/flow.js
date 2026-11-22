(function () {
const box = document.getElementById('svgbox');
const cv = document.getElementById('flow');
if (!box || !cv || !cv.getContext) return;
const ctx = cv.getContext('2d');

const VW = 900, VH = 340, CY = 130;
const XFAN0 = 40, XFAN1 = 120, XDIF0 = 150, XDIF1 = 338, XRING = 366, XHOLD = 548, XNOZ = 729, XEXIT = 845, XEND = 900;
const RFAN = 51, RCAN = 72.5, RNOZ = 62;

let phase = 'lit';
let playing = true, rate = 1, stage = 'all';
let hotCount = 0, lastHot = null, lastPhase = null;

const STAGES = {
  all: { x0: 0, x1: 900, note: 'Air runs left to right. Propane joins at the fuel ring, lights behind the flameholder, and leaves hot through the nozzle. Motion is slowed roughly 200 times.' },
  intake: { x0: 30, x1: 152, note: 'Intake and fan. The EDF draws air in and pushes it out at about 100 m/s, but raises pressure only about 6%. That small head is all the burner has to work against.' },
  diffuse: { x0: 148, x1: 368, note: 'Diffuse. The duct widens from 64 mm to 100 mm, so the air slows to about 30 m/s. A flame cannot hold at 100 m/s, which is why this section exists.' },
  mix: { x0: 364, x1: 550, note: 'Mix. Twelve 1 mm holes in the copper ring spray propane downstream. It has about 120 mm to mix into the air before it reaches the flameholder.' },
  burn: { x0: 546, x1: 731, note: 'Burn. The V-gutter blocks about a third of the duct and leaves a calm, swirling wake. The glow plug lights the mixture there, and the flame anchors in that eddy instead of blowing downstream.' },
  exit: { x0: 727, x1: 900, note: 'Expand and exit. Burning raises the gas to roughly 380 °C and drops its density, so it speeds up through the nozzle. That extra exit speed is where the thrust gain comes from.' },
};

const PHASES = {
  off: { label: 'Fan only, no fuel', dot: '#8a949e' },
  fuel: { label: 'Fuel on, igniter hot. Waiting for the mixture to reach the flameholder.', dot: '#d9a441' },
  lit: { label: 'Lit. Flame anchored behind the flameholder.', dot: '#d9480f' },
  purge: { label: 'Fuel off. Burning out what is left in the can.', dot: '#4a90d9' },
};

function rAt(x) {
  if (x <= XDIF0) return RFAN;
  if (x < XDIF1) return RFAN + ((x - XDIF0) / (XDIF1 - XDIF0)) * (RCAN - RFAN);
  if (x < XNOZ) return RCAN;
  if (x < XEXIT) return RCAN - ((x - XNOZ) / (XEXIT - XNOZ)) * (RCAN - RNOZ);
  return RNOZ + (x - XEXIT) * 0.26;
}
function vAt(x, hot) {
  if (x < XFAN0) return 20;
  if (x < XFAN1) return 20 + ((x - XFAN0) / (XFAN1 - XFAN0)) * 80;
  if (x < XDIF0) return 100;
  if (x < XDIF1) return 100 - ((x - XDIF0) / (XDIF1 - XDIF0)) * 70;
  if (x < XHOLD) return 30;
  if (!hot) {
    if (x < XNOZ) return 30;
    if (x < XEXIT) return 30 + ((x - XNOZ) / (XEXIT - XNOZ)) * 10;
    return 40;
  }
  if (x < XNOZ) return 30 + Math.min(1, (x - XHOLD) / 110) * 37;
  if (x < XEXIT) return 67 + ((x - XNOZ) / (XEXIT - XNOZ)) * 23;
  return 90;
}
const PX = 2.6;

const parts = [];
let jets = [];
let acc = 0;
function mk() {
  return { x: -8 - Math.random() * 24, f: (Math.random() * 2 - 1) * 0.92, s: 'air', px: -30, py: CY, ig: XHOLD + 4 + Math.random() * 26, w: 0.7 + Math.random() * 0.8 };
}
for (let i = 0; i < 150; i++) { const p = mk(); p.x = Math.random() * XEND; parts.push(p); }

function step(dt) {
  const fuel = phase === 'fuel' || phase === 'lit';
  const canIgnite = phase === 'lit' || phase === 'purge';
  const hot = phase === 'lit' || (phase === 'purge' && hotCount > 0);
  acc += dt * 66;
  while (acc >= 1) { acc -= 1; if (parts.length < 340) parts.push(mk()); }
  let nHot = 0, nLive = 0, reached = false;
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.px = p.x; p.py = CY + p.f * rAt(p.x);
    p.x += vAt(p.x, hot) * PX * dt;
    if (fuel && p.s === 'air' && p.px <= XRING && p.x > XRING) p.s = 'mix';
    if (phase === 'fuel' && p.s === 'mix' && p.x > XHOLD + 8) reached = true;
    if (canIgnite && p.s === 'mix' && p.x > p.ig) p.s = 'burn';
    if (p.s === 'burn' && p.x > p.ig + 95) p.s = 'hot';
    if (p.s === 'burn' || p.s === 'hot') {
      p.f += (Math.random() - 0.5) * 1.9 * dt;
      p.f = Math.max(-0.97, Math.min(0.97, p.f));
      nHot++;
    }
    if (p.s !== 'air') nLive++;
    if (p.x > XEND + 10) { parts[i] = mk(); }
  }
  hotCount = nHot;
  if (reached) setPhase('lit');
  else if (phase === 'purge' && nLive === 0) setPhase('off');
  if (fuel) {
    for (let k = 0; k < 2; k++) {
      if (Math.random() < dt * 26 && jets.length < 70) {
        const up = Math.random() < 0.5 ? -1 : 1;
        jets.push({ x: XRING + 4, y: CY + up * 54, vy: -up * 16, life: 0 });
      }
    }
  }
  jets = jets.filter((j) => {
    j.life += dt; j.x += 46 * dt * PX * 0.42; j.y += j.vy * dt;
    return j.life < 0.75;
  });
  window.AB.fuel = fuel;
  window.AB.lit = hot;
  window.AB.phase = phase;
  if (hot !== lastHot) {
    lastHot = hot;
    if (flames) flames.style.opacity = hot ? '1' : '0';
  }
}

const COL = { air: [90, 165, 230], mix: [206, 158, 92], burn: [255, 158, 46], hot: [255, 112, 48] };
function draw(t) {
  ctx.clearRect(0, 0, VW, VH);
  const st = STAGES[stage];
  if (stage !== 'all') {
    ctx.save();
    ctx.fillStyle = 'rgba(217,72,15,0.09)';
    ctx.strokeStyle = 'rgba(217,72,15,0.55)';
    ctx.lineWidth = 1.25; ctx.setLineDash([5, 4]);
    const y0 = 50, y1 = 214;
    ctx.fillRect(st.x0, y0, st.x1 - st.x0, y1 - y0);
    ctx.strokeRect(st.x0, y0, st.x1 - st.x0, y1 - y0);
    ctx.restore();
  }
  const dim = stage === 'all' ? 1 : 0.22;
  const glow = phase === 'lit' || phase === 'purge';

  for (const up of [-1, 1]) {
    const ex = XHOLD + 11, ey = CY + up * RCAN * 0.73;
    for (let i = 0; i < 7; i++) {
      const a = t * (glow ? 3.4 : 2.1) + (i / 7) * Math.PI * 2;
      const px = ex + Math.cos(a) * 10, py = ey + Math.sin(a) * 7.5;
      const inStage = px >= st.x0 && px <= st.x1;
      ctx.beginPath();
      ctx.arc(px, py, glow ? 2.1 : 1.5, 0, 6.2832);
      ctx.fillStyle = glow
        ? 'rgba(255,196,80,' + (0.85 * (inStage ? 1 : dim)) + ')'
        : 'rgba(140,150,160,' + (0.55 * (inStage ? 1 : dim)) + ')';
      ctx.fill();
    }
  }

  ctx.lineCap = 'round';
  for (const p of parts) {
    const y = CY + p.f * rAt(p.x);
    const inStage = p.x >= st.x0 && p.x <= st.x1;
    let a = inStage ? 1 : dim;
    if (p.x > XEXIT) a *= Math.max(0, 1 - (p.x - XEXIT) / 52);
    if (p.x < 0) a *= Math.max(0, 1 + p.x / 30);
    if (a <= 0.02) continue;
    const c = COL[p.s];
    ctx.beginPath();
    ctx.moveTo(p.px, p.py);
    ctx.lineTo(p.x, y);
    ctx.lineWidth = (p.s === 'burn' ? 3.0 : 2.1) * p.w;
    ctx.strokeStyle = 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (a * (p.s === 'air' ? 0.75 : 0.9)) + ')';
    ctx.stroke();
    if (p.s === 'burn') {
      ctx.beginPath();
      ctx.arc(p.x, y, 2.6 * p.w, 0, 6.2832);
      ctx.fillStyle = 'rgba(255,224,130,' + (a * 0.85) + ')';
      ctx.fill();
    }
  }
  for (const j of jets) {
    const inStage = j.x >= st.x0 && j.x <= st.x1;
    const a = (1 - j.life / 0.75) * (inStage ? 1 : dim);
    ctx.beginPath();
    ctx.arc(j.x, j.y, 1.9, 0, 6.2832);
    ctx.fillStyle = 'rgba(240,190,90,' + (a * 0.95) + ')';
    ctx.fill();
  }
}

function fit() {
  const w = box.clientWidth;
  if (!w) return;
  const h = (w * VH) / VW;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  cv.style.width = w + 'px'; cv.style.height = h + 'px';
  cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
  const s = (w / VW) * dpr;
  ctx.setTransform(s, 0, 0, s, 0, 0);
}
new ResizeObserver(fit).observe(box);
fit();

let last = performance.now();
function loop(now) {
  requestAnimationFrame(loop);
  let dt = (now - last) / 1000; last = now;
  dt = Math.min(dt, 0.05) * rate;
  if (playing) step(dt);
  draw(now / 1000);
}
requestAnimationFrame(loop);

const flames = document.getElementById('flamedeco');
const igdot = document.getElementById('igdot');
const note = document.getElementById('stagenote');
const litBox = document.getElementById('lit');
const rd = { v1: document.getElementById('rd1'), v2: document.getElementById('rd2'), v3: document.getElementById('rd3') };
const stat = document.getElementById('phasetext');
const sdot = document.getElementById('phasedot');

function setPhase(p) { if (p !== phase) { phase = p; sync(); } }

function sync() {
  if (phase !== lastPhase) {
    lastPhase = phase;
    if (igdot) igdot.classList.toggle('arm', phase === 'fuel');
    if (stat) stat.textContent = PHASES[phase].label;
    if (sdot) sdot.style.background = PHASES[phase].dot;
    rd.v3.textContent = phase === 'lit' ? 'about 90 m/s, about 380 °C' : '40 m/s, cold';
  }
  rd.v1.textContent = '100 m/s';
  rd.v2.textContent = '30 m/s';
  note.textContent = STAGES[stage].note;
  document.querySelectorAll('#stagechips button').forEach((b) => b.classList.toggle('sel', b.dataset.stage === stage));
}
document.querySelectorAll('#stagechips button').forEach((b) => {
  b.addEventListener('click', () => { stage = b.dataset.stage; sync(); });
});
litBox.addEventListener('change', (e) => {
  if (e.target.checked) setPhase('fuel');
  else setPhase(phase === 'off' ? 'off' : 'purge');
});
document.getElementById('replay').addEventListener('click', () => {
  for (const p of parts) p.s = 'air';
  jets = []; hotCount = 0;
  litBox.checked = true;
  setPhase('off');
  setPhase('fuel');
});
const playBtn = document.getElementById('play');
playBtn.addEventListener('click', () => { playing = !playing; window.AB.playing = playing; playBtn.textContent = playing ? 'Pause' : 'Play'; });
document.getElementById('rate').addEventListener('input', (e) => { rate = Number(e.target.value); window.AB.rate = rate; });

if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  playing = false; window.AB.playing = false; playBtn.textContent = 'Play';
}
for (const p of parts) if (p.x > XRING) p.s = p.x > XHOLD + 30 ? 'hot' : 'mix';
sync();
})();
