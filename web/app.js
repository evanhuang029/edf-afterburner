(function () {
const P = {
  rig: {
    name: 'Whole rig', tag: 'Air flows left to right',
    role: 'The fan pushes all the air through a diffuser into the burner can. Propane is sprayed in, burns in the calm wake behind the flameholder, and the hot gas leaves through the nozzle.',
    nums: [['Fan', '64 mm, 3500KV, 4S'], ['Air', '0.25–0.3 kg/s at about 100 m/s'], ['Burner can', '98.6 mm bore, 280 mm long'], ['Fuel', 'Propane gas, 2–3 g/s to start'], ['Realistic thrust gain', '1.3–1.8× after a lot of tuning']],
    listTitle: 'Light-off sequence',
    list: ['Spin the fan to about half throttle.', 'Switch the glow plug on.', 'Open the needle valve slightly, then hold the dead-man switch.', 'No light within about 2 s: release, let the fan clear the gas for 10 s, retry.', 'Once lit, ramp fuel slowly while watching the thrust scale.'],
    watch: ['Short burns only, about 5–10 s from a warmed upright 20 lb tank.', 'Run outdoors on bare ground with a fire extinguisher, standing to the side of the nozzle.'],
  },
  edf: {
    name: 'Fan carrier', tag: 'Holds the fan, printed',
    role: 'A 3D printed sleeve the fan slides into, replacing the steel fan tube. The bellmouth butts the front face and takes the thrust, the two lugs ride in through-slots and take the torque, and the rear is a spigot sized for a 3 in silicone coupler.',
    nums: [['Blade diameter', '64.5 mm, 11 blades'], ['Motor', '3500KV on 4S, 50A ESC option'], ['Max thrust', 'About 1460 g (approximate, retailer listing)'], ['Airflow', '0.25–0.3 kg/s at about 100 m/s'], ['Pressure head', 'About 6 kPa'], ['Housing', 'Glass-filled nylon, Ø70.7 body, Ø81.5 over lugs']],
    listTitle: 'First run',
    list: ['Run the fan alone first, with the burner off the stand.', 'Note thrust and current at full throttle. This is your baseline.', 'Add the diffuser and burner later, and compare against this baseline.'],
    watch: ['The plastic housing cannot take heat. Keep the flame well behind the thermal break.', 'Backpressure from the burner can stall the fan. Watch for a thrust drop or an amp spike.'],
  },
  gasket: {
    name: 'Thermal break', tag: 'Silicone, no metal path',
    role: 'A 20 mm air gap bridged by a silicone coupler. Nothing metal crosses it, so heat from the steel diffuser cannot conduct into the printed carrier or the nylon fan housing.',
    nums: [['Gap', '20 mm of silicone, no metal bridge'], ['Coupler', '3 in ID × 76 long'], ['Clamps', 'Two, 28 mm engagement each side'], ['Weakest link', 'The printed spigot, not the coupler']],
    listTitle: 'Build notes',
    list: ['Slide the coupler half onto the printed spigot and half onto the diffuser inlet.', 'Leave the full 20 mm gap. A snug fit defeats the point.', 'Tighten both clamps evenly.'],
    watch: ['Feel the carrier, the coupler and the diffuser after every burn.', 'If any is more than hand-warm, add a stainless radiant shield round the diffuser.'],
  },
  diffuser: {
    name: 'Diffuser', tag: 'Slows the air so a flame can hold',
    role: 'The fan blows air at about 100 m/s, far too fast for a flame to hold. The diffuser widens the duct so the air slows to roughly 30–35 m/s at the flameholder.',
    nums: [['Inlet to exit', '76.2 to 101.6 mm OD'], ['Length', '150 mm'], ['Half-angle', '4.84°, limit is 8°'], ['Area ratio', '1.81'], ['Speed at the flameholder', 'About 30 m/s'], ['Material', '304 stainless, 1.5 mm wall']],
    listTitle: 'Build notes',
    list: ['Roll or spin the cone from thin stainless sheet.', 'Flange both ends to bolt up to the thermal break and the burner can.'],
    watch: ['A steeper angle makes the flow separate from the wall and wastes the slowing-down.'],
  },
  ring: {
    name: 'Fuel ring', tag: 'Sprays propane into the airstream',
    role: 'A loop of tubing with small holes facing downstream sprays gaseous propane evenly into the air, upstream of the flameholder so fuel and air mix before they meet the flame.',
    nums: [['Tube', '1/4 in (6 mm) copper'], ['Ring', 'About 75 mm across, inside the 100 mm can'], ['Holes', '12 × 1 mm, about 20 mm apart, downstream side'], ['Flow', 'About 2.5 g/s at 5 psi'], ['Position', '100–200 mm upstream of the flameholder']],
    listTitle: 'How to make it',
    list: ['Drill all 12 holes along one line on the straight tube, then deburr and blow out the chips.', 'Bend with a spring bender or sand-packed tube, holes facing downstream.', 'Seal one end with a brass compression cap.', 'Bring the other end out through the can wall with a brass compression fitting.', 'Leak-test with soapy water, then flow-test at 5 psi before any flame.'],
    watch: ['No soft solder: it melts at about 200 °C. Use compression fittings or silver braze.', 'Copper survives upstream of the flame, but check it for discoloration after each burn.'],
  },
  holder: {
    name: 'Flameholder', tag: 'Anchors the flame in its wake',
    role: 'A V-shaped ring blocks part of the duct and leaves a calm, swirling wake behind it. The flame anchors in that wake, the way a flame hides behind a rock in a stream.',
    nums: [['Shape', 'V-gutter ring on three struts'], ['Blockage', 'About 36% of the can area in this model'], ['Target blockage', '30–40%'], ['Material', '304 stainless'], ['Distance from the fuel ring', 'About 120 mm in this model']],
    listTitle: 'Build notes',
    list: ['Form the V from a strip of stainless and weld or rivet it into a ring.', 'Hold it with three thin struts to the can wall.', 'Keep the open side of the V facing downstream.'],
    watch: ['Too much blockage costs head and can stall the fan.', 'Too little and the flame blows out.'],
  },
  igniter: {
    name: 'Igniter', tag: 'Lights the fuel in the wake',
    role: 'A glow plug, an RC nitro glow plug on its own small supply, glows hot in the calm wake behind the flameholder and lights the propane. A piezo or spark igniter also works.',
    nums: [['Type', 'RC nitro glow plug'], ['Supply', 'Its own 1.5–2 V source'], ['Tip position', '10–20 mm behind the flameholder, in the wake'], ['Mounting', 'Threaded through the can wall']],
    listTitle: 'Use',
    list: ['Switch it on after the fan is spinning.', 'Open fuel only after the plug is glowing.', 'Switch it off once the flame is steady.'],
    watch: ['If it does not light within about 2 s, stop the fuel and let the fan clear the gas before retrying.'],
  },
  can: {
    name: 'Burner can', tag: 'Where the flame lives',
    role: 'A straight steel tube holds the fuel ring, flameholder and igniter. The flame burns inside it, so it must survive red heat.',
    nums: [['Inside diameter', '98.6 mm'], ['Length', '280 mm'], ['Material', '304 stainless, 1.5 mm wall'], ['Contents', 'Fuel ring, flameholder, glow plug'], ['Expect', 'The wall to glow red']],
    listTitle: 'Build notes',
    list: ['Flange both ends.', 'Put bosses in the wall for the fuel feed and the glow plug.', 'Mount it so it can expand when hot.'],
    watch: ['Keep it well away from the plastic fan, and from anything that burns.'],
  },
  nozzle: {
    name: 'Nozzle', tag: 'Hot gas leaves here',
    role: 'The hot gas is much less dense than the cold air, so the exit needs to stay roughly as wide as the can. Start generous and trim only in tests.',
    nums: [['Shape', '101.6 to 88.9 mm OD over 100 mm'], ['Exit bore', '85.9 mm'], ['Material', '304 stainless'], ['Instrument', 'K-type thermocouple near the exit']],
    listTitle: 'Tuning',
    list: ['Start with the nozzle as wide as the can.', 'Narrow it a little at a time while watching thrust, amps and gas temperature.'],
    watch: ['A tight nozzle is the classic way to stall the fan.'],
  },
  fuel: {
    name: 'Fuel train', tag: 'Tank to ring, with a hardwired kill',
    role: 'Gaseous propane runs from an upstream tank through a regulator, a normally-closed solenoid valve and a needle valve to the fuel ring. A dead-man switch and an e-stop cut the solenoid power.',
    nums: [['Tank', '20 lb propane, upright, in a bucket of warm water'], ['Regulator', 'Adjustable low-pressure, start near 5 psi'], ['Solenoid', 'Normally-closed, 12 V, rated for propane/LPG'], ['Needle valve', 'Meters the flow'], ['Hose', 'Gas-rated, brass fittings'], ['Burn time', 'About 5–10 s at 2–3 g/s']],
    listTitle: 'Kill circuit',
    list: ['Solenoid power runs through a momentary dead-man switch you hold down.', 'A separate e-stop is wired in series.', 'Let go and the valve closes. No microcontroller in the fuel path yet.'],
    watch: ['Soapy-water leak test every joint before the first burn.', 'The tank frosts and loses pressure on long burns, which is why burns stay short.'],
  },
};
const ORDER = ['rig', 'edf', 'gasket', 'diffuser', 'ring', 'holder', 'igniter', 'can', 'nozzle', 'fuel'];

const $ = (id) => document.getElementById(id);
const pills = $('pills');
ORDER.forEach((id) => {
  const b = document.createElement('button');
  b.type = 'button'; b.dataset.part = id; b.textContent = P[id].name;
  pills.appendChild(b);
});

let renderer, scene, camera, root = null, anim = [];
let yaw = -0.7, pitch = 0.3, dist = 30, spin = true, dragging = false, current = 'rig';
let flow = null, flowOn = true, lastLit = null, lastFuel = null;
const AB = window.AB;
const view = $('view');
let glOk = true;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.localClippingEnabled = true;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  view.appendChild(renderer.domElement);
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(35, 1, 0.1, 2000);
  scene.add(new THREE.AmbientLight(0xffffff, 0.65));
  const d1 = new THREE.DirectionalLight(0xffffff, 0.9); d1.position.set(3, 5, 6); scene.add(d1);
  const d2 = new THREE.DirectionalLight(0xaec6ff, 0.35); d2.position.set(-4, -2, -3); scene.add(d2);
} catch (e) {
  glOk = false;
  view.innerHTML = '<p class="nogl">3D view needs WebGL, which is not available here. The overview and details still work.</p>';
}

function resize() {
  if (!glOk) return;
  const w = view.clientWidth, h = view.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(view);

function setPanel(id) {
  const p = P[id];
  const rows = p.nums.map((r) => '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>').join('');
  const dm = (window.DIMS && window.DIMS[id]) || [];
  const drows = dm.map((r) => '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>').join('');
  $('info').innerHTML =
    '<p class="tag">' + p.tag + '</p><h2>' + p.name + '</h2><p>' + p.role + '</p>' +
    '<h3>Key numbers</h3><table>' + rows + '</table>' +
    (dm.length ? '<h3>Dimensions, mm</h3><table>' + drows + '</table>' : '') +
    '<h3>' + p.listTitle + '</h3><ol>' + p.list.map((s) => '<li>' + s + '</li>').join('') + '</ol>' +
    '<h3>Watch out</h3><ul class="warn">' + p.watch.map((s) => '<li>' + s + '</li>').join('') + '</ul>';
}

function select(id, keepView) {
  current = id;
  setPanel(id);
  document.querySelectorAll('[data-part]').forEach((el) => el.classList.toggle('sel', el.dataset.part === id));
  if (window.showDetail) window.showDetail(id);
  if (!glOk) return;
  if (root) scene.remove(root);
  anim = [];
  root = new THREE.Group();
  const model = EDF.build(id, anim);
  root.add(model);
  const box = new THREE.Box3().setFromObject(model);
  model.position.sub(box.getCenter(new THREE.Vector3()));
  flow = EDF.makeFlow(id);
  if (flow) { model.add(flow.obj); }
  const r = box.getSize(new THREE.Vector3()).length() / 2;
  const vf = camera.fov * Math.PI / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
  dist = (r / Math.sin(Math.min(vf, hf) / 2)) * 1.08;
  if (!keepView) { yaw = id === 'rig' ? -0.45 : -0.7; pitch = 0.3; }
  if (flow) { flow.setSize(r); flow.obj.visible = flowOn; }
  lastLit = null; lastFuel = null;
  scene.add(root);
}

// Loads an alternative's geometry into the same viewer without touching the info panel,
// because the alternatives are not entries in P.
window.showAltModel = function (id, base, meta) {
  if (meta && meta.name) {
    $('info').innerHTML =
      '<p class="tag">' + meta.group + ' — alternative</p><h2>' + meta.name + '</h2>' +
      '<p><b>' + meta.label + '.</b> ' + meta.why + '</p>' +
      '<p class="hint">Full comparison, numbers and build steps are in the Alternatives section below. ' +
      'Pick a part above to go back to the main walkthrough.</p>';
  }
  if (!glOk) {
    const el = document.getElementById('viewcard');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  current = id;
  if (root) scene.remove(root);
  anim = [];
  root = new THREE.Group();
  const model = EDF.build(id, anim);
  root.add(model);
  const box = new THREE.Box3().setFromObject(model);
  model.position.sub(box.getCenter(new THREE.Vector3()));
  flow = null;
  try { flow = EDF.makeFlow(base || 'holder'); } catch (err) { flow = null; }
  if (flow) model.add(flow.obj);
  const r = box.getSize(new THREE.Vector3()).length() / 2;
  const vf = camera.fov * Math.PI / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
  dist = (r / Math.sin(Math.min(vf, hf) / 2)) * 1.08;
  yaw = -0.7; pitch = 0.3;
  if (flow) { flow.setSize(r); flow.obj.visible = flowOn; }
  lastLit = null; lastFuel = null;
  scene.add(root);
  document.querySelectorAll('[data-part]').forEach((el) => el.classList.remove('sel'));
  const vc = document.getElementById('viewcard');
  if (vc) vc.scrollIntoView({ behavior: 'smooth', block: 'center' });
};

const t0 = performance.now();
let prev = t0;
function frame() {
  requestAnimationFrame(frame);
  const now = performance.now();
  let dt = Math.min((now - prev) / 1000, 0.05);
  prev = now;
  if (!glOk || !root) return;
  const t = (now - t0) / 1000;
  anim.forEach((f) => f(t));
  if (AB.lit !== lastLit || AB.fuel !== lastFuel) {
    lastLit = AB.lit; lastFuel = AB.fuel;
    root.traverse((o) => {
      if (o.userData.isFlame) o.visible = AB.lit;
      if (o.userData.isFuel) o.visible = AB.fuel;
    });
  }
  if (flow) {
    flow.obj.visible = flowOn;
    if (flowOn && AB.playing) flow.update(dt * AB.rate, AB.fuel, AB.lit);
  }
  if (spin && !dragging) yaw += 0.0025;
  root.rotation.set(pitch, yaw, 0, 'YXZ');
  camera.position.set(0, 0, dist);
  camera.lookAt(0, 0, 0);
  renderer.render(scene, camera);
}

let lx = 0, ly = 0;
view.addEventListener('pointerdown', (e) => { dragging = true; lx = e.clientX; ly = e.clientY; view.setPointerCapture(e.pointerId); });
view.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  yaw += (e.clientX - lx) * 0.008;
  pitch = Math.max(-1.3, Math.min(1.3, pitch + (e.clientY - ly) * 0.008));
  lx = e.clientX; ly = e.clientY;
});
const stop = () => { dragging = false; };
view.addEventListener('pointerup', stop);
view.addEventListener('pointercancel', stop);
view.addEventListener('wheel', (e) => { e.preventDefault(); dist = Math.max(4, Math.min(400, dist * Math.exp(e.deltaY * 0.001))); }, { passive: false });
view.addEventListener('dblclick', () => select(current));

$('cut').addEventListener('change', (e) => { EDF.clip.constant = e.target.checked ? 0 : 1e6; });
$('spin').addEventListener('change', (e) => { spin = e.target.checked; });
$('flow3d').addEventListener('change', (e) => { flowOn = e.target.checked; });
$('reset').addEventListener('click', () => select(current));

document.querySelectorAll('[data-part]').forEach((el) => {
  el.addEventListener('click', () => select(el.dataset.part));
  el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(el.dataset.part); } });
});

resize();
window.selectPart = select;
select('rig');
frame();
})();
