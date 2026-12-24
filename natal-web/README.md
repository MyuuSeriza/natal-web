# Kado Natal Pixel

Website ucapan Natal bergaya pixel art.

## Coba di komputer
    npm start
Buka http://localhost:3000

## Unggah ke GitHub (pertama kali)
Buat repository kosong di https://github.com/new (tanpa README), lalu:

    git init
    git add .
    git commit -m "Website Natal pertama"
    git branch -M main
    git remote add origin https://github.com/NAMA-ANDA/natal-web-final.git
    git push -u origin main

Ganti NAMA-ANDA dengan username GitHub Anda.

## Online di Vercel
1. Masuk ke https://vercel.com dengan akun GitHub.
2. Pilih Add New > Project, lalu Import repository natal-web-final.
3. Biarkan pengaturan bawaan, lalu tekan Deploy.

Atau lewat terminal: `npm run deploy`

## Memperbarui website
    git add .
    git commit -m "Ganti foto"
    git push
Jika repository sudah terhubung, Vercel memperbarui website otomatis.

## Mengganti gambar dan penjelasan
Taruh foto .jpg di public/gambar/, lalu ubah public/gambar/penjelasan.js.
