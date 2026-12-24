// Alat gambar dasar yang dipakai semua file
function kuas(ctx) {
  return (x, y, w, h, warna) => {
    ctx.fillStyle = warna;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };
}
// Angka acak yang hasilnya selalu sama, supaya tekstur tidak berubah-ubah
function acak(benih) {
  return () => (benih = (benih * 16807) % 2147483647) / 2147483647;
}
// Titik-titik tekstur di dalam sebuah area
function bintik(r, rnd, x, y, w, h, warna, jumlah) {
  for (let i = 0; i < jumlah; i++) r(x + Math.floor(rnd() * w), y + Math.floor(rnd() * h), 1, 1, warna);
}
// Kotak dengan garis tepi, sisi terang, dan sisi gelap
function balok(r, x, y, w, h, dasar, terang, gelap) {
  r(x - 1, y - 1, w + 2, h + 2, '#2a0d18');
  r(x, y, w, h, dasar);
  r(x, y, w, 2, terang);
  r(x, y, 3, h, terang);
  r(x + w - 5, y + 2, 5, h - 2, gelap);
  r(x, y + h - 3, w, 3, gelap);
}
