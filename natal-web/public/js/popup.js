// Jendela penjelasan (JavaScript biasa)
const bukaJendela = (() => {
  const elemen = document.getElementById('jendela');
  let jam;

  // Membuat satu elemen HTML beserta class dan teksnya
  const buat = (tag, kelas, teks) => {
    const el = document.createElement(tag);
    if (kelas) el.className = kelas;
    if (teks) el.textContent = teks;
    return el;
  };

  return (isi) => {
    clearInterval(jam);
    const kartu = buat('div', isi.surat ? 'kartu surat' : isi.spesial ? 'kartu spesial' : 'kartu');

    if (isi.spesial) {
      for (let n = 1; n <= 24; n++) {
        const k = buat('i', 'konfeti');
        k.style.left = (n * 41 % 100) + '%';
        k.style.animationDelay = (n % 8) * 0.2 + 's';
        kartu.append(k);
      }
      kartu.append(buat('p', 'lencana', isi.lencana));
    }

    const judul = buat('h3', '', isi.judul);
    judul.id = 'judul';
    const foto = buat('img');
    foto.alt = isi.judul;
    foto.onerror = () => foto.replaceWith(buat('p', '', 'Gambar tidak ditemukan. Periksa nama file di gambar/penjelasan.js.'));
    if (isi.gambar) foto.src = isi.gambar;
    const pesan = buat('p', 'pesan');
    pesan.setAttribute('aria-label', isi.pesan);
    kartu.append(judul);
    if (isi.gambar) kartu.append(foto);
    kartu.append(pesan);

    if (isi.spesial) {
      const meter = buat('div', 'meter');
      const bar = buat('b');
      bar.append(buat('i'));
      meter.append(buat('span', '', 'Badmood hilang'), bar, buat('span', '', '100%'));
      kartu.append(meter);
    }

    const tombol = buat('button', '', isi.tombol || 'Tutup');
    tombol.onclick = () => elemen.close();
    kartu.append(tombol);
    elemen.replaceChildren(kartu);

    // Teks muncul seperti diketik
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) pesan.textContent = isi.pesan;
    else jam = setInterval(() => {
      pesan.textContent = isi.pesan.slice(0, pesan.textContent.length + 1);
      if (pesan.textContent.length >= isi.pesan.length) clearInterval(jam);
    }, 25);
    elemen.showModal();
    elemen.scrollTop = 0;
    // Ketuk teks untuk langsung menampilkan seluruh pesan
    pesan.onclick = () => { clearInterval(jam); pesan.textContent = isi.pesan; };
  };
})();
