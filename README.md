# myportofolio
# portfolio

## Pengembangan galeri

Website tetap bisa dibuka langsung dari index.html. Aset siap pakai disimpan di assets/vendor dan assets/previews.

- Jalankan `npm ci` saat menyiapkan lingkungan pengembangan. Pengujian lokal menggunakan Node 24.
- Setelah mengubah tools/interface.js, jalankan `npm run build` untuk memperbarui PhotoSwipe, GSAP dan ikon Lucide.
- Setelah menambah atau mengganti gambar melalui dashboard, jalankan `npm run previews` untuk membuat pratinjau WebP dengan Squoosh. Sebelum itu, galeri menggunakan gambar unggahan secara langsung. Squoosh versi 0.5.3 menampilkan peringatan versi Node. Pengaturan kompatibilitas di tools/local-wasm.cjs hanya berlaku selama proses konversi.
- Jalankan server lokal di port 8765 lalu `npm run audit` untuk menyimpan laporan Lighthouse di .lighthouse/report.json.
- Animasi Three.js ada di tools/studio.js. Jalankan `npm run build` setelah mengubah model atau interaksi. Foto tetap tampil jika WebGL 2 tidak tersedia, mode hemat data aktif, atau pengunjung memilih pengurangan gerak.
