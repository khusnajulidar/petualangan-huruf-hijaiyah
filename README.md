# Petualangan Huruf Hijaiyah P'Nata

Game edukasi huruf Hijaiyah untuk anak usia 4–8 tahun, lima misi dengan bintang.

- Alamat: https://khusnajulidar.github.io/petualangan-huruf-hijaiyah/
- Branch: hanya `main`.

## Struktur
- `index.html` – seluruh game (HTML, CSS, JavaScript dalam satu berkas)
- `assets/mockup/` – latar tiap layar, versi tegak dan mendatar (WebP)
- `assets/audio/nama/` – 29 rekaman nama huruf (rekaman qari)
- `assets/brand/` – logo P'Nata
- `assets/icons/` – ikon aplikasi (layar utama HP)
- `manifest.webmanifest` dan `sw.js` – mode offline dan pemasangan di layar utama
- `docs/PROMPT-GAMBAR.md` – prompt gambar agar gaya seragam

## Aturan permainan
- Misi 1 selesai setelah 29 audio huruf diputar (3 bintang).
- Misi 2 (7 soal) dan Misi 3 (10 soal): satu sesi selesai membuka misi berikutnya. Bintang sesuai persentase jawaban benar:
  85% atau lebih = 3 bintang, 65% = 2 bintang, 35% = 1 bintang. Bintang tertinggi yang pernah diraih tetap tersimpan.
- Misi 4 dan 5: bintang sesuai babak atau ruang yang diselesaikan.

## Mode offline
Setelah dibuka sekali dengan internet, game tersimpan di perangkat dan bisa dimainkan tanpa internet.
Pengaturan (ikon roda gigi) menampilkan status "Siap dimainkan tanpa internet".

Saat menambah, mengganti nama, atau menghapus berkas di `assets/`:
1. Perbarui daftar `PRECACHE` di `sw.js`.
2. Naikkan `VERSION` di `sw.js` (misalnya `v1` menjadi `v2`).

Perubahan pada `index.html` saja langsung terbaca saat perangkat online.
Bila gambar diganti dengan nama yang sama, naikkan juga `VERSION`.
