// Generates minimalist cool index-card PNG icons for Reframe Ask (zero external dependencies).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([u32(data.length), input, u32(crc32(input))]);
}

function blend(bg, fg, alpha) {
  const a = Math.max(0, Math.min(1, alpha));
  return [
    Math.round(bg[0] * (1 - a) + fg[0] * a),
    Math.round(bg[1] * (1 - a) + fg[1] * a),
    Math.round(bg[2] * (1 - a) + fg[2] * a)
  ];
}

function sdRoundedBox(px, py, bx, by, r) {
  const qx = Math.abs(px) - bx + r;
  const qy = Math.abs(py) - by + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

function sdSegment(px, py, ax, ay, bx, by) {
  const pax = px - ax, pay = py - ay;
  const bax = bx - ax, bay = by - ay;
  const h = Math.max(0, Math.min(1, (pax * bax + pay * bay) / (bax * bax + bay * bay)));
  return Math.hypot(pax - bax * h, pay - bay * h);
}

const bgSlate = [0x25, 0x4b, 0x62];    // calm Prussian slate cover
const cardWhite = [0xfb, 0xfc, 0xfd];  // crisp index card white
const backTint = [0xd4, 0xdc, 0xe4];   // subtle secondary stacked card
const ink = [0x18, 0x20, 0x28];        // deep graphite ink
const terracotta = [0xa6, 0x56, 0x3b]; // restrained terracotta accent (pivot / bookmark)

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const raw = Buffer.alloc((n * 3 + 1) * n);
  const aa = 1.6 / n;
  for (let y = 0; y < n; y++) {
    const rowOffset = y * (n * 3 + 1);
    raw[rowOffset] = 0;
    for (let x = 0; x < n; x++) {
      const u = (x + 0.5) / n - 0.5;
      const v = (y + 0.5) / n - 0.5;
      let col = bgSlate;

      // Subtle rotated back index card for layered depth
      const cos = Math.cos(0.10), sin = Math.sin(0.10);
      const bu = u * cos - v * sin - 0.014;
      const bv = u * sin + v * cos + 0.012;
      const dBack = sdRoundedBox(bu, bv, 0.255, 0.315, 0.036);
      if (dBack < aa) col = blend(col, backTint, 0.42 * (0.5 - dBack / aa + 0.5));

      // Front index card
      const dCard = sdRoundedBox(u, v, 0.255, 0.315, 0.036);
      col = blend(col, cardWhite, 0.5 - dCard / (aa * 1.2));

      // Top index-card stripe in Prussian slate (clipped cleanly inside card bounds)
      const dStripe = sdRoundedBox(u, v + 0.285, 0.255, 0.032, 0.028);
      if (dCard < 0 && dStripe < aa) {
        col = blend(col, [0x3b, 0x67, 0x82], 0.92 * (0.5 - dStripe / aa));
      }

      // Geometric pivot-turn mark centered visually inside the card
      const stroke = 0.0165;
      const sx = -0.008;
      const dStem = sdSegment(u, v, -0.105 + sx, 0.035, 0.045 + sx, 0.035) - stroke;
      const dBend = sdSegment(u, v, 0.045 + sx, 0.035, 0.045 + sx, -0.105) - stroke;
      const dDiag = sdSegment(u, v, 0.045 + sx, -0.105, 0.11 + sx, -0.04) - stroke;
      const dDiag2 = sdSegment(u, v, 0.045 + sx, -0.105, -0.02 + sx, -0.04) - stroke;
      // Clean question pivot dot directly below the turning elbow
      const dDot = Math.hypot(u - (0.045 + sx), v - 0.115) - 0.023;
      const dPivot = Math.min(dStem, dBend, dDiag, dDiag2);
      if (dPivot < aa) col = blend(col, ink, 0.92 * (0.5 - dPivot / aa));
      if (dDot < aa) col = blend(col, terracotta, 0.5 - dDot / aa);

      // Minimal hairline index rule at bottom of card
      const dRule = sdSegment(u, v, -0.12, 0.215, 0.12, 0.215) - 0.009;
      if (dRule < aa) col = blend(col, ink, 0.35 * (0.5 - dRule / aa));

      const px = rowOffset + 1 + x * 3;
      raw[px] = col[0];
      raw[px + 1] = col[1];
      raw[px + 2] = col[2];
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([u32(n), u32(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync(`icons/app-${n}.png`, png);
}
console.log('Generated icons/app-180.png, app-192.png, app-512.png');
