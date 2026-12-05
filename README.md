# Truth or Truth

Pilih satu set kartu, bacakan pertanyaannya, lalu lanjutkan obrolan. Ada mode untuk pasangan baru, teman, pasangan menikah, dan keluarga. Mode Versus memberi skor berdasarkan pilihan dua pemain.

[Main Truth or Truth](https://longconnect.vercel.app/).

- Pertanyaan dan antarmuka tersedia dalam bahasa Indonesia dan Inggris.
- Ada sembilan mode. Setiap mode menyimpan posisi putaran di browser agar kamu bisa melanjutkan nanti.
- Permainan berjalan di browser tanpa akun. Jawaban diucapkan saat bermain dan tidak dikirim ke server.

## Menjalankan di komputer sendiri

Gunakan Node.js 20.19 atau 22.12 ke atas.

```bash
npm ci
npm run dev
```

Buka [http://localhost:5183](http://localhost:5183). Untuk mengecek tipe, jalankan `npm run lint`. Untuk membuat versi statis di `dist/`, jalankan `npm run build`.

## Struktur

- `src/data/` memuat kartu pertanyaan dalam dua bahasa.
- `src/game/` memuat daftar mode, urutan kartu, dan penyimpanan putaran.
- `src/i18n/` memuat terjemahan antarmuka.

## Lisensi

Kode tersedia dengan [lisensi MIT](LICENSE).
