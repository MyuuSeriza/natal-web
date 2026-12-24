// Membagi isi gambar/penjelasan.js ke kado dan gelembung
const siap = (d) => ({ ...d, gambar: 'gambar/' + d.file });
const ISI_KADO = [1, 2, 3].map((i) => siap(GAMBAR['kado' + i]));
const ISI_GELEMBUNG = [1, 2, 3, 4, 5].map((i) => siap(GAMBAR['gelembung' + i]));
