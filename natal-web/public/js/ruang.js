(() => {
  const layar = document.getElementById('ruang').getContext('2d');
  const latar = document.createElement('canvas');
  const r = kuas(latar.getContext('2d'));
  const d = kuas(layar);
  let rnd, ox = 0, oy = 0;
  const lampu = [];

  function susun() {
  // Ukuran kanvas mengikuti layar; sisakan ruang untuk judul dan tombol
  const skala = Math.min(innerWidth / 256, innerHeight / 252);
  const W = Math.ceil(innerWidth / skala), H = Math.ceil(innerHeight / skala);
  latar.width = layar.canvas.width = W;
  latar.height = layar.canvas.height = H;
  ox = Math.round((W - 256) / 2);
  oy = Math.round((H - 192) * 0.55);
  latar.getContext('2d').translate(ox, oy);
  rnd = acak(25);
  lampu.length = 0;
  Object.assign(document.getElementById('surat').style, {
    left: (112 + ox) / W * 100 + '%', top: (167 + oy) / H * 100 + '%',
    width: 32 / W * 100 + '%', height: 22 / H * 100 + '%'
  });
  // Letakkan tombol tepat di atas tiap kado
  [[82, 146, 26, 26], [146, 150, 22, 24], [168, 160, 18, 19]].forEach(([x, y, w, h], i) => {
    Object.assign(document.getElementById('hadiah-' + (i + 1)).style, {
      left: (x + ox) / W * 100 + '%', top: (y + oy) / H * 100 + '%',
      width: w / W * 100 + '%', height: h / H * 100 + '%'
    });
  });
  const kiri = -ox, kanan = W - ox, atas = -oy, bawah = H - oy;

  // Dinding bergaris dan panel bawah
  r(kiri, atas, W, 136 - atas, '#2f4858');
  for (let x = 6 - Math.ceil(ox / 20) * 20; x < kanan; x += 20) {
    r(x, atas, 6, 110 - atas, '#365466');
    for (let y = 8 - Math.ceil(oy / 16) * 16; y < 104; y += 16) r(x + 2, y, 2, 2, '#4a6b7d');
  }
  r(kiri, 108, W, 28, '#5b3a2a');
  for (let x = 4 - Math.ceil(ox / 28) * 28; x < kanan; x += 28) balok(r, x, 114, 22, 16, '#6e4632', '#86583e', '#4c2f22');
  r(kiri, 106, W, 4, '#e8d5b0');

  // Lantai kayu
  r(kiri, 136, W, bawah - 136, '#8a5a36');
  for (let y = 136, n = 0; y < bawah; y += 9, n++) {
    r(kiri, y, W, 1, '#5c3820');
    for (let x = (n * 37) % 60 - Math.ceil(ox / 60) * 60; x < kanan; x += 60) r(x, y, 1, 9, '#5c3820');
  }
  bintik(r, rnd, kiri, 137, W, bawah - 137, '#a3704a', Math.round(W * (bawah - 137) / 28));

  // Jendela dan tirai
  balok(r, 190, 20, 52, 58, '#e8d5b0', '#fff6dc', '#bfa77c');
  r(194, 24, 44, 50, '#14213d');
  bintik(r, rnd, 194, 24, 44, 30, '#8fa8d8', 25);
  for (let y = -7; y <= 7; y++)
    for (let x = -7; x <= 7; x++)
      if (x * x + y * y < 49 && (x - 3) ** 2 + (y + 2) ** 2 > 36) r(228 + x, 36 + y, 1, 1, '#fff6c2');
  r(194, 68, 44, 6, '#e6f0ff');
  [182, 240].forEach((x) => {
    balok(r, x, 18, 10, 76, '#b0304a', '#d5566d', '#7d1b33');
    r(x, 60, 10, 4, '#ffc933');
  });
  r(178, 14, 76, 4, '#c9a05a');

  // Perapian batu bata
  balok(r, 8, 66, 68, 86, '#a34a38', '#b85a45', '#7d3428');
  for (let y = 70, n = 0; y < 150; y += 7, n++) {
    r(8, y, 68, 1, '#6a2a20');
    for (let x = 14 + (n % 2) * 7; x < 74; x += 14) r(x, y, 1, 7, '#6a2a20');
  }
  balok(r, 4, 58, 76, 8, '#e8d5b0', '#fff6dc', '#bfa77c');
  balok(r, 20, 98, 44, 54, '#1a1012', '#3a2428', '#0b0608');
  r(2, 152, 80, 7, '#6b6b73');
  r(2, 152, 80, 2, '#9a9aa4');
  balok(r, 26, 144, 32, 5, '#5a3320', '#7a4a2e', '#3b2014');
  // Kaus kaki, lilin, dan jam
  [10, 62].forEach((x) => {
    r(x, 66, 11, 5, '#fff');
    r(x + 1, 71, 9, 14, '#d7263d');
    r(x + 3, 81, 11, 8, '#d7263d');
    r(x + 3, 75, 5, 2, '#fff');
  });
  [12, 68].forEach((x) => r(x, 46, 4, 12, '#fff1e8'));
  balok(r, 34, 40, 18, 18, '#7a4a2e', '#9a6440', '#4c2f22');
  r(38, 44, 10, 10, '#fff6dc');
  r(42, 45, 1, 5, '#222');
  r(42, 49, 4, 1, '#222');

  // Karpet oval
  for (let y = -16; y <= 16; y++) {
    const w = Math.sqrt(1 - (y / 17) ** 2) * 68;
    r(128 - w, 166 + y, w * 2, 1, '#e8d5b0');
    r(131 - w, 166 + y, w * 2 - 6, 1, Math.abs(y) > 12 ? '#8e2439' : '#b0304a');
  }

  // Pohon Natal: tiga tingkat daun bertekstur
  balok(r, 119, 146, 18, 16, '#5a3320', '#7a4a2e', '#3b2014');
  [[24, 34, 40], [46, 46, 46], [74, 58, 74]].forEach(([atas, lebar, tinggi]) => {
    for (let i = 0; i < tinggi; i++) {
      const w = 4 + (i / tinggi) * (lebar - 4) + (i % 8) / 2;
      for (let x = Math.round(-w); x <= w; x++) {
        const gelap = i > tinggi - 5 || x > w * 0.5;
        const pilihan = gelap ? ['#0f4a30', '#145c38', '#1b6b43'] : ['#1f7a4d', '#279159', '#1b6b43', '#3bab6a'];
        r(128 + x, atas + i, 1, 1, pilihan[Math.floor(rnd() * pilihan.length)]);
      }
    }
    // Rantai manik dan posisi lampu
    for (let x = -lebar + 10; x < lebar - 8; x += 3)
      r(128 + x, atas + tinggi - 12 - (x * x) / (lebar * 5), 2, 2, '#ffd966');
    for (let x = -lebar + 12; x < lebar - 8; x += 16)
      lampu.push([128 + x, atas + tinggi - 7 - Math.floor(rnd() * 12)]);
  });
  // Bintang
  for (let y = -12; y <= 12; y++)
    for (let x = -12; x <= 12; x++)
      if (Math.sqrt(Math.abs(x)) + Math.sqrt(Math.abs(y)) < 3.7) r(128 + x, 20 + y, 1, 1, '#ffc933');
  r(126, 18, 4, 4, '#fff6c2');

  // Kado di bawah pohon
  [[82, 150, 26, 22, '#e0324a', '#ffc933'], [146, 154, 24, 20, '#3a8fd9', '#fff'], [168, 164, 18, 15, '#ffc933', '#b0304a']]
    .forEach(([x, y, w, h, warna, pita]) => {
      balok(r, x, y, w, h, warna, warna, 'rgba(0,0,0,.25)');
      r(x + w / 2 - 2, y, 4, h, pita);
      r(x, y + 6, w, 3, pita);
      r(x + w / 2 - 7, y - 4, 5, 4, pita);
      r(x + w / 2 + 2, y - 4, 5, 4, pita);
    });

  // Kursi berlengan
  balok(r, 198, 102, 46, 48, '#2e8b7a', '#45ab98', '#1f6457');
  for (let y = 110; y < 136; y += 10) for (let x = 208; x < 236; x += 10) r(x, y, 2, 2, '#174a40');
  balok(r, 196, 142, 50, 16, '#3fa894', '#64c9b6', '#247064');
  balok(r, 188, 128, 13, 36, '#2e8b7a', '#56c2ad', '#1f6457');
  balok(r, 241, 128, 13, 36, '#2e8b7a', '#56c2ad', '#1f6457');
  [192, 244].forEach((x) => r(x, 165, 5, 8, '#3b2417'));
  balok(r, 211, 124, 20, 17, '#d7263d', '#f0586a', '#9c1a2c');
  r(219, 128, 4, 9, '#fff1e8');
  r(217, 131, 8, 3, '#fff1e8');

  // Detail tambahan: lukisan, untaian daun perapian, motif karpet, label kado
  balok(r, 84, 34, 24, 20, '#c9a05a', '#fff1a8', '#8a5510');
  r(87, 37, 18, 14, '#8fc4e8'); r(87, 46, 18, 5, '#e6f0ff'); r(94, 40, 4, 8, '#1f7a4d'); r(100, 39, 3, 3, '#ffc933');
  for (let x = 6; x < 78; x += 4) {
    const y = 66 + Math.abs(Math.sin(x / 8)) * 5;
    r(x, y, 5, 4, x % 8 ? '#1f7a4d' : '#3bab6a');
    if (x % 16 === 6) r(x + 1, y + 2, 3, 3, '#ff4d63');
  }
  for (let x = 76; x < 182; x += 10) { r(x, 176, 3, 3, '#e8d5b0'); r(x + 1, 175, 1, 5, '#e8d5b0'); }
  [[100, 158], [160, 162], [180, 170]].forEach(([x, y]) => { r(x, y, 6, 5, '#fff6dc'); r(x + 1, y + 2, 4, 1, '#8e2439'); });
  // Amplop surat di atas karpet
  balok(r, 113, 169, 30, 18, '#fff6dc', '#fff', '#d9c59a');
  for (let i = 0; i < 9; i++) { r(113 + i * 1.7, 169 + i, 2, 1, '#8a5a36'); r(141 - i * 1.7, 169 + i, 2, 1, '#8a5a36'); }
  r(125, 175, 3, 3, '#e0324a'); r(129, 175, 3, 3, '#e0324a'); r(126, 177, 5, 3, '#e0324a'); r(128, 180, 1, 1, '#e0324a');
  }
  susun();
  addEventListener('resize', susun);

  // Bagian yang bergerak: api, lilin, lampu, salju
  rnd = rnd || acak(3);
  const salju = Array.from({ length: 30 }, () => [194 + rnd() * 43, rnd() * 48, 4 + rnd() * 8]);
  const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let terakhir = 0;
  function gambar(ms) {
    requestAnimationFrame(gambar);
    if (ms - terakhir < 110) return;
    terakhir = ms;
    const waktu = diam ? 0 : ms / 1000;
    layar.setTransform(1, 0, 0, 1, 0, 0);
    layar.drawImage(latar, 0, 0);
    layar.translate(ox, oy);
    for (let x = 0; x < 30; x += 2) {
      const tinggi = (30 - Math.abs(x - 14) * 1.6) * (diam ? 0.9 : 0.7 + Math.random() * 0.5);
      d(27 + x, 145 - tinggi, 2, tinggi, '#e8582c');
      d(27 + x, 145 - tinggi * 0.65, 2, tinggi * 0.65, '#ffb52e');
      d(27 + x, 145 - tinggi * 0.3, 2, tinggi * 0.3, '#fff1a8');
    }
    [12, 68].forEach((x) => d(x + 1, 40 + (diam ? 0 : Math.floor(Math.random() * 2)), 2, 5, '#ffb52e'));
    lampu.forEach(([x, y], i) => {
      const nyala = diam || (Math.floor(waktu * 2) + i) % 3;
      const warna = ['#ff4d63', '#ffd23f', '#4fc3ff'][i % 3];
      d(x - 1, y - 1, 6, 6, nyala ? 'rgba(255,240,180,.3)' : 'transparent');
      d(x, y, 4, 4, warna);
      d(x, y, 2, 2, nyala ? '#fff' : 'rgba(0,0,0,.35)');
    });
    salju.forEach(([x, y, v]) => d(x, 24 + ((y + waktu * v) % 49), 1, 1, '#fff'));
    d(215, 24, 2, 50, '#e8d5b0');
    d(194, 48, 44, 2, '#e8d5b0');
  }
  requestAnimationFrame(gambar);
})();
