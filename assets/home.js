/* Home page: 3D story, opening, events teaser. Needs data.js and site.js first. */
// the 3D chart uses one row per event: [year, date, title, type, venue, attendance]
const EVENTS_T = ACM.sorted(1).map(e => [String(ACM.year(e)), ACM.label(e).replace(/ \d{4}$/, ''), e.short || e.title, e.type, e.venue, e.attendance]);
const sortKey = () => 0; // already in date order

/* ---------------- 3D story: ACM → 50 events → KLH ---------------- */
(function story() {
  if (!window.THREE) return;
  const stage = document.getElementById('stage');
  const canvas = document.getElementById('gl');
  const tip = document.getElementById('tip');
  const hint = document.getElementById('hint');
  const labelsEl = document.getElementById('labels');
  const dots = [...stage.querySelectorAll('.dots i')];
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { return; }
  if (!renderer.getContext()) return;
  stage.classList.add('ready');
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);
  camera.position.set(0, 1.5, 40);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x808080, 0.75));
  const sun = new THREE.DirectionalLight(0xffffff, 0.5);
  sun.position.set(-10, 18, 16);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 1, far: 60 });
  scene.add(sun);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.ShadowMaterial({ opacity: 0.12 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -5.45; ground.receiveShadow = true;
  scene.add(ground);

  /* ---- shapes ---- */
  const GLYPHS = {
    A: [".###.","#...#","#...#","#####","#...#","#...#","#...#"],
    C: [".####","#....","#....","#....","#....","#....",".####"],
    M: ["#...#","##.##","#.#.#","#.#.#","#...#","#...#","#...#"],
    K: ["#...#","#..#.","#.#..","##...","#.#..","#..#.","#...#"],
    L: ["#....","#....","#....","#....","#....","#....","#####"],
    H: ["#...#","#...#","#...#","#####","#...#","#...#","#...#"]
  };
  /* colours sampled from the ACM x KLH logo: A, C sky blue; K, L crimson;
     M and H carry the logo's multi-colour gradients, top to bottom per leg */
  const LOGO = {
    acm: '#2FB2F3', klh: '#B81A26',
    mLeft:  ['#3E8A72', '#2F7FB0', '#22446E', '#4F86A6', '#7BB6C8'],
    mMid:   ['#7A4E62', '#5E3A50'],
    mRight: ['#A8325C', '#B8323A', '#D06A50', '#C98A6A', '#8DB0B8'],
    hLeft:  ['#D71A61', '#D8303A', '#E4644A', '#D88A30', '#D9A85A'],
    hBar:   ['#A8455E'],
    hRight: ['#3CB8C4', '#18A8BC', '#2D648D', '#1780B0', '#2A9078']
  };
  function grad(stops, t) {
    if (stops.length === 1) return new THREE.Color(stops[0]);
    const x = Math.min(Math.max(t, 0), 1) * (stops.length - 1), k = Math.min(Math.floor(x), stops.length - 2);
    return new THREE.Color(stops[k]).lerp(new THREE.Color(stops[k + 1]), x - k);
  }
  function paint(ch, col, r) {
    const t = r / 6;
    if (ch === 'M') return col === 0 ? grad(LOGO.mLeft, t) : col === 4 ? grad(LOGO.mRight, t) : grad(LOGO.mMid, t * 2);
    if (ch === 'H') return col === 0 ? grad(LOGO.hLeft, t) : col === 4 ? grad(LOGO.hRight, t) : grad(LOGO.hBar, 0);
    return new THREE.Color(ch === 'A' || ch === 'C' ? LOGO.acm : LOGO.klh);
  }
  function word(w) {
    const out = [], colors = [];
    [...w].forEach((ch, li) => GLYPHS[ch].forEach((row, r) => [...row].forEach((c, col) => {
      if (c !== '#') return;
      for (let z = 0; z < 2; z++) { out.push(new THREE.Vector3(li * 6 + col - 8, 3 - r, z - 0.5)); colors.push(paint(ch, col, r)); }
    })));
    out.colors = colors;
    return out;
  }
  const ACM = word('ACM'), KLH = word('KLH');

  const YEARS = ['2023', '2024', '2025', '2026'];
  const BAR = [], BAR_EV = [], yearInfo = [];
  YEARS.forEach((y, yi) => {
    const evs = EVENTS_T.filter(e => e[0] === y).sort((a, b) => sortKey(a) - sortKey(b));
    const x0 = -7.25 + yi * 4.5;
    evs.forEach((e, j) => {
      BAR.push(new THREE.Vector3(x0 + (j % 2), -5 + Math.floor(j / 2), 0));
      BAR_EV.push(e);
    });
    yearInfo.push({ y, n: evs.length, base: new THREE.Vector3(x0 + 0.5, -5.9, 0.6) });
  });

  const L = Math.max(ACM.length, KLH.length, BAR.length);
  const SAT = 26, N = L + SAT;

  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const ink = new THREE.Color(0x22446E), cobalt = new THREE.Color(0x2FB2F3),
        paper = new THREE.Color(0xEAF6FD),
        acmBlue = new THREE.Color(0x2FB2F3), klhRed = new THREE.Color(0xB81A26), signal = new THREE.Color(0xB81A26);
  const accentPick = Array.from({ length: L }, () => rnd() < 0.11);

  /* per-state targets for letter cubes: [position, scale] */
  const STATES = [ACM, BAR, KLH].map(shape => Array.from({ length: L }, (_, i) =>
    shape[i] ? { p: shape[i], s: 1 } : { p: new THREE.Vector3((rnd() - .5) * 18, -6.5, (rnd() - .5) * 4), s: 0 }));

  function stateColor(state, i) {
    if (state === 1) return i < BAR.length && BAR_EV[i][3] === 'Hackathon' ? signal : cobalt;
    if (state === 2) return i < KLH.length ? KLH.colors[i] : klhRed;
    return i < ACM.length ? ACM.colors[i] : acmBlue;
  }

  /* ---- mesh ---- */
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 0.9, 0.9),
    new THREE.MeshStandardMaterial({ roughness: 0.45, metalness: 0.05 }), N);
  mesh.castShadow = true; mesh.receiveShadow = true;
  const rawSetColor = mesh.setColorAt.bind(mesh);   // logo colours are sRGB: convert for correct lighting
  mesh.setColorAt = (i, c) => rawSetColor(i, c.clone().convertSRGBToLinear());
  for (let i = 0; i < N; i++) mesh.setColorAt(i, i < L ? stateColor(0, i) : (i % 4 === 0 ? cobalt : i % 4 === 1 ? signal : paper));
  const group = new THREE.Group();
  group.add(mesh); scene.add(group);

  const pos = [], vel = [], rot = [], spin = [], delay = [], home = [], scl = [], sclT = [];
  for (let i = 0; i < N; i++) {
    const h = i < L ? STATES[0][i].p.clone() : new THREE.Vector3();
    home.push(h);
    pos.push(reduce ? h.clone() : new THREE.Vector3((rnd() - .5) * 60, 14 + rnd() * 20, (rnd() - .5) * 30));
    vel.push(new THREE.Vector3());
    rot.push(new THREE.Euler(rnd() * 6, rnd() * 6, 0));
    spin.push(new THREE.Vector3());
    const s0 = i < L ? STATES[0][i].s : 0.55;
    scl.push(s0); sclT.push(s0);
    delay.push(i < L ? (h.x + 9) * 0.045 + rnd() * 0.25 : 0.9 + rnd() * 0.6);
  }

  /* ---- year labels (HTML, positioned from 3D) ---- */
  const labelNodes = yearInfo.map(info => {
    const d = document.createElement('div');
    d.className = 'ylabel';
    d.innerHTML = `<b>${info.y}</b><span>${info.n} events</span>`;
    labelsEl.appendChild(d);
    return d;
  });

  /* ---- state switching ---- */
  let state = 0, hovered = -1;
  function setState(s) {
    if (s === state) return;
    state = s;
    for (let i = 0; i < L; i++) {
      const t = STATES[s][i];
      home[i].copy(t.p); sclT[i] = t.s;
      mesh.setColorAt(i, stateColor(s, i));
      vel[i].add(new THREE.Vector3((rnd() - .5) * .5, rnd() * .6, (rnd() - .5) * .5));
      spin[i].x += (rnd() - .5) * .5; spin[i].y += (rnd() - .5) * .5;
    }
    mesh.instanceColor.needsUpdate = true;
    hovered = -1; tip.classList.remove('on');
    stage.classList.toggle('show-bars', s === 1);
    dots.forEach((d, k) => d.classList.toggle('on', k === s));
    const isTouch = matchMedia('(pointer: coarse)').matches || innerWidth <= 900;
    hint.textContent = isTouch
      ? ['', 'Tap a cube to view the event', ''][s]
      : ['Move your cursor to interact', 'Hover over a cube to view the event', 'Move your cursor to interact'][s];
  }
  const steps = [...document.querySelectorAll('.step[data-step]')];
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) setState(+en.target.dataset.step); });
  }, { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach(st => io.observe(st));

  /* ---- pointer ---- */
  const dummy = new THREE.Object3D();
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2(9, 9);
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const hit = new THREE.Vector3(), local = new THREE.Vector3(), tmp = new THREE.Vector3();
  let pointerIn = false, tx = 0, ty = 0, px = 0, py = 0;

  function onMove(e) {
    const r = canvas.getBoundingClientRect();
    px = e.clientX - r.left; py = e.clientY - r.top;
    ndc.set((px / r.width) * 2 - 1, -(py / r.height) * 2 + 1);
    tx = ndc.x; ty = ndc.y; pointerIn = true;
  }
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerleave', () => { pointerIn = false; tx = ty = 0; hovered = -1; tip.classList.remove('on'); });
  canvas.addEventListener('pointerdown', e => {
    onMove(e);
    if (state === 1) return;   // in the chart, a tap selects a cube instead
    for (let i = 0; i < N; i++) vel[i].add(new THREE.Vector3((rnd() - .5) * .8, rnd() * .9, (rnd() - .2) * .9));
  });

  function showTip(i) {
    const e = BAR_EV[i];
    tip.innerHTML = `<span class="mono">${e[1]} ${e[0]} · ${e[3]}</span><strong>${e[2]}</strong><small>${e[4]}${e[5] ? ` · ${e[5]} ${/^\d/.test(e[5]) ? 'attended' : ''}` : ''}</small>`;
    tip.classList.add('on');
    const r = stage.getBoundingClientRect();
    const tw = tip.offsetWidth || 240, th = tip.offsetHeight || 96;
    const left = Math.max(8, Math.min(px + 14, r.width - tw - 8));
    const top = Math.max(8, Math.min(py - th / 2, r.height - th - 8));
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
  }

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = Math.max(38, 22 / (2 * Math.tan(THREE.MathUtils.degToRad(16)) * camera.aspect));
    camera.updateProjectionMatrix();
  }
  resize(); addEventListener('resize', resize);

  const clock = new THREE.Clock();
  let visible = true;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(stage);

  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    const t = clock.getElapsedTime();
    const bars = state === 1;

    const ry = bars ? (pointerIn ? tx * 0.18 : 0.22) : (pointerIn ? tx * 0.45 : Math.sin(t * 0.35) * 0.22);
    const rx = bars ? 0.12 : (pointerIn ? -ty * 0.18 : 0.06);
    group.rotation.y += (ry - group.rotation.y) * 0.05;
    group.rotation.x += (rx - group.rotation.x) * 0.05;
    group.position.y = bars ? 0.6 : Math.sin(t * 0.8) * 0.15;
    group.updateMatrixWorld();

    let haveHit = false;
    if (pointerIn) {
      ray.setFromCamera(ndc, camera);
      if (bars) {
        const hits = ray.intersectObject(mesh);
        const h = hits.find(x => x.instanceId < BAR.length);
        const id = h ? h.instanceId : -1;
        if (id !== hovered) {
          if (hovered >= 0) mesh.setColorAt(hovered, stateColor(1, hovered));
          hovered = id;
          if (id >= 0) { mesh.setColorAt(id, ink); showTip(id); } else tip.classList.remove('on');
          mesh.instanceColor.needsUpdate = true;
        } else if (id >= 0) showTip(id);
      } else if (ray.ray.intersectPlane(plane, hit)) {
        local.copy(hit); group.worldToLocal(local); haveHit = true;
      }
    }

    for (let i = 0; i < N; i++) {
      const p = pos[i], v = vel[i], h = home[i];
      if (i >= L) {
        const a = t * 0.12 + i;
        h.set(Math.cos(a) * (12 + (i % 3) * 1.6), Math.sin(a * 2) * 4.5 + (bars ? 2 : 0), Math.sin(a) * 5);
      }
      if (t > delay[i] || reduce) {
        const k = i < L ? 0.045 : 0.02;
        v.x += (h.x - p.x) * k; v.y += (h.y - p.y) * k; v.z += (h.z - p.z) * k;
      } else v.y -= 0.004;
      if (bars && i === hovered) v.z += (1.4 - (p.z - h.z)) * 0.08;
      if (haveHit) {
        const dx = p.x - local.x, dy = p.y - local.y, d = Math.hypot(dx, dy), R = 3.4;
        if (d < R) {
          const f = (1 - d / R) * 0.55;
          v.x += (dx / (d || 1)) * f; v.y += (dy / (d || 1)) * f; v.z += f * 1.1;
          spin[i].x += f * 0.3; spin[i].y += f * 0.4;
        }
      }
      v.multiplyScalar(0.86);
      p.add(v);
      spin[i].multiplyScalar(0.92);
      rot[i].x = rot[i].x * 0.9 + spin[i].x; rot[i].y = rot[i].y * 0.9 + spin[i].y;
      scl[i] += (sclT[i] - scl[i]) * 0.08;
      dummy.position.copy(p); dummy.rotation.copy(rot[i]);
      const s = Math.max(scl[i], 0.0001);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;

    if (bars) {
      const w = stage.clientWidth, hgt = stage.clientHeight;
      yearInfo.forEach((info, k) => {
        tmp.copy(info.base).applyMatrix4(group.matrixWorld).project(camera);
        labelNodes[k].style.left = ((tmp.x + 1) / 2 * w) + 'px';
        labelNodes[k].style.top = ((1 - tmp.y) / 2 * hgt) + 'px';
      });
    }
    renderer.render(scene, camera);
  }
  frame();
})();

/* ---------------- opening: ACMKLH in cubes, scroll to enter ---------------- */
(function intro() {
  const sec = document.getElementById('intro');
  const pin = sec.querySelector('.intro-pin');
  const canvas = document.getElementById('introGl');
  const dotsEl = document.getElementById('introDots');

  // drifting background dots
  let ds = 11; const dr = () => (ds = (ds * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 26; i++) {
    const b = document.createElement('b');
    b.style.left = (dr() * 100) + '%'; b.style.top = (dr() * 100) + '%';
    b.style.setProperty('--d', (10 + dr() * 12) + 's');
    b.style.setProperty('--dx', ((dr() - .5) * 80) + 'px');
    b.style.setProperty('--dy', ((dr() - .5) * 80) + 'px');
    const s = 5 + dr() * 6; b.style.width = b.style.height = s + 'px';
    b.style.setProperty('--c', ['rgba(47,178,243,.35)', 'rgba(184,26,38,.25)', 'rgba(47,127,176,.3)', 'rgba(217,168,90,.35)'][i % 4]);
    dotsEl.appendChild(b);
  }

  // scroll progress → CSS variables
  let p = 0;
  const smooth = (a, b, x) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
  function onScroll() {
    const span = sec.offsetHeight - innerHeight;
    p = Math.min(Math.max(scrollY / span, 0), 1);
    pin.style.setProperty('--p', p.toFixed(4));
    pin.style.setProperty('--ui', (1 - smooth(0.02, 0.22, p)).toFixed(3));
        pin.style.setProperty('--fade', (1 - smooth(0.62, 0.9, p)).toFixed(3));
  }
  let entered = false;
  function enterSite() {
    if (entered) return;
    entered = true;
    const h = sec.offsetHeight;
    const y = scrollY;
    sec.style.display = 'none';
    document.documentElement.classList.add('intro-seen');
    scrollTo({ top: Math.max(0, y - h), behavior: 'instant' });
    try { sessionStorage.setItem('acmIntroSeen', '1'); } catch (e) { /* storage unavailable */ }
    removeEventListener('scroll', onScroll);
  }
  addEventListener('scroll', () => { if (!entered && scrollY >= sec.offsetTop + (sec.offsetHeight - innerHeight) * 0.9) enterSite(); }, { passive: true });
  if (document.documentElement.classList.contains('intro-seen')) { entered = true; sec.style.display = 'none'; }
  else addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  document.getElementById('enterBtn').addEventListener('click', () => {
    const target = sec.offsetTop + sec.offsetHeight;
    scrollTo({ top: target, behavior: reduce ? 'auto' : 'smooth' });
    // when the smooth scroll lands, the scroll listener above removes the opening
  });

  if (!window.THREE || entered) return;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { return; }
  if (!renderer.getContext()) return;
  sec.classList.add('ready');
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;   // so lit faces show the true logo colours

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 400);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x808080, 0.75));
  const key = new THREE.DirectionalLight(0xffffff, 0.45);
  key.position.set(-12, 16, 20); scene.add(key);

  const G = {
    A: [".###.","#...#","#...#","#####","#...#","#...#","#...#"],
    C: [".####","#....","#....","#....","#....","#....",".####"],
    M: ["#...#","##.##","#.#.#","#.#.#","#...#","#...#","#...#"],
    K: ["#...#","#..#.","#.#..","##...","#.#..","#..#.","#...#"],
    L: ["#....","#....","#....","#....","#....","#....","#####"],
    H: ["#...#","#...#","#...#","#####","#...#","#...#","#...#"]
  };
  // colours sampled from the logo: A, C sky blue; K, L crimson; M and H carry the logo gradients
  const LOGO = {
    acm: '#2FB2F3', klh: '#B81A26',
    mLeft:  ['#3E8A72', '#2F7FB0', '#22446E', '#4F86A6', '#7BB6C8'],
    mMid:   ['#7A4E62', '#5E3A50'],
    mRight: ['#A8325C', '#B8323A', '#D06A50', '#C98A6A', '#8DB0B8'],
    hLeft:  ['#D71A61', '#D8303A', '#E4644A', '#D88A30', '#D9A85A'],
    hBar:   ['#A8455E'],
    hRight: ['#3CB8C4', '#18A8BC', '#2D648D', '#1780B0', '#2A9078']
  };
  const grad = (stops, t) => {
    if (stops.length === 1) return new THREE.Color(stops[0]);
    const x = Math.min(Math.max(t, 0), 1) * (stops.length - 1), k = Math.min(Math.floor(x), stops.length - 2);
    return new THREE.Color(stops[k]).lerp(new THREE.Color(stops[k + 1]), x - k);
  };
  const paint = (ch, col, r) => {
    const t = r / 6;
    if (ch === 'M') return col === 0 ? grad(LOGO.mLeft, t) : col === 4 ? grad(LOGO.mRight, t) : grad(LOGO.mMid, t * 2);
    if (ch === 'H') return col === 0 ? grad(LOGO.hLeft, t) : col === 4 ? grad(LOGO.hRight, t) : grad(LOGO.hBar, 0);
    return new THREE.Color('ACM'.includes(ch) ? LOGO.acm : LOGO.klh);
  };
  const homes = [], cols = [];
  [..."ACMKLH"].forEach((ch, li) => G[ch].forEach((row, r) => [...row].forEach((c, col) => {
    if (c !== '#') return;
    for (let z = 0; z < 2; z++) { homes.push(new THREE.Vector3(li * 6 + col - 17, 3 - r, z - 0.5)); cols.push(paint(ch, col, r)); }
  })));
  const N = homes.length;
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.92, 0.92, 0.92),
    new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0 }), N);
  const tmpC = new THREE.Color();
  cols.forEach((c, i) => mesh.setColorAt(i, c.clone().convertSRGBToLinear()));
  const group = new THREE.Group(); group.add(mesh); scene.add(group);

  let seed = 3; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pos = [], vel = [], rot = [], spin = [], burst = [], delay = [];
  for (let i = 0; i < N; i++) {
    const h = homes[i];
    pos.push(reduce ? h.clone() : new THREE.Vector3(h.x * 2.2 + (rnd() - .5) * 20, (rnd() - .5) * 40, -40 - rnd() * 40));
    vel.push(new THREE.Vector3()); rot.push(new THREE.Euler(rnd() * 3, rnd() * 3, 0)); spin.push(new THREE.Vector3());
    burst.push(new THREE.Vector3(h.x * 0.9 + (rnd() - .5) * 16, h.y * 2 + (rnd() - .5) * 18, 20 + rnd() * 50));
    delay.push((h.x + 18) * 0.02 + rnd() * 0.2);
  }

  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(9, 9);
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), hit = new THREE.Vector3(), local = new THREE.Vector3();
  let inside = false, tx = 0, ty = 0;
  canvas.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    tx = ndc.x; ty = ndc.y; inside = true;
  });
  canvas.addEventListener('pointerleave', () => { inside = false; tx = ty = 0; });

  let baseZ = 60;
  function resize() {
    const w = pin.clientWidth, h = pin.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    baseZ = Math.max(44, 40 / (2 * Math.tan(THREE.MathUtils.degToRad(15)) * camera.aspect));
    camera.updateProjectionMatrix();
  }
  resize(); addEventListener('resize', resize);

  const dummy = new THREE.Object3D(), clock = new THREE.Clock();
  let visible = true;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(pin);

  function frame() {
    requestAnimationFrame(frame);
    if (!visible || p >= 0.999) return;
    const t = clock.getElapsedTime();
    const e = reduce ? 0 : smooth(0.04, 0.95, p);           // burst amount from scroll

    camera.position.set(0, 0, baseZ * (1 - 0.35 * e));
    camera.lookAt(0, 0, 0);
    group.rotation.y += ((inside ? tx * 0.25 : Math.sin(t * 0.4) * 0.08) - group.rotation.y) * 0.05;
    group.rotation.x += ((inside ? -ty * 0.12 : 0) - group.rotation.x) * 0.05;
    group.position.y = Math.sin(t * 0.9) * 0.2;
    group.updateMatrixWorld();

    let haveHit = false;
    if (inside && e < 0.05) {
      ray.setFromCamera(ndc, camera);
      if (ray.ray.intersectPlane(plane, hit)) { local.copy(hit); group.worldToLocal(local); haveHit = true; }
    }
    for (let i = 0; i < N; i++) {
      const ps = pos[i], v = vel[i], h = homes[i];
      if (t > delay[i] || reduce) { v.x += (h.x - ps.x) * 0.05; v.y += (h.y - ps.y) * 0.05; v.z += (h.z - ps.z) * 0.05; }
      if (haveHit) {
        const dx = ps.x - local.x, dy = ps.y - local.y, d = Math.hypot(dx, dy), R = 3.6;
        if (d < R) { const f = (1 - d / R) * 0.5; v.x += dx / (d || 1) * f; v.y += dy / (d || 1) * f; v.z += f; spin[i].x += f * .3; spin[i].y += f * .4; }
      }
      v.multiplyScalar(0.86); ps.add(v);
      spin[i].multiplyScalar(0.92);
      rot[i].x = rot[i].x * 0.9 + spin[i].x; rot[i].y = rot[i].y * 0.9 + spin[i].y;

      dummy.position.set(ps.x + burst[i].x * e, ps.y + burst[i].y * e, ps.z + burst[i].z * e);
      dummy.rotation.set(rot[i].x + e * (i % 7), rot[i].y + e * (i % 5), e * (i % 3));
      dummy.scale.setScalar(1 - 0.4 * e);
      dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
  }
  frame();
})();


/* events teaser */
// show the flat placeholders only if the 3D has not started after a few seconds (no WebGL or a blocked library)
setTimeout(() => {
  [document.getElementById('intro'), document.getElementById('stage')].forEach(el => {
    if (el && !el.classList.contains('ready')) el.classList.add('no3d');
  });
}, 3000);
UI.nextUp(document.getElementById('nextup'));
document.getElementById('homeEvents').innerHTML = ACM.sorted(-1).filter(e => e.featured && ACM.status(e) === 'past').slice(0, 3).map(e => UI.card(e)).join('');
