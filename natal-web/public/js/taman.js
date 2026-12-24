// Taman bersalju, pandangan persegi panjang 256 x 192
function lukisTaman(r, t, ox, oy, W, H) {
  const rnd = acak(99);
  const bulat = (cx, cy, rx, ry, warna) => {
    for (let y = -ry; y <= ry; y++) {
      const w = Math.sqrt(1 - (y / (ry + 0.5)) ** 2) * rx;
      r(cx - w, cy + y, w * 2, 1, warna);
    }
  };
  // Langit bertingkat, bintang, bulan
  ['#0d1533', '#14213d', '#1d2b53', '#2b3d6b'].forEach((w, i) => r(-ox, i ? i * 24 : -oy, W, i ? 24 : 24 + oy, w));
  bintik(r, rnd, -ox, -oy, W, 70 + oy, '#fff', 90);
  bulat(206, 28, 13, 13, '#fff6c2'); bulat(201, 25, 3, 3, '#e8d9a0'); bulat(210, 33, 2, 2, '#e8d9a0');
  // Bukit dan hamparan salju
  for (let x = -ox; x < W - ox; x += 2) {
    const a = 74 + Math.sin(x / 31) * 10;
    r(x, a, 2, 110 - a, '#8fa3c9');
  }
  r(-ox, 100, W, H - oy - 100, '#dbe7fb');
  bintik(r, rnd, -ox, 102, W, H - oy - 102, '#fff', 600);
  bintik(r, rnd, -ox, 102, W, H - oy - 102, '#b7c9ea', 350);
  // Pohon cemara bersalju
  [[18, 40, 1], [48, 62, .7], [232, 46, 1], [190, 68, .6]].forEach(([x, y, s]) => {
    bulat(x, y + 80 * s, 24 * s, 4, '#b7c9ea');
    r(x - 3, y + 68 * s, 7, 12 * s, '#5a3320');
    for (let i = 0; i < 70 * s; i++) {
      const tk = i % Math.round(18 * s), w = 2 + tk * .7 + i * .2;
      r(x - w, y + i, w * 2, 1, tk > 14 * s ? '#0f4a30' : '#1f7a4d');
      if (tk > 14 * s) { r(x - w, y + i + 1, 5, 2, '#fff'); r(x + w - 5, y + i + 1, 5, 2, '#fff'); }
    }
  });
  // Pagar kayu
  r(-ox, 108, W, 3, '#6e4429'); r(-ox, 117, W, 3, '#6e4429');
  for (let x = -ox + 3; x < W - ox; x += 11) {
    r(x, 102, 5, 23, '#8a5a36'); r(x, 102, 1, 23, '#b07c50'); r(x - 1, 100, 7, 3, '#fff');
  }
  // Jalan batu
  for (let y = 128, n = 0; y < H - oy; y += 9, n++)
    for (let k = -1; k <= 1; k++) bulat(128 + k * (10 + n * 2) + (n % 2) * 3, y, 5 + n / 2, 3, '#9aaac8');
  // Gazebo
  bulat(128, 126, 46, 6, '#b7c9ea');
  [92, 110, 144, 162].forEach((x) => balok(r, x, 74, 4, 50, '#e8d5b0', '#fff6dc', '#bfa77c'));
  balok(r, 90, 120, 78, 6, '#a3704a', '#c08c62', '#6e4429');
  for (let i = 0; i < 28; i++) r(128 - i * 1.7, 46 + i, i * 3.4 + 1, 1, i % 6 ? '#a31b3a' : '#7d1230');
  for (let i = 0; i < 28; i += 2) { r(126 - i * 1.7, 45 + i, 5, 3, '#fff'); r(126 + i * 1.7, 45 + i, 5, 3, '#fff'); }
  r(82, 73, 93, 4, '#fff'); bulat(128, 44, 3, 3, '#ffc933');
  for (let x = 86, i = 0; x < 172; x += 7, i++)
    r(x, 79 + Math.abs(Math.sin(i / 1.6)) * 4, 3, 3, (Math.floor(t * 2) + i) % 3 ? ['#ff4d63', '#ffd23f', '#4fc3ff'][i % 3] : '#fff');
  // Bangku
  balok(r, 110, 101, 36, 5, '#8a5a36', '#b07c50', '#5c3820'); balok(r, 108, 111, 40, 5, '#a3704a', '#c08c62', '#6e4429');
  [111, 143].forEach((x) => r(x, 116, 3, 7, '#3b2417'));
  // Lampu taman
  [74, 184].forEach((x) => {
    bulat(x + 1, 90, 13, 13, 'rgba(255,220,110,.22)');
    r(x, 94, 3, 48, '#2a2f45'); balok(r, x - 3, 85, 9, 10, '#ffd966', '#fff1a8', '#e8a930');
    r(x - 5, 81, 13, 3, '#2a2f45'); r(x - 4, 79, 11, 2, '#fff'); bulat(x + 1, 142, 8, 2, '#fff');
  });
  // Kolam beku
  bulat(48, 164, 38, 15, '#fff'); bulat(48, 164, 34, 12, '#7fb8e6');
  [[30, 160, 14], [52, 168, 18], [40, 171, 8]].forEach(([x, y, w]) => r(x, y, w, 1, '#d6efff'));
  // Manusia salju
  bulat(212, 172, 22, 4, '#b7c9ea'); bulat(212, 158, 15, 14, '#fff'); bulat(212, 138, 10, 9, '#fff');
  r(207, 134, 2, 2, '#222'); r(215, 134, 2, 2, '#222'); r(212, 138, 9, 2, '#f08a2c');
  r(203, 145, 19, 4, '#e0324a'); r(216, 148, 4, 11, '#e0324a');
  r(204, 127, 17, 3, '#222'); r(207, 118, 11, 9, '#222'); r(207, 124, 11, 2, '#e0324a');
  [154, 160, 166].forEach((y) => r(211, y, 3, 3, '#222'));
  // Kado dan semak
  balok(r, 160, 150, 14, 12, '#e0324a', '#ff6b7a', '#a31b3a'); r(165, 150, 4, 12, '#ffc933');
  [[8, 138], [248, 132], [100, 132], [156, 132]].forEach(([x, y]) => { bulat(x, y, 11, 6, '#1f7a4d'); bulat(x, y - 4, 8, 3, '#fff'); r(x - 4, y + 1, 2, 2, '#ff4d63'); r(x + 5, y, 2, 2, '#ff4d63'); });
  // Salju turun
  for (let i = 0; i < 110; i++) {
    const s = i % 5 ? 1 : 2;
    r(-ox + (rnd() * W + Math.sin(t + i) * 3), -oy + ((rnd() * H + t * (7 + rnd() * 14)) % H), s, s, '#fff');
  }
}
