/* The overhaul's select-screen garage: a small toy-box pit garage built round
   the world's turntable spot (world.info.turn), shown only on the select
   screen, so the racer you pick sits on a real turntable in front of a
   pegboard wall instead of in the middle of a course.

   Cheap on purpose: painted canvas textures on unlit (basic) materials, so
   it looks the same in every world whatever that world's lights are; a few
   lit tyres for depth. No text (the Adobe faces are image-only, and this
   set reads without words).                                            */

import * as THREE from 'three/webgpu';
import { canvasTex } from './geo.js';

const basic = (map, o = {}) => new THREE.MeshBasicMaterial({ map, fog: false, ...o });

function wallTex() {
  return canvasTex(2048, 640, (g, w, h) => {
    // candy plum to warm berry
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#5a2a86'); bg.addColorStop(0.55, '#8a3aa0'); bg.addColorStop(1, '#b8488f');
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    // soft spotlight wash behind the turntable
    const sp = g.createRadialGradient(w * 0.5, h * 0.62, 10, w * 0.5, h * 0.62, w * 0.36);
    sp.addColorStop(0, 'rgba(255,214,150,0.55)'); sp.addColorStop(1, 'rgba(255,214,150,0)');
    g.fillStyle = sp; g.fillRect(0, 0, w, h);
    // pegboard panels (left and right of centre)
    const peg = (x0, y0, pw, ph) => {
      g.fillStyle = '#e8a35a'; g.strokeStyle = '#3a1a4a'; g.lineWidth = 8;
      g.beginPath(); g.roundRect(x0, y0, pw, ph, 18); g.fill(); g.stroke();
      g.fillStyle = 'rgba(90,40,20,0.55)';
      for (let y = y0 + 22; y < y0 + ph - 10; y += 26) for (let x = x0 + 22; x < x0 + pw - 10; x += 26) { g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); }
    };
    peg(120, 300, 600, 240); peg(1328, 300, 600, 240);
    // tools hung on the pegboards: chunky outlined silhouettes in candy colours
    const outl = (f, fill) => { g.save(); f(); g.fillStyle = fill; g.fill(); g.lineWidth = 7; g.strokeStyle = '#2a1238'; g.stroke(); g.restore(); };
    const wrench = (x, y, s, a, c) => outl(() => {
      g.translate(x, y); g.rotate(a); g.scale(s, s); g.beginPath();
      g.roundRect(-9, -70, 18, 140, 9); g.moveTo(-22, -70); g.arc(0, -78, 26, Math.PI * 0.75, Math.PI * 2.25); g.closePath();
    }, c);
    const hammer = (x, y, s, a, c) => outl(() => {
      g.translate(x, y); g.rotate(a); g.scale(s, s); g.beginPath();
      g.roundRect(-8, -40, 16, 120, 8); g.roundRect(-40, -66, 80, 32, 10);
    }, c);
    const ring = (x, y, r, c) => outl(() => { g.beginPath(); g.arc(x, y, r, 0, 7); g.arc(x, y, r * 0.55, 0, 7, true); }, c);
    wrench(250, 430, 0.8, -0.3, '#4fd1ff'); hammer(380, 425, 0.8, 0.2, '#ff5a6e'); wrench(500, 435, 0.7, 0.25, '#ffd84a'); ring(620, 400, 42, '#7cf08a');
    ring(1440, 400, 40, '#ffd84a'); wrench(1560, 435, 0.8, -0.2, '#ff8a3a'); hammer(1690, 425, 0.8, -0.15, '#4fd1ff'); wrench(1810, 430, 0.75, 0.3, '#ff5a6e');
    // chequered race banner across the top
    const cs = 34;
    for (let x = 0; x < w; x += cs) for (let r = 0; r < 2; r++) { g.fillStyle = ((x / cs + r) & 1) ? '#fff6e6' : '#2a1238'; g.fillRect(x, 170 + r * cs, cs, cs); }
    // pennant bunting under it
    const cols = ['#ff5a6e', '#ffd84a', '#4fd1ff', '#7cf08a', '#ff8a3a'];
    for (let i = 0, x = 0; x < w; x += 64, i++) {
      g.beginPath(); g.moveTo(x, 238); g.lineTo(x + 56, 238); g.lineTo(x + 28, 280); g.closePath();
      g.fillStyle = cols[i % cols.length]; g.fill(); g.lineWidth = 4; g.strokeStyle = '#2a1238'; g.stroke();
    }
    // wainscot: teal with a cream stripe
    g.fillStyle = '#1f8f9a'; g.fillRect(0, h - 90, w, 90);
    g.fillStyle = '#fff6e6'; g.fillRect(0, h - 98, w, 12);
    g.fillStyle = '#2a1238'; g.fillRect(0, h - 102, w, 5);
  });
}

function floorTex() {
  return canvasTex(1024, 1024, (g, w, h) => {
    const n = 12, s = w / n;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      g.fillStyle = (x + y) & 1 ? '#f4e3c6' : '#3fb6c4';
      g.fillRect(x * s, y * s, s, s);
    }
    g.strokeStyle = 'rgba(40,20,60,0.25)'; g.lineWidth = 3;
    for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke(); }
    // warm pool of light round the turntable, darker to the edges
    const v = g.createRadialGradient(w / 2, h * 0.42, w * 0.05, w / 2, h * 0.42, w * 0.62);
    v.addColorStop(0, 'rgba(255,220,160,0.35)'); v.addColorStop(0.5, 'rgba(255,220,160,0)'); v.addColorStop(1, 'rgba(40,16,60,0.55)');
    g.fillStyle = v; g.fillRect(0, 0, w, h);
  });
}

function tableTopTex() {
  return canvasTex(512, 512, (g, w) => {
    const c = w / 2;
    const rings = ['#2a1238', '#ffd84a', '#ff5a6e', '#fff6e6', '#ff5a6e'];
    const rs = [1, 0.96, 0.86, 0.82, 0.3];
    rings.forEach((col, i) => { g.fillStyle = col; g.beginPath(); g.arc(c, c, c * rs[i], 0, 7); g.fill(); });
    // spokes so the spin reads
    g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 10;
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(c + Math.cos(a) * c * 0.34, c + Math.sin(a) * c * 0.34); g.lineTo(c + Math.cos(a) * c * 0.8, c + Math.sin(a) * c * 0.8); g.stroke(); }
  });
}

function sideTex() {
  return canvasTex(512, 32, (g, w, h) => {
    g.fillStyle = '#ffd84a'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#2a1238';
    for (let x = -h; x < w; x += 32) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + 16, h); g.lineTo(x + 16 + h, 0); g.lineTo(x + h, 0); g.closePath(); g.fill(); }
  }, { repeat: [3, 1] });
}

function glowTex() {
  return canvasTex(256, 256, (g, s) => {
    const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    gr.addColorStop(0, 'rgba(255,236,190,0.9)'); gr.addColorStop(0.6, 'rgba(255,200,140,0.35)'); gr.addColorStop(1, 'rgba(255,200,140,0)');
    g.fillStyle = gr; g.fillRect(0, 0, s, s);
  });
}

export class Garage {
  constructor(scene) {
    const G = this.group = new THREE.Group();
    G.visible = false;
    G.userData.noShadow = true;
    // floor
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(46, 34), basic(floorTex(), { polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, -0.03, -2); floor.renderOrder = 1;
    // back wall (the select camera looks down -z from ~12 out)
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(46, 14.4), basic(wallTex()));
    wall.position.set(0, 7.0, -10);
    // side walls, angled in, so wide screens never see the course past the set
    const sideM = basic(canvasTex(64, 64, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#4a2276'); gr.addColorStop(1, '#8a3aa0'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#1f8f9a'; g.fillRect(0, h * 0.86, w, h * 0.14); }));
    for (const sx of [-1, 1]) {
      const s = new THREE.Mesh(new THREE.PlaneGeometry(26, 14.4), sideM);
      s.position.set(sx * 22.5, 7.0, 2); s.rotation.y = -sx * Math.PI / 2;
      G.add(s);
    }
    // turntable: striped side, ringed top, spins slowly
    this.table = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.75, 0.26, 48, 1, false),
      [basic(sideTex()), basic(tableTopTex()), basic(null, { color: '#2a1238' })]);
    this.table.position.y = -0.1;
    const pool = new THREE.Mesh(new THREE.CircleGeometry(5.4, 40), basic(glowTex(), { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.55 }));
    pool.rotation.x = -Math.PI / 2; pool.position.y = -0.01; pool.renderOrder = 2;
    G.add(floor, wall, pool, this.table);
    // tyre stacks and a toolbox for depth (lit, so they sit in the scene)
    const tyreG = new THREE.TorusGeometry(0.8, 0.36, 12, 28);
    const tyreM = new THREE.MeshStandardMaterial({ color: '#4a4068', roughness: 0.7 });
    const hubG = new THREE.CylinderGeometry(0.52, 0.52, 0.42, 20);
    const hubs = ['#ff5a6e', '#ffd84a', '#4fd1ff', '#7cf08a'].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.45 }));
    const stack = (x, z, n, k) => {
      for (let i = 0; i < n; i++) {
        const t = new THREE.Mesh(tyreG, tyreM); t.rotation.x = Math.PI / 2; t.position.set(x + (i & 1) * 0.12, 0.36 + i * 0.72, z); G.add(t);
        const h = new THREE.Mesh(hubG, hubs[(k + i) % hubs.length]); h.position.copy(t.position); G.add(h);
      }
    };
    stack(-10.5, -8.6, 4, 0); stack(-8.4, -9.2, 2, 2); stack(10.8, -8.8, 3, 1);
    const box = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.6, 1.4), new THREE.MeshStandardMaterial({ color: '#ff5a6e', roughness: 0.5 }));
    box.position.set(7.4, 0.6, -9.0); G.add(box);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.25, 1.5), new THREE.MeshStandardMaterial({ color: '#ffd84a', roughness: 0.45 }));
    lid.position.set(7.4, 1.5, -9.0); G.add(lid);
    scene.add(G);
  }
  /* sit the set on the world's turntable spot */
  place([x, y, z]) { this.group.position.set(x, y, z); }
  /* the table turns with the racer on it */
  update(yaw) { this.table.rotation.y = yaw; }
  dispose() { this.group.removeFromParent(); }
}
