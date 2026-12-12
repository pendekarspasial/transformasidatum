# Geodesy Transform Lab

Aplikasi pembelajaran Jaring Kontrol Geodesi untuk transformasi koordinat 3D. Seluruh HTML, CSS, dan JavaScript sudah tertanam dalam `index.html`; tanpa instalasi library, API, backend, atau build process. Bahasa antarmuka: Indonesia.

## Menjalankan

Buka `index.html` di Chrome, Edge, Firefox, atau browser modern. Semua komputasi dilakukan di browser; data tidak dikirim ke server. Bila kebijakan perangkat melarang akses `file://`, jalankan `python -m http.server 8000` di folder repo dan akses `http://localhost:8000`.

## Deploy GitHub Pages

1. Buat repository baru, misalnya `geodesy-transform-lab` (public bila menggunakan GitHub Free).
2. Ekstrak ZIP. Unggah **isi** folder, bukan folder pembungkus, sehingga `index.html` berada di root repository. Sertakan `.nojekyll` dan `README.md`.
3. Commit ke branch `main`.
4. Pada repository buka **Settings → Pages → Build and deployment → Deploy from a branch**.
5. Pilih `main` dan `/(root)`, lalu Save. Gunakan URL publik yang ditampilkan GitHub setelah deployment berhasil.

Alternatif CLI (setelah membuat repo GitHub kosong):

```bash
git init
git add .
git commit -m "Initial Geodesy Transform Lab"
git branch -M main
git remote add origin https://github.com/USERNAME/geodesy-transform-lab.git
git push -u origin main
```

## Penggunaan saat matrikulasi

- Pilih contoh **UAS 2022 · asli**, **UAS 2022 · asumsi tanda**, atau **UAS Takehome**, atau masukkan data sendiri.
- Tabel titik sekutu: `Titik,x,y,z,X,Y,Z,w`; `w` adalah bobot relatif opsional, default 1. Tabel titik baru: `Titik,x,y,z`. Gunakan meter dan desimal titik tanpa pemisah ribuan. CSV/TSV dapat diimpor atau ditempel dari Excel. Header bersifat case-sensitive. Kolom tambahan adalah metadata, bukan parameter model.
- Pilih model, konvensi (Bursa–Wolf linear), mode Step-by-step atau Final. Klik Submit. Klik setiap langkah atau gunakan tombol Berikutnya/Sebelumnya. Diagram alir dapat dibuka dan diunduh sebagai SVG; ukuran angka matriks dapat diperbesar untuk presentasi Zoom. Klik Final untuk ringkasan, ekspor CSV, atau cetak tampilan aktif melalui browser.
- Untuk uji iterasi, pilih Similaritas 3D rotasi penuh dan buka Parameter lanjutan. Iterasi maksimum/toleransi mengendalikan sweep eigensolver Jacobi. Model linear tidak memerlukan iterasi.

## Metode dan batasan

- Bursa–Wolf 7 parameter: linearisasi orde pertama, dengan opsi position vector atau coordinate frame. Persamaan normal ditampilkan untuk pembelajaran; solver menggunakan pemusatan, normalisasi panjang, dan QR Householder agar lebih stabil.
- Similaritas 3D 7 parameter: quaternion Horn untuk rotasi penuh dan skala least squares berarah; estimasi eigenvector dengan Jacobi. Euler Rz Ry Rx hanya representasi tambahan, tidak boleh ditafsirkan langsung sebagai parameter rotasi kecil EPSG.
- Translasi 3D (3 parameter) dan translasi + skala (4 parameter).
- Koordinat sumber dianggap tetap; bobot titik digunakan sama pada ketiga komponen. Bukan errors-in-variables atau perataan dengan kovarians penuh.
- Statistik residual merupakan kecocokan terhadap titik sekutu, bukan validasi eksternal. σ₀ tidak tersedia jika derajat kebebasan nol. Bobot relatif memengaruhi σ₀; RMSE yang ditampilkan tidak berbobot.
- Sumber UAS 2022 mengandung tanda Y yang tidak konsisten. Preset asli mempertahankan seluruh tanda tercetak; preset asumsi mengubah Y target TB-52/TB-54 dan y ASS-22 menjadi negatif, tanpa klaim sebagai koreksi resmi.
- Data UAS takehome memiliki rotasi penuh sekitar 135,48°. RMSE komponen Bursa–Wolf linear sekitar 12,811875 m, sedangkan rotasi penuh sekitar 0,039498 m. Perbandingan ini ilustratif, bukan justifikasi otomatis validitas model.
- Batas praktis antarmuka: 2.000 titik sekutu, 10.000 titik baru. Tampilan matriks untuk dataset besar dapat melambat; aplikasi ditujukan untuk tutorial, bukan pipeline produksi.

## Pengujian

`node test.cjs` menjalankan uji regresi numerik untuk kedua metode 7 parameter, konvensi rotasi, data sintetik berbobot, translasi minimum, geometri degenerat dan batas iterasi. Antarmuka juga diuji dalam Chromium: input contoh, navigasi tutorial, hasil final, impor data, kolom tambahan, dan pergantian metode. Deployment GitHub Pages belum dilakukan di akun pengguna.

## Referensi

- EPSG 1033, Position Vector transformation: https://epsg.io/1033-method
- EPSG 1032, Coordinate Frame rotation: https://epsg.io/1032-method
- Horn, B. K. P. (1987). Closed-form solution of absolute orientation using unit quaternions. *JOSA A*, 4(4), 629–642. https://doi.org/10.1364/JOSAA.4.000629
- GitHub Pages: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
