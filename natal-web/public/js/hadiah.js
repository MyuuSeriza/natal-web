// Kado dan gelembung membuka jendela penjelasan (js/popup.js)
document.getElementById('surat').addEventListener('click', () => bukaJendela({ ...GAMBAR.surat, surat: true }));
ISI_KADO.forEach((isi, i) => {
  document.getElementById('hadiah-' + (i + 1)).addEventListener('click', () => bukaJendela(isi));
});

// Gelembung foto: ketuk, meletus, lalu foto muncul
ISI_GELEMBUNG.forEach((isi, i) => {
  const g = document.createElement('button');
  g.className = 'gelembung';
  g.setAttribute('aria-label', 'Buka ' + isi.judul);
  const [x, y] = [[6, 17], [58, 14], [32, 31], [8, 46], [60, 45]][i % 5];
  g.style.cssText = `left:${x}%;top:${y}%;animation-delay:${-i * 0.7}s`;
  g.style.backgroundImage = `url("${isi.gambar}")`;
  g.onclick = () => {
    if (g.classList.contains('meletus')) return;
    g.classList.add('meletus');
    setTimeout(() => {
      bukaJendela(isi);
      g.classList.remove('meletus');
    }, 450);
  };
  document.getElementById('gelembung').appendChild(g);
});
