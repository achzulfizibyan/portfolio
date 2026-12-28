import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const canvas = document.querySelector('#studio');
const gl = canvas.getContext('webgl2', {alpha:true, antialias:true, powerPreference:'low-power'});
if (gl) studio(gl);

function studio(context) {
  const renderer = new T.WebGLRenderer({canvas, context, alpha:true, antialias:true});
  const scene = new T.Scene();
  // The portrait and the orthographic camera share a square, ten-unit frame.
  const camera = new T.OrthographicCamera(-5,5,5,-5,0.1,60);
  camera.position.z = 20;
  scene.add(new T.HemisphereLight(0xffffff,0x9aafff,1.9));
  const key = new T.DirectionalLight(0xfff5df,2.15);
  key.position.set(-4,7,5);
  scene.add(key);
  const rim = new T.DirectionalLight(0xc4eeff,2);
  rim.position.set(5,2,-3);
  scene.add(rim);
  const navy = 0x112047, gold = 0xffb321, white = 0xf7fcff, silver = 0xb9d3ed;
  const materials = new Map();
  function mesh(parent, geometry, color, x,y,z) {
    if (!materials.has(color)) materials.set(color,new T.MeshStandardMaterial({color,metalness:0.16,roughness:0.36}));
    const part = new T.Mesh(geometry,materials.get(color));
    part.position.set(x,y,z);
    parent.add(part);
    return part;
  }
  function box(parent,w,h,d,color,x,y,z,r=0.04) {
    return mesh(parent,new RoundedBoxGeometry(w,h,d,2,r),color,x,y,z);
  }
  const laptop = new T.Group(), monitor = new T.Group(), pencil = new T.Group();
  scene.add(laptop,monitor,pencil);
  // Laptop with raised keyboard and a code glyph on its display.
  box(laptop,2.36,1.58,0.16,silver,0,0,0,0.1);
  box(laptop,2.19,1.41,0.06,navy,0,0,0.09);
  box(laptop,2.42,0.15,1.46,white,0,-0.78,0.64,0.075);
  box(laptop,2.08,0.03,0.66,navy,0,-0.70,0.48);
  for (let j=0;j<3;j++) box(laptop,1.94,0.025,0.10,0x637aab,0,-0.68,0.28+j*0.19);
  box(laptop,0.68,0.016,0.35,silver,0,-0.695,1.09);
  for (const side of [-1,1]) for (const sign of [-1,1]) {
    box(laptop,0.49,0.12,0.055,white,side*0.57,sign*0.155,0.15).rotation.z = -side*sign*0.72;
  }
  box(laptop,0.12,0.92,0.06,gold,0,0,0.15).rotation.z = -0.32;

  // Desktop display showing a vector editing canvas.
  box(monitor,2.36,1.7,0.24,navy,0,0,0,0.12);
  box(monitor,2.16,1.36,0.055,white,0,0.07,0.125);
  box(monitor,0.38,0.56,0.26,silver,0,-1,0);
  box(monitor,1.25,0.12,0.73,white,0,-1.28,0);
  box(monitor,0.77,0.77,0.05,0x2853dd,-0.28,0.14,0.17);
  mesh(monitor,new T.CircleGeometry(0.39,36),gold,0.2,-0.02,0.21);
  for (const x of [-0.66,0.1]) for (const y of [-0.24,0.52]) {
    box(monitor,0.1,0.1,0.04,navy,x,y,0.24);
  }
  for (let j=0;j<3;j++) box(monitor,0.17,0.17,0.04,[0xff7654,0x10bfa9,navy][j],0.84,0.41-j*0.32,0.18);

  mesh(pencil,new T.CylinderGeometry(0.17,0.17,1.7,6),gold,0,0,0);
  mesh(pencil,new T.CylinderGeometry(0.18,0.18,0.22,12),silver,0,0.94,0);
  mesh(pencil,new T.CylinderGeometry(0.165,0.165,0.21,12),0xff6656,0,1.15,0);
  mesh(pencil,new T.CylinderGeometry(0.17,0.045,0.38,6),0xffdfab,0,-1.04,0);
  mesh(pencil,new T.CylinderGeometry(0.046,0,0.14,6),navy,0,-1.3,0);
  const ring = mesh(scene,new T.TorusGeometry(0.34,0.105,12,36),gold,-3.09,-1.96,0);

  let visible = false, frame = 0, last = 0, time = 0, scroll = 0;
  const pointer = new T.Vector2(), aim = new T.Vector2();
  const hero = document.querySelector('.hero');
  hero.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const rect = hero.getBoundingClientRect();
    aim.set((e.clientX-rect.left)/rect.width-0.5,(e.clientY-rect.top)/rect.height-0.5);
  });
  hero.addEventListener('pointerleave', () => aim.set(0,0));
  function draw() {
    const x = pointer.x, y = pointer.y;
    laptop.position.set(-3.43,1.26+0.14*Math.sin(time*1.24)+scroll*0.95,0);
    laptop.rotation.set(0.30+y*0.34,0.48+x*0.46+scroll*0.45,0.15+0.055*Math.cos(time));
    monitor.position.set(3.44,2.26+0.13*Math.cos(time)+scroll*0.6,0);
    monitor.rotation.set(0.15+y*0.3,-0.45+x*0.45-scroll*0.48,-0.13+0.05*Math.sin(time));
    pencil.position.set(3.57,-1.17+0.14*Math.sin(time+0.7)+scroll*0.65,1);
    pencil.rotation.set(-0.25,time*0.5,-0.67+x*0.3-scroll*0.4,'ZXY');
    ring.rotation.set(0.4+scroll,0.55+0.55*Math.sin(time),time*0.3);
    ring.position.y = -1.9+0.14*Math.cos(time*1.25)+scroll*1.3;
    renderer.render(scene,camera);
  }
  function resize() {
    const size = Math.min(1000,Math.round(canvas.clientWidth*Math.min(devicePixelRatio,1.65)));
    if (size) { renderer.setSize(size,size,false); draw(); }
  }
  function tick(now) {
    frame = requestAnimationFrame(tick);
    if (now-last < 1000/30-1) return;
    const dt = Math.min((now-last)/1000,0.075);
    time += dt;
    last = now;
    pointer.lerp(aim,1-Math.exp(-6*dt));
    const rect = hero.getBoundingClientRect();
    scroll = T.MathUtils.damp(scroll,T.MathUtils.clamp(-rect.top/rect.height,0,1),7,dt);
    draw();
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden && !canvas.hasAttribute('data-paused') && !context.isContextLost()) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(canvas);
  document.addEventListener('visibilitychange', sync);
  canvas.addEventListener('motionchange',sync);
  canvas.addEventListener('webglcontextlost',sync);
  canvas.addEventListener('webglcontextrestored', () => {resize();sync();});
  resize();
  canvas.setAttribute('data-ready','');
  canvas.dispatchEvent(new Event('ready'));
}
