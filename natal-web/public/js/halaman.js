// Halaman dapur, pintu keluar, dan luar rumah + tombol panah
(() => {
  const $ = (id) => document.getElementById(id);
  const ctx = $('lain').getContext('2d');
  const r = kuas(ctx);
  const JUDUL = { dapur: 'Dapur', ruang: 'Selamat Natal!', pintu: 'Pintu keluar', luar: 'Di luar rumah', taman: 'Taman bersalju', duduk: 'Kenangan Natal' };
  const TETANGGA = { dapur: { 1: 'ruang' }, ruang: { '-1': 'dapur', 1: 'pintu' }, pintu: { '-1': 'ruang' }, luar: { 1: 'taman' }, taman: { '-1': 'luar' }, duduk: {} };
  let halaman = 'ruang', W = 256, H = 192, ox = 0, oy = 0;

  function dalamRumah(dinding, garis) {
    const rnd = acak(25);
    r(-ox, -oy, W, 136 + oy, dinding);
    for (let x = 6 - Math.ceil(ox / 20) * 20; x < W - ox; x += 20) {
      r(x, -oy, 6, 136 + oy, garis);
      for (let y = 8 - Math.ceil(oy / 16) * 16; y < 100; y += 16) r(x + 2, y, 2, 2, 'rgba(255,255,255,.18)');
    }
    r(-ox, 136, W, H - oy - 136, '#8a5a36');
    for (let y = 136, n = 0; y < H - oy; y += 9, n++) {
      r(-ox, y, W, 1, '#5c3820');
      for (let x = (n * 37) % 60 - Math.ceil(ox / 60) * 60; x < W - ox; x += 60) r(x, y, 1, 9, '#5c3820');
    }
    bintik(r, rnd, -ox, 137, W, H - oy - 137, '#a3704a', Math.round(W * (H - oy - 137) / 28));
  }

  function karpet(cx, cy, lebar) {
    for (let y = -12; y <= 12; y++) {
      const w = Math.sqrt(1 - (y / 13) ** 2) * lebar;
      r(cx - w, cy + y, w * 2, 1, '#e8d5b0');
      r(cx - w + 3, cy + y, w * 2 - 6, 1, Math.abs(y) > 9 ? '#8e2439' : '#b0304a');
    }
  }

  function jendela(x, y, t) {
    balok(r, x, y, 40, 42, '#e8d5b0', '#fff6dc', '#bfa77c');
    r(x + 4, y + 4, 32, 34, '#14213d');
    for (let i = 0; i < 14; i++) r(x + 4 + (i * 13) % 31, y + 4 + ((i * 7 + t * 8) % 33), 1, 1, '#fff');
    r(x + 19, y + 4, 2, 34, '#e8d5b0'); r(x + 4, y + 20, 32, 2, '#e8d5b0');
    [x - 7, x + 39].forEach((tx) => { balok(r, tx, y - 2, 8, 52, '#b0304a', '#d5566d', '#7d1b33'); r(tx, y + 30, 8, 3, '#ffc933'); });
    r(x - 11, y - 5, 62, 3, '#c9a05a');
  }

  // Rangkaian daun dan lampu di bagian atas dinding
  function hiasan(y, t) {
    for (let x = -ox, i = 0; x < W - ox; x += 4, i++) {
      const turun = Math.abs(Math.sin(x / 20)) * 8;
      r(x, y + turun, 5, 4, i % 2 ? '#1f7a4d' : '#279159');
      if (i % 4 === 0) r(x, y + turun + 4, 3, 4, (Math.floor(t * 2) + i / 4) % 3 ? ['#ff4d63', '#ffd23f', '#4fc3ff'][(i / 4) % 3] : '#fff');
    }
  }

  // Serat kayu dan kilap untuk benda
  function serat(x, y, w, h, benih) {
    const rnd = acak(benih);
    for (let i = 0; i < w * h / 24; i++) r(x + rnd() * (w - 5), y + rnd() * h, 2 + rnd() * 4, 1, i % 2 ? 'rgba(0,0,0,.2)' : 'rgba(255,255,255,.13)');
  }
  const detail = {
    dapur(t) {
      [8, 56, 104].forEach((x, i) => {
        serat(x + 3, 29, 36, 30, i + 3); serat(x + 3, 121, 36, 34, i + 9);
        [[29, 30], [121, 34]].forEach(([y, h]) => { r(x + 6, y + 2, 30, 1, '#3b2014'); r(x + 6, y + h - 4, 30, 1, '#d9a070'); r(x + 6, y + 2, 1, h - 6, '#3b2014'); });
      });
      for (let x = 4; x < 150; x += 7) r(x, 114 + (x % 3), 3, 1, '#bfa77c');
      // Piring, cangkir panas, dan permen tongkat
      balok(r, 12, 104, 10, 8, '#e0324a', '#ff6b7a', '#a31b3a'); r(22, 106, 3, 4, '#e0324a');
      r(16, 99 - (t * 5) % 6, 1, 3, '#fff');
      r(40, 109, 16, 3, '#fff'); r(43, 106, 10, 3, '#b9773f'); r(45, 107, 2, 1, '#e0324a'); r(50, 107, 2, 1, '#1f7a4d');
      for (let i = 0; i < 14; i++) r(148, 98 + i, 2, 1, i % 4 < 2 ? '#fff' : '#e0324a');
      r(122, 103, 2, 2, '#fff'); r(132, 103, 2, 2, '#fff'); r(126, 107, 4, 1, '#fff');
      for (let i = 0; i < 9; i++) r(201 + i * 4, 140, 2, 12, '#a9bac6');
      r(222, 68, 6, 2, '#fff'); r(206, 118, 12, 14, '#fff1a8'); r(208, 122, 8, 1, '#6b6b73'); r(208, 126, 6, 1, '#6b6b73');
    },
    pintu(t) {
      serat(101, 43, 54, 90, 4); serat(193, 123, 46, 4, 8); serat(103, 146, 50, 6, 12);
      r(98, 36, 60, 2, '#fff6dc');
      [46, 126].forEach((y) => { r(99, y, 4, 8, '#ffc933'); });
      r(146, 96, 2, 6, '#8a5510');
      for (let a = 0; a < 6.28; a += 0.9) r(127 + Math.cos(a) * 12, 64 + Math.sin(a) * 12, 3, 3, '#ff4d63');
      // Sepatu bot dan bingkai foto
      [[58, '#5a3320'], [74, '#2e8b7a']].forEach(([x, w]) => { balok(r, x, 142, 8, 14, w, '#c9a05a', 'rgba(0,0,0,.3)'); r(x + 8, 150, 5, 6, w); r(x, 140, 8, 3, '#fff'); });
      balok(r, 58, 52, 26, 22, '#c9a05a', '#fff1a8', '#8a5510'); r(61, 55, 20, 16, '#14213d'); r(61, 66, 20, 5, '#e6f0ff'); r(69, 58, 4, 8, '#279159'); r(70, 56, 2, 2, '#ffc933');
    },
    luar(t) {
      for (let y = 80; y < 150; y += 8) {
        r(63, y, 130, 1, '#8a5428');
        for (let x = 66 + (y % 16); x < 190; x += 18) r(x, y, 1, 8, '#8a5428');
      }
      // Jendela, pintu, dan karangan digambar ulang di atas tekstur papan
      [70, 158].forEach((x) => { balok(r, x, 96, 28, 26, '#ffd966', '#fff1a8', '#e8a930'); r(x + 13, 96, 2, 26, '#5a3320'); r(x, 108, 28, 2, '#5a3320'); r(x - 2, 122, 32, 3, '#fff'); });
      balok(r, 110, 96, 36, 56, '#8e2439', '#b0304a', '#64162a'); serat(113, 99, 28, 50, 6); r(138, 124, 4, 4, '#ffc933');
      for (let a = 0; a < 6.28; a += 0.4) r(126 + Math.cos(a) * 8, 110 + Math.sin(a) * 8, 4, 4, '#279159');
      r(125, 118, 6, 3, '#ff4d63');
      for (let y = 44; y < 74; y += 6) for (let x = 128 - (y - 36) * 2 + 4; x < 128 + (y - 36) * 2 - 4; x += 8) r(x + (y % 12 ? 4 : 0), y, 1, 4, '#7d1230');
      // Cerobong, asap, dan tetesan es
      balok(r, 166, 40, 14, 24, '#a34a38', '#b85a45', '#7d3428'); r(164, 36, 18, 5, '#fff');
      for (let i = 0; i < 4; i++) { const n = (t * 6 + i * 8) % 32; r(170 + n / 3, 32 - n, 4 + n / 6, 4 + n / 8, 'rgba(230,240,255,.45)'); }
      for (let x = 52; x < 204; x += 7) r(x, 76, 2, 3 + (x % 5), '#cfe6ff');
    }
  };

  let maju = false;
  let buka = false; // kulkas terbuka atau tertutup

  // Gelas es coklat, dipakai di kulkas dan di jendela penjelasan
  function gelas(k, x, y) {
    k(x + 9, y - 6, 2, 12, '#e0324a'); k(x + 11, y - 6, 4, 2, '#e0324a');
    k(x - 1, y + 2, 16, 23, '#2a0d18'); k(x, y + 3, 14, 21, '#cfefff');
    k(x + 1, y + 7, 12, 16, '#6b3a22'); k(x + 1, y + 7, 12, 3, '#a8714a');
    k(x + 3, y + 11, 4, 4, '#d6efff'); k(x + 8, y + 15, 4, 4, '#d6efff');
    k(x + 2, y + 4, 4, 4, '#fff6dc'); k(x + 5, y + 2, 5, 5, '#fff'); k(x + 2, y + 9, 1, 12, '#fff');
  }

  function kulkasTerbuka() {
    balok(r, 196, 52, 46, 108, '#eef7ff', '#fff', '#c3d8ea');
    r(200, 56, 36, 100, '#d6efff');
    r(204, 56, 28, 3, '#fff6a8');
    [92, 134].forEach((y) => { r(200, y, 36, 3, '#8fb4cf'); r(200, y + 3, 36, 1, '#fff'); });
    gelas(r, 211, 109);
    balok(r, 170, 54, 22, 104, '#dfe8ee', '#fff', '#a9bac6'); // daun pintu
    [80, 116].forEach((y) => r(174, y, 14, 3, '#8fb4cf'));
    r(172, 74, 3, 20, '#6b6b73');
  }

  const gambar = {
    taman(t) { lukisTaman(r, t, ox, oy, W, H); },
    duduk(t) {
      // Pemandangan lepas: langit, aurora, gunung, desa, danau, dan salju
      const rnd = acak(321);
      const kiri = -ox, kanan = W - ox, bawah = H - oy;
      ['#0b1030', '#111a42', '#1b2a5c', '#2d4178', '#4a5f96'].forEach((w, i) =>
        r(kiri, i ? i * 24 : -oy, W, i ? 26 : 26 + oy, w));
      for (let i = 0; i < 130; i++) r(kiri + rnd() * W, -oy + rnd() * (oy + 70), 1, 1, (Math.floor(t * 2) + i) % 7 ? '#fff' : '#7f8fc0');
      for (let x = kiri; x < kanan; x += 3) {
        const y = 22 + Math.sin(x / 23 + t * 0.4) * 9 + Math.sin(x / 9) * 3;
        r(x, y, 3, 14, 'rgba(90,255,180,.16)');
        r(x, y + 6, 3, 16, 'rgba(120,160,255,.10)');
      }
      for (let y = -11; y <= 11; y++) { const w = Math.sqrt(121 - y * y); r(204 - w, 30 + y, w * 2, 1, '#fff6c2'); }
      // Dua lapis gunung berpuncak salju
      [[[30, 58], [128, 46], [226, 62], [-60, 70], [316, 66]], '#56699e'].slice(0, 1)[0].forEach(([px, py], i) => {
        for (let y = py; y < 122; y++) {
          const w = (y - py) * 1.25;
          r(px - w, y, w, 1, '#6d80b3'); r(px, y, w, 1, '#48598c');
          if (y < py + 16) r(px - w, y, w * 2 - (y % 3) * 2, 1, y % 4 ? '#e6f0ff' : '#c3d2f0');
        }
      });
      r(kiri, 112, W, 12, '#c3d2f0');
      // Cemara dan rumah desa di tepi danau
      for (let x = kiri + 4; x < kanan; x += 9) {
        const tinggi = 10 + rnd() * 14;
        for (let i = 0; i < tinggi; i++) { const w = 1 + (i % 6) / 2 + i / 6; r(x - w, 122 - tinggi + i, w * 2, 1, i % 6 ? '#14463a' : '#cfe0f5'); }
      }
      [52, 82, 164, 196].forEach((x, i) => {
        r(x, 110, 16, 12, '#7a4a2e');
        for (let k = 0; k < 7; k++) r(x + 7 - k * 1.5, 103 + k, 2 + k * 3, 1, k < 3 ? '#fff' : '#a31b3a');
        r(x + 3, 114, 4, 4, '#ffd966'); r(x + 10, 114, 3, 8, (Math.floor(t) + i) % 4 ? '#ffd966' : '#e8a930');
      });
      // Danau dengan pantulan bulan dan lampu desa
      r(kiri, 122, W, 50, '#27407a');
      for (let y = 125; y < 172; y += 3) {
        r(204 - 9 + Math.sin(t * 2 + y) * 3, y, 18 - (y - 125) / 5, 1, '#fff1a8');
        [57, 87, 169, 201].forEach((x) => r(x + Math.sin(t * 3 + y) * 2, y, 5, 1, 'rgba(255,217,102,.55)'));
        r(kiri + rnd() * W, y, 12, 1, '#4f6cae');
      }
      // Tepian salju di depan
      for (let x = kiri; x < kanan; x += 2) { const y = 168 + Math.sin(x / 27) * 5; r(x, y, 2, bawah - y, '#dbe7fb'); }
      bintik(r, rnd, kiri, 176, W, bawah - 176, '#fff', 300);
      bintik(r, rnd, kiri, 176, W, bawah - 176, '#b7c9ea', 200);
      for (let i = 0; i < 90; i++) r(kiri + rnd() * W, -oy + ((rnd() * H + t * (6 + rnd() * 12)) % H), 2, 2, '#fff');
    },
    dapur(t) {
      dalamRumah('#c9d8c5', '#bdcfb8');
      hiasan(-4, t);
      jendela(164, 20, t);
      for (let x = -ox; x < W - ox; x += 12) r(x, 70, 1, 48, '#a9bda6');
      for (let y = 70; y < 118; y += 12) r(-ox, y, W, 1, '#a9bda6');
      [8, 56, 104].forEach((x) => { balok(r, x, 26, 44, 36, '#8a5a36', '#a8714a', '#5c3820'); r(x + 34, 44, 4, 8, '#ffc933'); });
      // Meja dapur dan kompor
      [8, 56, 104].forEach((x) => { balok(r, x, 118, 44, 40, '#6e4632', '#86583e', '#4c2f22'); r(x + 18, 126, 10, 3, '#ffc933'); });
      r(4, 112, 148, 7, '#e8d5b0');
      balok(r, 62, 98, 32, 14, '#b0304a', '#d5566d', '#7d1b33');
      r(60, 95, 36, 4, '#9a9aa4');
      for (let i = 0; i < 3; i++) r(68 + i * 9 + Math.sin(t * 2 + i) * 2, 88 - ((t * 8 + i * 6) % 20), 3, 3, 'rgba(255,255,255,.7)');
      // Kue jahe
      balok(r, 116, 100, 24, 12, '#b9773f', '#d99a62', '#8a5428');
      r(116, 99, 24, 4, '#fff');
      karpet(100, 172, 70);
      // Rak bumbu dan peralatan gantung
      r(8, 78, 140, 3, '#5c3820');
      ['#e0324a', '#ffc933', '#3a8fd9', '#1f7a4d'].forEach((w, i) => { balok(r, 14 + i * 14, 68, 8, 10, w, '#fff6dc', 'rgba(0,0,0,.25)'); });
      [112, 124, 136].forEach((x) => { r(x, 81, 2, 8, '#6b6b73'); r(x - 2, 89, 6, 6, '#9a9aa4'); });
      // Kulkas
      balok(r, 196, 52, 46, 108, '#dfe8ee', '#fff', '#a9bac6');
      r(196, 92, 46, 2, '#2a0d18');
      r(202, 74, 3, 14, '#6b6b73'); r(202, 98, 3, 22, '#6b6b73');
      r(220, 64, 10, 10, '#e0324a');
    },
    pintu(t) {
      dalamRumah('#2f4858', '#365466');
      hiasan(-4, t);
      jendela(196, 40, t);
      karpet(128, 168, 66);
      // Meja kecil berisi kado dan pohon mini
      balok(r, 190, 122, 52, 6, '#7a4a2e', '#9a6440', '#4c2f22');
      [194, 234].forEach((x) => r(x, 128, 4, 24, '#4c2f22'));
      balok(r, 196, 108, 16, 14, '#e0324a', '#ff6b7a', '#a31b3a'); r(202, 108, 4, 14, '#ffc933');
      for (let i = 0; i < 24; i++) r(228 - i / 3, 94 + i, 2 + (i / 3) * 2, 1, i % 7 > 4 ? '#145c38' : '#279159');
      r(226, 118, 6, 4, '#5a3320'); r(227, 90, 4, 4, '#ffc933');
      balok(r, 98, 40, 60, 96, '#8e2439', '#b0304a', '#64162a');
      [[106, 50], [132, 50], [106, 94], [132, 94]].forEach(([x, y]) => balok(r, x, y, 18, 32, '#7d1b33', '#a82c48', '#551022'));
      r(148, 90, 5, 5, '#ffc933');
      // Karangan daun
      for (let a = 0; a < 6.28; a += 0.2) r(125 + Math.cos(a) * 12, 62 + Math.sin(a) * 12, 7, 7, a % 0.4 < 0.2 ? '#1f7a4d' : '#3bab6a');
      r(123, 72, 11, 6, '#e0324a');
      balok(r, 100, 144, 56, 10, '#a3704a', '#c08c62', '#6e4429');
      // Gantungan mantel
      r(40, 56, 4, 92, '#5a3320'); r(28, 148, 28, 4, '#5a3320');
      balok(r, 26, 66, 20, 42, '#3a8fd9', '#63acea', '#2567a3');
      r(44, 54, 14, 10, '#e0324a'); r(48, 50, 6, 5, '#fff');
    },
    luar(t) {
      const rnd = acak(11);
      r(-ox, -oy, W, H, '#14213d');
      bintik(r, rnd, -ox, -oy, W, 100 + oy, '#fff', 90);
      r(-ox, 148, W, H - oy - 148, '#e6f0ff');
      // Rumah
      for (let i = 0; i < 40; i++) r(128 - i * 2, 36 + i, i * 4, 1, i % 6 ? '#a31b3a' : '#7d1230');
      for (let i = 0; i < 40; i += 1) r(128 - i * 2 - 2, 35 + i, 5, 3, '#fff');
      for (let i = 0; i < 40; i += 1) r(128 + i * 2 - 2, 35 + i, 5, 3, '#fff');
      balok(r, 60, 76, 136, 76, '#b9773f', '#d99a62', '#8a5428');
      balok(r, 110, 96, 36, 56, '#8e2439', '#b0304a', '#64162a');
      r(138, 124, 4, 4, '#ffc933');
      [70, 158].forEach((x) => { balok(r, x, 96, 28, 26, '#ffd966', '#fff1a8', '#e8a930'); r(x + 13, 96, 2, 26, '#5a3320'); r(x, 108, 28, 2, '#5a3320'); });
      for (let x = 62, i = 0; x < 196; x += 10, i++) r(x, 80 + (i % 2) * 2, 4, 4, (Math.floor(t * 2) + i) % 3 ? ['#ff4d63', '#ffd23f', '#4fc3ff'][i % 3] : '#555');
      // Pohon cemara bersalju di halaman
      [6, 232].forEach((px) => {
        r(px + 6, 146, 6, 12, '#5a3320');
        for (let i = 0; i < 56; i++) {
          const w = 3 + (i % 18) / 2 + i / 5;
          r(px + 9 - w, 90 + i, w * 2, 1, i % 18 < 2 ? '#e6f0ff' : i % 18 > 14 ? '#145c38' : '#1f7a4d');
        }
      });
      // Bulan dan jalan setapak
      for (let y = -12; y <= 12; y++) for (let x = -12; x <= 12; x++) if (x * x + y * y < 144 && (x - 5) ** 2 + (y + 4) ** 2 > 100) r(214 + x, 20 + y, 1, 1, '#fff6c2');
      for (let y = 154; y < H - oy; y += 9) r(116 - (y - 154) / 6, y, 24 + (y - 154) / 3, 6, '#b8c4d8');
      // Manusia salju
      [[24, 150, 15], [24, 128, 10]].forEach(([cx, cy, j]) => { for (let y = -j; y <= j; y++) { const w = Math.sqrt(j * j - y * y); r(cx - w, cy + y, w * 2, 1, '#fff'); } });
      r(20, 125, 2, 2, '#222'); r(27, 125, 2, 2, '#222'); r(24, 129, 8, 2, '#f08a2c'); r(17, 114, 14, 6, '#222'); r(14, 119, 20, 2, '#222');
      for (let i = 0; i < 80; i++) r(-ox + rnd() * W, -oy + ((rnd() * H + t * (8 + rnd() * 12)) % H), 2, 2, '#fff');
    }
  };

  // Area pintu yang bisa diketuk di tiap halaman
  const PINTU = { pintu: [98, 40, 60, 96], luar: [110, 96, 36, 56], taman: [106, 96, 44, 28] };
  // (halaman duduk tidak punya pintu)

  const letak = (tombol, [x, y, w, h]) => Object.assign($(tombol).style, {
    left: (x + ox) / W * 100 + '%', top: (y + oy) / H * 100 + '%',
    width: w / W * 100 + '%', height: h / H * 100 + '%'
  });

  function tata() {
    const skala = Math.min(innerWidth / 256, innerHeight / 252);
    W = Math.ceil(innerWidth / skala); H = Math.ceil(innerHeight / skala);
    $('lain').width = W; $('lain').height = H;
    ox = Math.round((W - 256) / 2); oy = Math.round((H - 192) * 0.55);
    const p = halaman === 'dapur' ? (buka ? [170, 54, 22, 104] : [196, 52, 46, 108]) : PINTU[halaman];
    $('minuman').hidden = !(halaman === 'dapur' && buka);
    letak('minuman', [207, 100, 22, 36]);
    $('pintu').hidden = !p;
    if (p) Object.assign($('pintu').style, {
      left: (p[0] + ox) / W * 100 + '%', top: (p[1] + oy) / H * 100 + '%',
      width: p[2] / W * 100 + '%', height: p[3] / H * 100 + '%'
    });
  }

  function lukis() {
    if (halaman === 'ruang' || $('layar-lain').hidden) return;
    const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
    ctx.setTransform(1, 0, 0, 1, ox, oy);
    const t = diam ? 0 : performance.now() / 1000;
    gambar[halaman](t);
    if (detail[halaman]) detail[halaman](t);
    if (halaman === 'dapur' && buka) kulkasTerbuka();
  }

  // Animasi perpindahan: salinan halaman lama keluar, halaman baru masuk
  function animasi(lama, arah) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return lama.remove();
    const baru = $(halaman === 'ruang' ? 'layar-ruang' : 'layar-lain');
    document.body.appendChild(lama);
    baru.animate(
      [{ clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)' }],
      { duration: 800, easing: 'steps(20)' }
    ).onfinish = () => lama.remove();
  }

  function salin() {
    const asal = $(halaman === 'ruang' ? 'ruang' : 'lain');
    const c = document.createElement('canvas');
    c.className = 'salinan';
    c.width = asal.width; c.height = asal.height;
    c.style.transform = asal.style.transform;
    c.style.transformOrigin = asal.style.transformOrigin;
    c.getContext('2d').drawImage(asal, 0, 0);
    return c;
  }

  // Kembali ke halaman kado juga dengan lingkaran membuka
  function tutup() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lama = salin();
    document.body.appendChild(lama);
    $('layar-kado').animate(
      [{ clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)' }],
      { duration: 800, easing: 'steps(20)' }
    ).onfinish = () => lama.remove();
  }

  function pindah(nama, arah) {
    let lama = null;
    if (nama !== halaman && arah !== undefined) {
      lama = salin();
      $('layar-ruang').style.animation = 'none';
    } else {
      $('layar-ruang').style.animation = '';
    }
    halaman = nama;
    maju = false;
    buka = false;
    $('gelembung').hidden = nama !== 'duduk';
    $('berdiri').hidden = nama !== 'duduk';
    $('layar-ruang').hidden = nama !== 'ruang';
    $('layar-lain').hidden = nama === 'ruang';
    $('judul-lain').textContent = JUDUL[nama];
    $('kiri').hidden = !TETANGGA[nama]['-1'];
    $('kanan').hidden = !TETANGGA[nama][1];
    $('pintu').setAttribute('aria-label', nama === 'dapur' ? 'Buka kulkas' : nama === 'taman' ? 'Duduk di bangku' : nama === 'luar' ? 'Masuk ke rumah' : 'Keluar rumah');
    tata();
    lukis();
    if (lama) animasi(lama, arah);
  }

  const geser = (arah) => {
    const tujuan = TETANGGA[halaman][arah];
    if (tujuan && !document.querySelector('.salinan')) pindah(tujuan, arah);
  };
  $('ulang-lain').onclick = () => { $('layar-lain').hidden = true; $('ulang').click(); };
  $('kiri').onclick = () => geser(-1);
  $('kanan').onclick = () => geser(1);
  $('pintu').onclick = () => {
    if (halaman === 'dapur') {
      buka = !buka;
      $('pintu').setAttribute('aria-label', buka ? 'Tutup kulkas' : 'Buka kulkas');
      tata();
      return lukis();
    }
    if (halaman !== 'taman') return pindah(halaman === 'pintu' ? 'luar' : 'pintu', 0);
    dekati();
  };
  $('minuman').onclick = () => bukaJendela({ ...GAMBAR.escoklat, gambar: 'gambar/' + GAMBAR.escoklat.file });
  $('berdiri').onclick = () => pindah('taman', 0);

  // Kamera berjalan mendekati bangku, lalu pindah ke pandangan duduk
  function dekati() {
    if (maju) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return pindah('duduk', 0);
    maju = true;
    $('pintu').hidden = true;
    $('kiri').hidden = true;
    const c = $('lain');
    c.style.transformOrigin = `${(128 + ox) / W * 100}% ${(112 + oy) / H * 100}%`;
    const langkah = [];
    for (let i = 0; i <= 12; i++) {
      const p = i / 12;
      // naik turun seperti langkah kaki, lalu merendah saat duduk
      const y = i === 12 ? -14 : i % 2 ? -10 : 0;
      langkah.push({ transform: `translateY(${y}px) scale(${1 + p * p * 3})` });
    }
    c.animate(langkah, { duration: 2600, easing: 'linear' }).onfinish = () => {
      if (halaman !== 'taman' || $('layar-lain').hidden) return;
      c.style.transform = 'translateY(-14px) scale(4)';
      pindah('duduk', 0);
      c.style.transform = '';
    };
  }

  // Panah muncul setelah kado besar terbuka, hilang saat ditutup lagi
  new MutationObserver(() => {
    if (!$('layar-kado').hidden) {
      if (!$('navigasi').hidden) { $('navigasi').hidden = true; tutup(); }
    }
    else if ($('navigasi').hidden) { $('navigasi').hidden = false; pindah('ruang'); }
  }).observe($('layar-kado'), { attributes: true });

  addEventListener('keydown', (e) => {
    if ($('navigasi').hidden || $('jendela').open) return;
    if (e.key === 'ArrowLeft') geser(-1);
    if (e.key === 'ArrowRight') geser(1);
  });
  addEventListener('resize', () => { tata(); lukis(); });
  setInterval(lukis, 90);
})();
