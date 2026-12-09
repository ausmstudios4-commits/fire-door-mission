/* Fire Door Mission — 3D fire door for the inspection popup ("View on 3D fire door").
   Loads three.js (vendor/) and the GLB (assets/fire-door-data.js, base64) only when first opened.
   FireDoor3D.mount(host, pointIndex) shows the door, flies to that inspection point and runs its animation. */
(() => {
  'use strict';
  const SCRIPTS = ['vendor/three.min.js', 'vendor/GLTFLoader.js', 'vendor/OrbitControls.js', 'vendor/RoomEnvironment.js', 'assets/fire-door-data.js'];
  let loading = null;
  const load = () => loading || (loading = SCRIPTS.reduce((p, src) => p.then(() => new Promise((ok, fail) => {
    if (src.includes('three.min') && window.THREE) return ok();
    const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => fail(new Error(src)); document.head.appendChild(s);
  })), Promise.resolve()));

  // per inspection point: parts to frame, door angle (deg, negative = open towards viewer), camera direction
  const VIEW = [
    { parts: ['door_slab', 'frame'], angle: -30, dir: [0.5, 0.2, 1], dist: 3.3 },
    { parts: ['seal'], angle: -75, dir: [0.35, 0.15, 1], dist: 1.6 },
    { parts: ['closer_body', 'closer_arm', 'closer_track'], angle: -40, dir: [0.5, -0.2, 1], dist: 1.1, demo: 'close' },
    { parts: ['kick_plate'], angle: -40, dir: [0.45, 0.45, 1], dist: 1.6, low: true },
    { parts: ['holder'], angle: -110, dir: [0.4, 0.1, 1], dist: 1.1, demo: 'release' },
    { parts: ['door_slab', 'frame'], angle: -90, dir: [0.25, 0.3, 1], dist: 4.2 }
  ];
  let ctx = null;

  function build(host) {
    const T = window.THREE;
    const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); renderer.outputEncoding = T.sRGBEncoding; renderer.shadowMap.enabled = true;
    const scene = new T.Scene();
    if (T.RoomEnvironment) scene.environment = new T.PMREMGenerator(renderer).fromScene(new T.RoomEnvironment(), 0.04).texture;
    scene.add(new T.HemisphereLight(0xffffff, 0x8a8f94, 0.45));
    const sun = new T.DirectionalLight(0xffffff, 0.9); sun.position.set(2.5, 4, 3.5); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -2.5, right: 2.5, top: 3, bottom: -1, near: 0.5, far: 12 }); scene.add(sun);
    const floor = new T.Mesh(new T.PlaneGeometry(12, 12), new T.ShadowMaterial({ opacity: 0.18 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
    const camera = new T.PerspectiveCamera(38, 1, 0.05, 50); camera.position.set(1.6, 1.55, 3.6);
    const controls = new T.OrbitControls(camera, renderer.domElement); controls.enableDamping = true; controls.minDistance = 0.4; controls.maxDistance = 7; controls.maxPolarAngle = Math.PI * 0.52; controls.target.set(-0.2, 1.05, 0);
    const c = { T, renderer, scene, camera, controls, nodes: {}, angle: 0, from: 0, to: 0, t0: 0, dur: 1, ease: x => 1 - Math.pow(1 - x, 3), fly: null, slide: new T.Vector3(0.05, 2.026, 0.081), host: null, ro: null, alive: true };
    const bin = Uint8Array.from(atob(window.FIRE_DOOR_GLB), ch => ch.charCodeAt(0));
    return new Promise((ok, fail) => new T.GLTFLoader().parse(bin.buffer, '', g => {
      scene.add(g.scene);
      g.scene.traverse(o => { if (o.name) c.nodes[o.name] = o; if (o.isMesh) { o.castShadow = o.receiveShadow = true; if (o.material && o.material.name === 'Wired_Glass') { o.material.transparent = true; o.material.depthWrite = false; } } });
      c.door = c.nodes.door_leaf; c.arm = c.nodes.closer_arm; c.led = c.nodes.holder_led; if (c.led) { c.led.material = c.led.material.clone(); }
      g.scene.updateMatrixWorld(true);
      c.armL0 = c.door.worldToLocal(c.slide.clone()).sub(c.arm.position).length();
      renderer.setAnimationLoop(now => tick(c, now)); ok(c);
    }, fail));
  }
  function aim(c) {
    c.door.updateMatrixWorld(true);
    const local = c.door.worldToLocal(c.slide.clone()).sub(c.arm.position);
    c.arm.quaternion.setFromUnitVectors(new c.T.Vector3(1, 0, 0), local.clone().normalize()); c.arm.scale.set(local.length() / c.armL0, 1, 1);
  }
  function swing(c, deg, ms, ease) { c.from = c.angle; c.to = deg * Math.PI / 180; c.t0 = performance.now(); c.dur = ms; c.ease = ease || (x => 1 - Math.pow(1 - x, 3)); }
  const smooth = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  function tick(c, now) {
    if (!c.host || !c.host.isConnected) return;
    if (c.angle !== c.to) { const k = Math.min(1, (now - c.t0) / c.dur); c.angle = c.from + (c.to - c.from) * c.ease(k); if (k >= 1) c.angle = c.to; c.door.rotation.y = c.angle; aim(c); }
    if (c.fly) { const k = Math.min(1, (now - c.fly.t0) / 900), e = smooth(k); c.camera.position.lerpVectors(c.fly.p0, c.fly.p1, e); c.controls.target.lerpVectors(c.fly.q0, c.fly.q1, e); if (k >= 1) c.fly = null; }
    c.controls.update(); c.renderer.render(c.scene, c.camera);
  }
  function focus(c, i) {
    const v = VIEW[i] || VIEW[0], T = c.T; clearTimeout(c.demoTimer);
    if (c.led) c.led.material.emissive.set(0x20ff60);
    swing(c, v.angle, 900);
    setTimeout(() => {
      const box = new T.Box3(); v.parts.forEach(n => c.nodes[n] && box.expandByObject(c.nodes[n]));
      const ctr = box.getCenter(new T.Vector3()), sz = box.getSize(new T.Vector3()); if (v.low) ctr.y = 0.25;
      const dist = v.dist || Math.max(0.6, Math.max(sz.x, sz.y, sz.z) * 1.3);
      c.fly = { t0: performance.now(), p0: c.camera.position.clone(), q0: c.controls.target.clone(), q1: ctr, p1: ctr.clone().add(new T.Vector3(...v.dir).normalize().multiplyScalar(dist)) };
    }, 950);
    if (v.demo === 'close') c.demoTimer = setTimeout(() => swing(c, 0, 2600, x => x < .85 ? (x / .85) ** 2 * .97 : .97 + .03 * ((x - .85) / .15)), 2600);
    if (v.demo === 'release') c.demoTimer = setTimeout(() => { swing(c, -165, 1200); c.demoTimer = setTimeout(() => { if (c.led) c.led.material.emissive.set(0x000000); swing(c, 0, 3200, x => x < .85 ? (x / .85) ** 2 * .97 : .97 + .03 * ((x - .85) / .15)); }, 2200); }, 2200);
  }

  async function mount(host, i) {
    host.innerHTML = '<div class="fd3d"><div class="fd3d-status" role="status">Loading the 3D fire door…</div><p class="fd3d-help">Drag to rotate · scroll to zoom</p><button type="button" class="fd3d-replay">↻ Replay</button></div>';
    const box = host.querySelector('.fd3d'), status = host.querySelector('.fd3d-status');
    try {
      await load();
      if (!ctx) ctx = await build(box);
      if (!host.isConnected) return;
      ctx.host = box; box.prepend(ctx.renderer.domElement); status.remove();
      const size = () => { const w = box.clientWidth, h = box.clientHeight; if (w && h) { ctx.renderer.setSize(w, h, false); ctx.camera.aspect = w / h; ctx.camera.updateProjectionMatrix(); } };
      if (ctx.ro) ctx.ro.disconnect(); ctx.ro = new ResizeObserver(size); ctx.ro.observe(box); size();
      box.querySelector('.fd3d-replay').onclick = () => focus(ctx, i);
      focus(ctx, i);
    } catch (e) { status.textContent = '3D view could not start on this device. The guide images are still available.'; }
  }
  function dispose() { if (ctx) { clearTimeout(ctx.demoTimer); ctx.host = null; if (ctx.ro) ctx.ro.disconnect(); } }
  window.FireDoor3D = { mount, dispose };
})();
