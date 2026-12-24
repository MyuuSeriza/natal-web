(() => {
  const rnd = acak(7);
  const b = kuas(document.getElementById('badan').getContext('2d'));
  const t = kuas(document.getElementById('tutup').getContext('2d'));
  const emas = (r, x, y, w, h) => {
    r(x, y, w, h, '#ffc933');
    r(x + 2, y, 4, h, '#fff1a8');
    r(x + w - 6, y, 6, h, '#d9921a');
  };

  // Bayangan dan badan kotak
  b(32, 236, 192, 8, 'rgba(0,0,0,.35)');
  balok(b, 44, 128, 168, 108, '#e0324a', '#ff6b7a', '#a31b3a');
  bintik(b, rnd, 48, 132, 156, 98, '#c2243f', 500);
  for (let y = 148; y < 225; y += 24)
    for (let x = 58; x < 200; x += 28) {
      b(x, y - 2, 2, 6, '#ff9aa6');
      b(x - 2, y, 6, 2, '#ff9aa6');
    }
  b(44, 128, 168, 7, '#7d1230');
  emas(b, 114, 128, 28, 108);

  // Tutup
  balok(t, 32, 92, 192, 36, '#e8384f', '#ff7d89', '#a81f3d');
  bintik(t, rnd, 36, 96, 182, 28, '#c92a44', 200);
  emas(t, 114, 92, 28, 36);

  // Pita: dua lingkaran simetris dan simpul
  [-1, 1].forEach((s) => {
    for (let y = 40; y < 92; y++)
      for (let x = 0; x < 70; x++) {
        const d = ((x - 36) / 34) ** 2 + ((y - 66 + (x - 36) * 0.3) / 24) ** 2;
        if (d > 1 || d < 0.22) continue;
        const warna = d > 0.86 || d < 0.3 ? '#8a5510' : y < 58 ? '#fff1a8' : y > 74 ? '#d9921a' : '#ffc933';
        t(128 + s * x - (s < 0 ? 1 : 0), y, 1, 1, warna);
      }
  });
  balok(t, 114, 70, 28, 22, '#ffc933', '#fff1a8', '#d9921a');
})();
