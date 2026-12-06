# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Pasangan, tongkrongan teman, dan keluarga, kurang lebih sama rata (dikonfirmasi pemilik). Penutur bahasa Indonesia lebih dulu, bahasa Inggris tersedia.

Situasi pakai (inferensi dari isi mode dan copy, belum dikonfirmasi): orang-orangnya sedang bersama secara fisik, satu perangkat dipegang bergantian atau satu orang membacakan pertanyaan keras-keras. Layar dilihat sekilas, lalu obrolan terjadi di luar layar.

## Product Purpose

Truth or Truth adalah setumpuk kartu pertanyaan obrolan. Pemain memilih mode, mulai dari kartu pembuka, lalu mengikuti alur obrolan sampai kartu penutup, atau berhenti lebih awal. Berhasil berarti layar cepat dilupakan dan obrolannya yang jalan.

## Positioning

Hanya "truth", tidak ada "dare". Pertanyaannya ditulis dua bahasa dengan suara Gen Z Indonesia sehari-hari dan menyentuh masalah anak muda Indonesia (paylater, judol, generasi sandwich, cari kerja), dikelompokkan menurut siapa yang sedang duduk bersama: pasangan baru, pasangan lama, suami-istri, pasangan yang mempertimbangkan pisah, geng cowok, geng cewek, keluarga.

## Operating Context

- Sepuluh mode: Jatuh Cinta (`casual`), Teman (`teman`), Obrolan Dalam (`deep`), Mode Versus, Debat Santai (`debat`), Kehidupan Menikah, Sebelum "Kita" Jadi "Aku dan Kamu" Lagi (`parting`), Boys Gang, Girls Gang, dan Waktu Keluarga. Jumlah kartu dihitung dari data deck.
- Debat Santai: tiap kartu memberi satu tesis, alasan dari dua sisi, dan pertanyaan buat ditanggapi bergantian. Alurnya dari debat receh, ke hot take soal gebetan dan teman, lalu kebijakan publik yang sedang ramai, dan ditutup dengan cara tetap temenan meski beda pilihan politik. Mode ini memakai progres putaran biasa, tanpa vote atau skor.
- Teman: deck hubungan tanpa status (HTS), dari kebiasaan kecil ke batas dan harapan. Tidak mengarahkan pemain untuk jadian. Kartunya hanya muncul setelah pemain memilih mode ini, bukan di contoh acak beranda.
- Mode Versus: tiap pertanyaan di-vote ke Cowok atau Cewek; pertanyaan negatif mengurangi skor; di akhir ada pemenang atau seri. Saat mundur, vote pada pertanyaan yang dibuka kembali dibatalkan dan bisa diulang.
- Sebelum "Kita" Jadi "Aku dan Kamu" Lagi: pertanyaan buat pasangan yang mempertimbangkan atau bersiap pisah, tanpa mengarahkan hasilnya. Kartu hanya muncul jika pemain memilih mode ini, bukan di contoh acak beranda.
- Kata yang diapit `*bintang*` di data pertanyaan adalah kata kunci yang ditonjolkan saat ditampilkan.
- Tiap mode mengikuti urutan tetap dari data deck. Pemain bisa maju atau mundur, termasuk dari layar selesai. Ulang dari awal membuka kartu pertama yang sama.

## Capabilities and Constraints

- React 19, Vite 6, Tailwind CSS v4, `motion`, `react-router-dom` v6, `lucide-react`. Statis, tanpa backend, deploy di Vercel.
- Rute: `/`, `/play/:modeId`, `/about`, `/faq`, `/contact`.
- Dwibahasa ID/EN lewat `src/i18n`, tersimpan di localStorage (`loveconnect-lang`).
- Posisi, hasil putaran, dan riwayat vote Versus disimpan per mode di localStorage tanpa akun atau tanggal kedaluwarsa. Putaran yang belum selesai bisa dilanjutkan atau dimulai ulang. Progres tidak ikut pindah perangkat, dan versi deck yang berubah memakai putaran baru.
- Beranda menaruh jalan pintas ke putaran terakhir yang belum selesai di tempat pertanyaan contoh. Jalan pintas langsung membuka kartu yang tersimpan.
- Polos adalah satu-satunya tampilan. Terang dan gelap mengikuti setelan sistem.
- Semua logika berjalan di browser; tidak ada jawaban atau data pribadi yang dikirim ke server.
- Kanal kontak (`src/config/site.ts`): halaman issue repo publik `github.com/rey-hub1/LoveConnect` di halaman Kontak dan Instagram `@reyyn23` untuk kesan bermain di akhir tiap mode. Pemain tidak diminta mengirim isi jawaban.

## Brand Commitments

- Nama: Truth or Truth. Kredit pembuat: Reyno Nawfal Ghaisan.
- Domain: longconnect.vercel.app.
- Aset yang ditaruh pemilik: `src/assets/fonts/positions.zip` (font "Positions By Arixbored", belum dipakai, lisensi belum diverifikasi).

## Evidence on Hand

- Deck di `src/data/*.ts` dibagi menurut audiens dan ditulis sesuai urutan main. Buka dengan pertanyaan yang mudah dimasuki, masuk ke topik utama, lalu tutup dengan nada yang cocok untuk modenya. Kalau dua kartu mengundang jawaban atau cerita yang sama, pilih satu yang paling kuat.
- Rujukan ide untuk Teman: [studi kualitatif UGM tentang ambiguitas dan batas dalam HTS](https://etd.repository.ugm.ac.id/home/detail_pencarian_downloadfiles/1409203) dan [studi komunikasi HTS di Jurnal Mutakallimin](https://ojs.uniska-bjm.ac.id/index.php/mutakallimin/article/view/20780). Pertanyaan ditulis untuk permainan, bukan alat penilaian hubungan.
- Rujukan ide topik: [Pew (survei pertemanan di AS)](https://www.pewresearch.org/short-reads/2023/10/12/what-does-friendship-look-like-in-america/) dan [studi kualitatif UGM tentang pertemanan laki-laki](https://etd.repository.ugm.ac.id/home/detail_pencarian_downloadfiles/1374531) untuk Boys Gang; [Kemenag](https://bimasislam.kemenag.go.id/artikel/menerapkan-konsep-pdca-dalam-manajemen-rumah-tangga) dan [Gottman Institute](https://www.gottman.com/blog/the-eight-conversations-that-matter-most-in-relationships/) untuk Married. Rujukan ini membantu pemilihan topik, bukan validasi permainan.
- Tidak ada testimoni, angka pengguna, riset efektivitas permainan, atau bukti kurasi ilmiah. Klaim seperti "ribuan pasangan", "dikurasi secara ilmiah", dan "bertenaga Gemini AI" tidak boleh dipakai; pemilik menyetujui penulisan ulang yang jujur untuk About/FAQ/Contact.

## Product Principles

1. Pertanyaannya adalah produknya; semua hal lain di layar melayani satu kalimat itu.
2. Terbaca dalam sekali lirik, dari jarak lengan, saat dibacakan ke orang lain.
3. Satu ketukan untuk lanjut; tidak ada akun, pengaturan, atau langkah sebelum pertanyaan pertama.
4. Jujur soal apa ini: permainan obrolan buatan satu orang, bukan platform.
5. Nada mengikuti siapa yang main: hangat untuk keluarga, usil untuk tongkrongan, pelan untuk pasangan.
