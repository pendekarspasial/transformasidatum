# Geodesy Transform Lab v5.1

Laboratorium interaktif transformasi koordinat 3D untuk pembelajaran Jaring Kontrol Geodesi. Berjalan offline dengan HTML, CSS, dan JavaScript tanpa pustaka eksternal.

## Jalankan atau deploy
Buka `index.html` dengan browser. Untuk GitHub Pages, letakkan `index.html`, `.nojekyll`, `README.md`, dan `test.cjs` di root repository. Aktifkan Settings → Pages → Deploy from a branch → main → /(root). Bila memperbarui versi lama, ganti file tersebut pada repository yang sama.

## Perubahan v5.1
- Ekspor XLSX sekarang satu sheet `Ringkasan`: input dan titik baru, A dan L berdampingan (atau H/K untuk rotasi penuh), pemusatan dan persamaan normal, estimasi parameter, hasil, residual/statistik, diagram alir.
- Formula aktif dipertahankan; seluruh tahapan QR/Jacobi, matriks normalisasi, invers dan referensi antara dipindahkan ke baris bantu tersembunyi di bawah ringkasan. Gunakan Unhide Rows untuk meninjaunya. Tidak ada sheet lain.
- Area cetak hanya ringkasan, A4 landscape, lebar satu halaman; tinggi mengikuti banyaknya data, bukan dipaksa satu halaman.
- Uji Node dan ekspor Chromium untuk empat metode lulus; Microsoft Excel desktop belum diuji langsung.

## Perubahan v5.0
- Setiap langkah memiliki panel Laboratorium visual; buka panel untuk melihat 3D, heatmap matriks, atau grafik sesuai tahap. Plot menggunakan Canvas 2D dengan proyeksi ortografis koordinat 3D dan navigasi azimut, elevasi, zoom, serta pan (Shift + tarik).
- Visualisasi spasial: titik sumber/target, vektor selisih, sensitivitas kolom desain A/B, centroid, normalisasi, bobot, tahapan transformasi, residual dan titik hasil. Klik titik untuk koordinat. Faktor pembesaran panah ditampilkan. Koordinat dari sistem berbeda dibandingkan secara numerik, bukan sebagai perpindahan geografis.
- Heatmap matriks: pilih matriks dan skala warna per kolom atau global; klik sel untuk inspektor. Pada N, ruas kanan, beta dan uji ortogonalitas, tersedia penjelajah hasil kali dalam dengan jumlah kumulatif. Warna bukan ukuran fisik atau ketelitian.
- Transformasi penuh dianimasikan dengan quaternion; model Bursa–Wolf linear dianimasikan sebagai perubahan rotasi orde pertama, tambahan skala, lalu translasi. Hasil akhir tetap menggunakan solver v4.0.
- Visualisasi dibatasi 500 titik per kelompok dan heatmap 120 baris; tabel dan ekspor tetap mengikuti data lengkap. Visualisasi tidak disisipkan ke XLSX. Mesin formula aktif v4.0 tetap dipertahankan.
- Uji regresi numerik Node lulus. Chromium headless menguji seluruh tahap keempat metode, kontrol heatmap, inspektor, dan ekspor contoh Bursa–Wolf. Excel desktop dan deployment GitHub Pages belum diuji.

## Perubahan v4.0 (dipertahankan)
- Rumus tutorial menggunakan MathML native: pecahan bertingkat, akar dengan garis radikal, batas penjumlahan, indeks, transpose dan turunan parsial; tanpa CDN atau paket font. Gunakan browser mutakhir (Chrome/Edge 109+, Firefox, Safari modern).
- Normalisasi linear dipecah menjadi 4A–4H: bobot, centroid, koordinat terpusat, jarak kuadrat dan q, koordinat u, selisih terpusat, matriks B, pembobotan. Inspektor setiap koefisien B memperlihatkan ketiga komponen u dari koordinat asal sebelum menurunkan persamaan.
- Similaritas penuh juga menampilkan koordinat sumber/target ternormalisasi sebelum H, dan bentuk simbolik K berupa grid 4 × 4.
- Ekspor XLSX tetap berupa formula aktif dengan referensi sel; penjelasan matematika di sel Excel merupakan teks biasa, sedangkan tampilan pecahan/radikal MathML tersedia pada web.

## Penggunaan
1. Masukkan titik sekutu, bobot, dan titik baru; pilih metode, konvensi, serta pengaturan.
2. Submit. Klik tahap pada alur horizontal, lalu klik angka pada tabel. Inspektor menampilkan data sumber, persamaan, turunan parsial tiap suku, substitusi, dan hasil. Untuk perkalian matriks, setiap hasil kali yang bersesuaian dijabarkan; untuk QR dan Jacobi, tersedia penelusuran refleksi/pivot.
3. Pilih Final dan ekspor Excel. Workbook berisi satu sheet dengan formula aktif dan referensi sel pada sheet yang sama, nilai cache, serta hasil akhir hijau. Data inti pada bagian Input dapat diedit, dengan jumlah titik tetap.

## Metode dan batasan
- Bursa–Wolf linear: tujuh parameter, position vector atau coordinate frame. Aproksimasi sudut dan skala kecil; jangan anggap hasil rotasi besar valid.
- Translasi 3D, translasi + skala, dan similaritas rotasi penuh quaternion Horn.
- Web dan Excel menggunakan sistem ternormalisasi untuk metode linear. Excel menampilkan setiap refleksi Householder, invers segitiga, β melalui QR dan pembanding persamaan normal; perbedaan kecil akibat pembulatan dimungkinkan.
- Rotasi penuh: Excel memuat seluruh sweep/pivot Jacobi sesuai jumlah iterasi yang benar-benar dilakukan saat Submit. Jika koordinat diubah, cek indikator konvergensi pada ringkasan. Ekspor ulang bila diperlukan. Jumlah baris, model, konvensi, dan jumlah sweep tidak otomatis berubah di workbook.
- Validasi rank/geometri, peringatan model, dan metadata teks merupakan snapshot saat Submit. Jika data berubah secara material, jalankan ulang aplikasi untuk validasi. Residual mengukur kecocokan internal, bukan akurasi independen.
- Inspektor membatasi rincian operasi yang sangat panjang; workbook memiliki formula yang merujuk seluruh data. Excel tidak menggunakan macro.
- Data UAS 2022 asli dan skenario tanda tetap terpisah; koreksi tanda adalah asumsi.

## Uji numerik
`node test.cjs` (tanpa dependensi). Pada v4.0, uji numerik regresi lulus. Chromium menguji navigasi semua tahap, render pecahan/akar, inspektor, dan ekspor empat metode serta konvensi alternatif. File XLSX diperiksa struktur ZIP/XML dan jumlah formula. Mesin perhitungan Excel v3 dipertahankan; Microsoft Excel desktop belum diuji langsung pada v4.0.
