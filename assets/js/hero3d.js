/* RM Translation Hub — 3D home banner
   A slowly turning globe of light with travelling arcs, sitting behind the
   floating click-to-translate phrases. */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const panel = document.querySelector('.hero-panel, .page-hero-panel');
const canvas = panel ? panel.querySelector('canvas') : null;
const hero = panel;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let renderer = null;
try {
  if (!canvas) throw new Error('no globe on this page');
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (e) { renderer = null; }

if (renderer) {
  panel.querySelector('.hero-fallback')?.remove();
  const small = window.innerWidth < 760 || !!panel.closest('.page-hero');
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 10);
  const root = new THREE.Group();
  scene.add(root);

  const BLUE = new THREE.Color('#9FC0FF'), SKY = new THREE.Color('#FFFFFF'),
        WHITE = new THREE.Color('#6F96F5'), YELLOW = new THREE.Color('#FEC203');

  // ---------- Globe of points ----------
  const N = small ? 1800 : 3000;
  const R = 2.6;
  const pos = new Float32Array(N * 3), col = new Float32Array(N * 3), rnd = new Float32Array(N);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, rad = Math.sqrt(1 - y * y), th = golden * i;
    pos.set([Math.cos(th) * rad * R, y * R, Math.sin(th) * rad * R], i * 3);
    const r = Math.random();
    const c = r < 0.1 ? YELLOW : r < 0.55 ? BLUE : r < 0.85 ? SKY : WHITE;
    col.set([c.r, c.g, c.b], i * 3);
    rnd[i] = Math.random();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aCol', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('aRand', new THREE.BufferAttribute(rnd, 1));

  const uniforms = {
    uTime: { value: 0 }, uAngle: { value: 0 },
    uSize: { value: 40 }, uPixel: { value: renderer.getPixelRatio() }, uPulse: { value: 0 }
  };
  const points = new THREE.Points(geo, new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`
      uniform float uTime, uAngle, uSize, uPixel, uPulse;
      attribute vec3 aCol; attribute float aRand;
      varying vec3 vCol; varying float vAlpha;
      mat3 rotY(float a){ float c=cos(a), s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
      void main(){
        vec3 p = rotY(uAngle) * position;
        float wave = sin(p.y * 2.2 - uTime * 1.6) * 0.5 + 0.5;
        p *= 1.0 + 0.012 * sin(uTime * 1.3 + aRand * 30.0) + uPulse * 0.06 * wave;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float tw = 0.75 + 0.25 * sin(uTime * 2.0 + aRand * 50.0);
        gl_PointSize = uSize * uPixel * (0.5 + aRand * 0.8) * tw / -mv.z;
        vCol = mix(aCol, vec3(1.0, 0.78, 0.05), uPulse * wave * 0.8);
        vAlpha = 0.18 + 0.75 * smoothstep(-2.6, 2.6, p.z);
      }`,
    fragmentShader: /* glsl */`
      varying vec3 vCol; varying float vAlpha;
      void main(){
        vec2 c = gl_PointCoord - 0.5; float d = length(c);
        if (d > 0.5) discard;
        gl_FragColor = vec4(vCol, pow(smoothstep(0.5, 0.0, d), 1.4) * vAlpha);
      }`
  }));
  root.add(points);

  // ---------- Soft halo ----------
  const hc = document.createElement('canvas');
  hc.width = hc.height = 512;
  const hx = hc.getContext('2d');
  const hg = hx.createRadialGradient(256, 256, 0, 256, 256, 256);
  hg.addColorStop(0.0, 'rgba(70,120,255,0.16)');
  hg.addColorStop(0.55, 'rgba(70,120,255,0.14)');
  hg.addColorStop(0.64, 'rgba(90,140,255,0.22)');
  hg.addColorStop(0.8, 'rgba(60,110,240,0.06)');
  hg.addColorStop(1.0, 'rgba(0,0,0,0)');
  hx.fillStyle = hg;
  hx.fillRect(0, 0, 512, 512);
  const ht = new THREE.CanvasTexture(hc);
  ht.colorSpace = THREE.SRGBColorSpace;
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: ht, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.scale.setScalar(R * 2 / 0.6);
  halo.position.z = -0.5;
  root.add(halo);

  // ---------- Arcs with travelling pulses ----------
  const arcs = new THREE.Group();
  root.add(arcs);
  const arcMat = new THREE.ShaderMaterial({
    uniforms: { uTime: uniforms.uTime },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float aU; attribute float aOff; varying float vU; varying float vOff;
      void main(){ vU = aU; vOff = aOff; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform float uTime; varying float vU; varying float vOff;
      void main(){
        float head = fract(uTime * 0.22 + vOff);
        float g = exp(-pow((vU - head) * 9.0, 2.0));
        vec3 col = mix(vec3(0.55, 0.7, 1.0), vec3(1.0, 0.8, 0.1), g);
        float edge = smoothstep(0.0, 0.08, vU) * smoothstep(1.0, 0.92, vU);
        gl_FragColor = vec4(col, (0.14 + g * 0.86) * edge);
      }`
  });
  const onSphere = () => {
    const u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, s = Math.sqrt(1 - u * u);
    return new THREE.Vector3(Math.cos(a) * s, u, Math.sin(a) * s).multiplyScalar(R);
  };
  for (let i = 0; i < (small ? 8 : 14); i++) {
    const a = onSphere();
    let b = onSphere(), guard = 0;
    while (a.distanceTo(b) < R * 0.9 && guard++ < 20) b = onSphere();
    const mid = a.clone().add(b).normalize().multiplyScalar(R * (1.25 + a.distanceTo(b) * 0.12));
    const pts = new THREE.QuadraticBezierCurve3(a, mid, b).getPoints(80);
    const g = new THREE.BufferGeometry().setFromPoints(pts);
    const us = new Float32Array(pts.length), offs = new Float32Array(pts.length), off = Math.random();
    for (let j = 0; j < pts.length; j++) { us[j] = j / (pts.length - 1); offs[j] = off; }
    g.setAttribute('aU', new THREE.BufferAttribute(us, 1));
    g.setAttribute('aOff', new THREE.BufferAttribute(offs, 1));
    arcs.add(new THREE.Line(g, arcMat));
  }

  // ---------- Distant stars ----------
  const SN = 600, sp = new Float32Array(SN * 3);
  for (let i = 0; i < SN; i++) sp.set([(Math.random() - 0.5) * 40, (Math.random() - 0.5) * 24, -6 - Math.random() * 18], i * 3);
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xbcd0ff, size: 0.04, transparent: true, opacity: 0.4, depthWrite: false }));
  scene.add(stars);

  // ---------- Layout ----------
  function layout() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // Fit the globe inside the blue panel
    const visH = 2 * Math.tan(THREE.MathUtils.degToRad(21)) * 10, visW = visH * camera.aspect;
    const scale = Math.min(0.92, (visW * 0.7) / (2 * R * 1.1), (visH * 0.66) / (2 * R));
    root.scale.setScalar(scale);
    root.position.set(0, 0, 0);
    // Size of the globe on screen, used to size the still "RM Translation" core
    panel.style.setProperty('--globe', Math.round((2 * R * scale / visH) * h) + 'px');
  }
  if ('ResizeObserver' in window) new ResizeObserver(layout).observe(canvas); else window.addEventListener('resize', layout);
  layout();

  // ---------- Interaction ----------
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener('pointermove', (e) => {
    mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  // A gentle ripple across the globe each time a phrase is translated
  let pulse = 0;
  panel.addEventListener('click', (e) => { if (e.target.closest('.phrase')) pulse = 1; });

  let visible = true, running = false, angle = 0;
  const clock = new THREE.Clock();
  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = reduce ? 0 : clock.elapsedTime;
    uniforms.uTime.value = t;
    if (!reduce) angle += dt * 0.1;
    uniforms.uAngle.value = angle;
    arcs.rotation.y = angle;
    pulse = Math.max(0, pulse - dt * 1.2);
    uniforms.uPulse.value = pulse;
    mouse.x += (mouse.tx - mouse.x) * 0.04;
    mouse.y += (mouse.ty - mouse.y) * 0.04;
    root.rotation.y = mouse.x * 0.2;
    root.rotation.x = mouse.y * 0.1;
    stars.rotation.y = mouse.x * 0.04 + t * 0.004;
    renderer.render(scene, camera);
  }
  function loop() {
    if (running) return;
    running = true;
    clock.getDelta();
    const tick = () => {
      if (!visible) { running = false; return; }
      frame();
      if (!reduce || pulse > 0) requestAnimationFrame(tick); else running = false;
    };
    requestAnimationFrame(tick);
  }
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) loop(); }).observe(hero);
  hero.addEventListener('click', () => { if (reduce) { frame(); } });
  loop();
}
