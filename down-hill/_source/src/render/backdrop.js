/* The overhaul's cardboard backdrops: one painted cut-out skyline ring round
   each outdoor venue, so the horizon is a toy-theatre set (hills, palms,
   slides, peaks, pagodas) instead of an empty sky. One open cylinder, one
   unlit alpha-tested material, one draw per view. The texture tiles three
   times round the ring, so every silhouette is periodic in x.            */

import * as THREE from 'three/webgpu';
import { canvasTex } from './geo.js';

const TAU = Math.PI * 2;
const INK = '#2a1238';

/* periodic ridge: sum of integer-frequency sines (seamless over the width) */
const ridge = (terms) => (u) => terms.reduce((a, [f, amp, ph]) => a + Math.sin(u * TAU * f + ph) * amp, 0);

function layer(g, w, h, col, top, { outline = INK, lw = 6, rim = null } = {}) {
  const H = g.canvas.height;   // every layer fills to the bottom (below the ground line too)
  g.beginPath(); g.moveTo(0, H);
  for (let x = 0; x <= w; x += 4) g.lineTo(x, top(x / w));
  g.lineTo(w, H); g.closePath();
  g.fillStyle = col; g.fill();
  // cardboard edge: a dark cut line plus a light top rim
  g.beginPath();
  for (let x = 0; x <= w; x += 4) (x ? g.lineTo : g.moveTo).call(g, x, top(x / w));
  if (rim) { g.lineWidth = lw * 2.2; g.strokeStyle = rim; g.stroke(); }
  g.lineWidth = lw; g.strokeStyle = outline; g.stroke();
}

const cut = (g, f, fill, lw = 6) => { g.beginPath(); f(); g.fillStyle = fill; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(); };

function palm(g, x, base, s, trunk = '#b8743a', leaf = '#2fbf5a') {
  cut(g, () => { g.moveTo(x - 7 * s, base); g.quadraticCurveTo(x + 10 * s, base - 70 * s, x + 4 * s, base - 130 * s); g.lineTo(x + 16 * s, base - 130 * s); g.quadraticCurveTo(x + 22 * s, base - 70 * s, x + 7 * s, base); g.closePath(); }, trunk);
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i - 2.5) * 0.55, cx = x + 10 * s, cy = base - 132 * s;
    cut(g, () => {
      g.moveTo(cx, cy);
      g.quadraticCurveTo(cx + Math.cos(a - 0.4) * 50 * s, cy + Math.sin(a - 0.4) * 50 * s - 14 * s, cx + Math.cos(a) * 78 * s, cy + Math.sin(a) * 60 * s + 30 * s);
      g.quadraticCurveTo(cx + Math.cos(a + 0.3) * 40 * s, cy + Math.sin(a + 0.3) * 40 * s, cx, cy);
    }, leaf, 5);
  }
}

function pine(g, x, base, s, col = '#1f7a5c', snow = null) {
  for (let i = 0; i < 3; i++) {
    const y = base - i * 34 * s, wd = (46 - i * 11) * s;
    cut(g, () => { g.moveTo(x - wd, y); g.lineTo(x, y - 58 * s); g.lineTo(x + wd, y); g.closePath(); }, col, 5);
    if (snow) cut(g, () => { g.moveTo(x - wd * 0.35, y - 58 * s * 0.65); g.lineTo(x, y - 58 * s); g.lineTo(x + wd * 0.35, y - 58 * s * 0.65); g.closePath(); }, snow, 3);
  }
}

const PAINT = {
  /* Centre Court: sunny clay stadium among green hills, floodlights, flags */
  laundry(g, w, h) {
    layer(g, w, h, '#9fd9a8', (u) => h * 0.5 - 60 + ridge([[3, 40, 0], [7, 18, 1], [11, 8, 2]])(u), { rim: '#d8f5d0' });
    // stadium bowls
    for (const cx of [0.17, 0.62]) {
      const x = cx * w;
      cut(g, () => { g.moveTo(x - 360, h); g.lineTo(x - 320, h * 0.42); g.quadraticCurveTo(x, h * 0.3, x + 320, h * 0.42); g.lineTo(x + 360, h); g.closePath(); }, '#e07a4a');
      for (let r = 0; r < 4; r++) { g.fillStyle = r & 1 ? '#f6c79a' : '#c95a34'; g.fillRect(x - 300 + r * 6, h * 0.46 + r * 22, 600 - r * 12, 10); }
      for (const s of [-1, 1]) {
        const tx = x + s * 330;
        cut(g, () => { g.rect(tx - 6, h * 0.12, 12, h * 0.4); }, '#e7ebea', 4);
        cut(g, () => { g.roundRect(tx - 34, h * 0.08, 68, 34, 6); }, '#fff6c8', 5);
      }
      for (let i = -2; i <= 2; i++) cut(g, () => { const fx = x + i * 90; g.moveTo(fx, h * 0.34); g.lineTo(fx, h * 0.22); g.lineTo(fx + 34, h * 0.25); g.lineTo(fx, h * 0.28); }, ['#ff5a6e', '#ffd84a', '#4fd1ff'][(i + 3) % 3], 4);
    }
    layer(g, w, h, '#4fbf6a', (u) => h * 0.74 + ridge([[5, 16, 0.4], [13, 7, 2], [2, 10, 1]])(u), { rim: '#a6ec8a' });
    for (let i = 0; i < 9; i++) pine(g, ((i * 0.111 + 0.04) % 1) * w, h * 0.78, 0.9, '#2f9a58');
  },
  /* Rapids: jungle hills, a volcano, palms and a looping water slide */
  park(g, w, h) {
    layer(g, w, h, '#7fd6b8', (u) => h * 0.36 + ridge([[2, 50, 0.3], [5, 26, 1.7], [9, 10, 0.2]])(u), { rim: '#d2fff0' });
    for (const cx of [0.3, 0.8]) {
      const x = cx * w;
      cut(g, () => { g.moveTo(x - 300, h * 0.7); g.lineTo(x - 60, h * 0.14); g.lineTo(x + 60, h * 0.14); g.lineTo(x + 300, h * 0.7); g.closePath(); }, '#b86a4a');
      cut(g, () => { g.moveTo(x - 60, h * 0.14); g.lineTo(x - 38, h * 0.22); g.lineTo(x - 10, h * 0.17); g.lineTo(x + 20, h * 0.24); g.lineTo(x + 60, h * 0.14); g.closePath(); }, '#ff8a3a', 4);
    }
    // water slide: a tall tower and a looping tube
    const sx = 0.06 * w;
    cut(g, () => g.rect(sx - 20, h * 0.18, 40, h * 0.6), '#ffd84a', 5);
    g.lineCap = 'round';
    g.beginPath(); g.moveTo(sx, h * 0.2); g.bezierCurveTo(sx + 260, h * 0.1, sx + 300, h * 0.55, sx + 120, h * 0.5); g.bezierCurveTo(sx - 40, h * 0.45, sx + 120, h * 0.2, sx + 320, h * 0.62);
    g.lineWidth = 40; g.strokeStyle = INK; g.stroke(); g.lineWidth = 28; g.strokeStyle = '#ff5a6e'; g.stroke(); g.lineWidth = 8; g.strokeStyle = '#ffb3be'; g.stroke();
    layer(g, w, h, '#2fbf5a', (u) => h * 0.68 + ridge([[4, 22, 0.1], [11, 9, 1.3], [17, 5, 0.6]])(u), { rim: '#9cf07a' });
    for (let i = 0; i < 11; i++) palm(g, ((i * 0.0909 + 0.03) % 1) * w, h * 0.72 + (i % 3) * 8, 0.8 + (i % 2) * 0.25);
  },
  /* Rink 88: snowy peaks and frosted pines under a bright sky */
  hockey(g, w, h) {
    layer(g, w, h, '#b9d8ff', (u) => h * 0.22 + Math.abs(ridge([[3, 120, 0], [7, 40, 1.1]])(u)) * 0.8, { rim: '#ffffff' });
    layer(g, w, h, '#7fb0ef', (u) => h * 0.45 + Math.abs(ridge([[4, 80, 0.7], [9, 30, 2.2]])(u)) * 0.7, { rim: '#eaf4ff' });
    layer(g, w, h, '#e8f4ff', (u) => h * 0.72 + ridge([[5, 12, 0], [12, 6, 1]])(u), { rim: '#ffffff' });
    for (let i = 0; i < 16; i++) pine(g, ((i * 0.0625 + 0.02) % 1) * w, h * 0.76 + (i % 3) * 6, 0.75 + (i % 3) * 0.15, '#2f7a8c', '#ffffff');
  },
  /* Dojo: indigo mountains, a big moon, pagoda roofs with warm lantern windows */
  dojo(g, w, h) {
    cut(g, () => g.arc(w * 0.42, h * 0.2, 70, 0, TAU), '#fff1c4', 6);
    layer(g, w, h, '#4a3a8a', (u) => h * 0.3 + Math.abs(ridge([[3, 90, 0.4], [6, 30, 1.9]])(u)) * 0.8, { rim: '#8a7ad8' });
    layer(g, w, h, '#2c2466', (u) => h * 0.6 + ridge([[5, 20, 0.8], [11, 8, 0.1]])(u), { rim: '#5a4aa8' });
    for (const cx of [0.12, 0.55, 0.86]) {
      const x = cx * w, base = h * 0.68;
      for (let t = 0; t < 3; t++) {
        const y = base - t * 70, wd = 150 - t * 34;
        cut(g, () => g.rect(x - wd * 0.6, y - 46, wd * 1.2, 46), '#7a2a3a', 5);
        g.fillStyle = '#ffc04a'; for (let k = -1; k <= 1; k++) g.fillRect(x + k * wd * 0.35 - 10, y - 36, 20, 24);
        cut(g, () => { g.moveTo(x - wd - 20, y - 40); g.quadraticCurveTo(x, y - 76, x + wd + 20, y - 40); g.lineTo(x + wd * 0.7, y - 66); g.quadraticCurveTo(x, y - 90, x - wd * 0.7, y - 66); g.closePath(); }, '#1a1440', 5);
      }
    }
    // lantern string
    for (let i = 0; i < 40; i++) { const x = (i / 40) * w; cut(g, () => g.ellipse(x, h * 0.62 + Math.sin(i * 0.9) * 10, 11, 14, 0, 0, TAU), i % 2 ? '#ff5a3a' : '#ffb03a', 3); }
    layer(g, w, h, '#1a1440', (u) => h * 0.8 + ridge([[7, 8, 0], [15, 4, 1]])(u), { rim: '#3a2e7a' });
    for (let i = 0; i < 12; i++) pine(g, ((i * 0.0833 + 0.05) % 1) * w, h * 0.84, 0.8, '#14303a');
  },
};

/* ring centred on (cx, cz), radius r, ground at y0 */
export function addBackdrop(root, id, { cx = 0, cz = 10, r = 440, y0 = -1, top = 96, below = 40 } = {}) {
  const paint = PAINT[id];
  if (!paint) return null;
  const H = top + below;
  const tex = canvasTex(4096, 640, (g, w, h) => {
    // everything below the ground line is the front layer's colour (covers the gap past the ground plane)
    const gy = h * (top / H);
    paint(g, w, gy + 20);
  }, { repeat: [3, 1] });
  tex.wrapT = THREE.ClampToEdgeWrapping;
  const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, alphaTest: 0.5, transparent: false, fog: false });
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(r, r, H, 96, 1, true), mat);
  ring.position.set(cx, y0 + (top - below) / 2, cz);
  ring.userData.noShadow = true;
  ring.renderOrder = -1;
  root.add(ring);
  return ring;
}
