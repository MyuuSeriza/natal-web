// Server untuk mencoba website di komputer: npm start
const http = require('http');
const fs = require('fs');
const path = require('path');

const AKAR = path.join(__dirname, '..', 'public');
const JENIS = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg'
};

http.createServer((req, res) => {
  let nama;
  try { nama = decodeURIComponent(req.url.split('?')[0]); } catch { nama = ''; }
  const file = path.join(AKAR, nama === '/' ? 'index.html' : nama);
  if (!file.startsWith(AKAR + path.sep)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (salah, isi) => {
    if (salah) { res.writeHead(404); return res.end('Tidak ditemukan'); }
    res.writeHead(200, { 'Content-Type': JENIS[path.extname(file).toLowerCase()] || 'application/octet-stream' });
    res.end(isi);
  });
}).listen(3000, () => console.log('Buka http://localhost:3000'));
