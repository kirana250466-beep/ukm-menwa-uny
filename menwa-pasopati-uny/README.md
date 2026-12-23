# Menwa Pasopati UNY — Website & Sistem Pelatihan

Website resmi Resimen Mahasiswa Pasopati UNY: beranda (berita, pengumuman, event, komandan & visi),
login berjenjang, dan sistem pelatihan (program, metode, soal, nilai, penilaian AI).

Berjalan di **Cloudflare Workers** (satu Worker + Durable Object ber-SQLite).
Tidak ada database yang harus dibuat manual dan tidak ada ID yang harus ditempel, sehingga
`wrangler` tidak akan error karena konfigurasi yang belum lengkap.

## Cara deploy (GitHub → Cloudflare)

1. **Buat repository GitHub (pilih Private)**, lalu unggah seluruh isi folder ini
   (bukan folder induknya). Pastikan `package.json` dan `wrangler.jsonc` ada di akar repository.
2. Buka **Cloudflare Dashboard → Workers & Pages → Create → Import a repository** (tab *Workers*),
   pilih repository tersebut.
3. Isian build:
   - **Project name**: `menwa-pasopati-uny` (harus sama dengan `name` di `wrangler.jsonc`)
   - **Build command**: *(kosongkan)*
   - **Deploy command**: `npx wrangler deploy`
   - **Root directory**: `/`
4. Klik **Deploy**. Pada deploy pertama Cloudflare membuat Durable Object otomatis (migrasi `v1`).
5. Buka alamat `https://menwa-pasopati-uny.<akun-anda>.workers.dev`.

Domain sendiri: **Worker → Settings → Domains & Routes → Add → Custom domain**.

## Akun awal (dibuat sekali saat database masih kosong)

| Username | Access Code | Role | Masuk lewat tab |
|---|---|---|---|
| humas | 171078 | Admin | Admin |
| Herlambang | 171001 | Komandan | Anggota Menwa |
| Ferdi | 200204 | Kaur (program: Pendidikan Dasar Mahakarta) | Anggota Menwa |

**Segera ganti semua kode ini setelah login pertama** (menu Kelola User). Karena kode awal tertulis di
repository, gunakan repository **Private**. Setelah diganti, kode disimpan sebagai hash dan tidak bisa
dilihat kembali. Mengubah file di repository tidak mengubah akun yang sudah ada.

## Hak akses

| Role | Mengelola user | Beranda website | Pelatihan |
|---|---|---|---|
| Komandan | Peserta, Developer, Admin, Kaur, Komandan | Ya | Program miliknya |
| Admin | Peserta, Developer, Admin | Ya | — |
| Kaur | Peserta, Developer | Tidak | Program miliknya, bisa membuat program |
| Developer | — | Tidak | Program yang ditugaskan |
| Peserta | — | Tidak | Mengerjakan tes program yang ditugaskan |

- Daftar user hanya menampilkan role yang boleh dikelola (Admin tidak melihat Komandan/Kaur).
- Program "dimiliki" lewat isian **Program** di Kelola User (pisah koma). Program yang dibuat lewat
  tombol **+ Buat Program** otomatis ditambahkan ke pembuatnya.
- Peserta hanya melihat program, tes, dan hasil miliknya sendiri. Kunci jawaban tidak pernah dikirim ke peserta.
- Semua aturan dijalankan di server, bukan hanya disembunyikan di tampilan.

## Sistem pelatihan

Alur: **Dashboard → Program → Capaian / Metode (mis. Teori, Pre Test) → Tes → Buat Soal · Lihat Peserta · Preview**.

- **Buat Soal**: passing grade (skala 1000), petunjuk, timer, soal pilihan ganda & uraian, kunci jawaban, poin,
  simpan otomatis.
- **Lihat Peserta**: skor, Lulus/Belum Lulus, jawaban, riwayat percobaan, saklar **Akses Peserta**, salin data CSV.
- **Skor** = poin diperoleh ÷ total poin × 1000. Pilihan ganda dinilai otomatis (soal tanpa kunci tidak dihitung).
  Uraian dinilai AI atau manual.
- Waktu tes dihitung di server (batas waktu tidak bisa dilewati dengan memuat ulang halaman).
- Tes awal **Pre Test Pendidikan Dasar Mahakarta 2026** sudah berisi 15 pilihan ganda dan 3 uraian.
  **Periksa kembali kunci jawaban** pada menu Buat Soal sebelum dipakai.

### Materi

Pada halaman metode, tombol **+ Tambah Materi** ada di samping **+ Tambah Test** (Developer, Kaur, Komandan pada
programnya). Materi dan tes berdiri sendiri: metode boleh berisi materi saja, tes saja, atau keduanya.

- **Upload File**: PDF, Word (.docx), PowerPoint (.pptx), Excel, JPG, PNG; maksimal 10 MB. File dibuka langsung di
  website (bukan diunduh) lewat penampil di `public/penampil/`; file tidak dikirim ke layanan lain. Format lama
  .doc dan .ppt perlu disimpan ulang sebagai PDF, .docx, atau .pptx.
- **Tulis Materi**: ketik isi, klik **Generate** untuk melihat hasil rapinya, lalu **Terbitkan**. Bila
  `OPENAI_API_KEY` sudah diisi, tombol **Kembangkan dengan AI** menyusun materi dari catatan pendek
  (catatan dikirim ke OpenAI hanya saat tombol ditekan; periksa hasilnya sebelum diterbitkan).

Materi tampil sebagai kartu tersendiri di halaman metode peserta, di atas kartu tes bila ada. Menghapus tes tidak
menghapus materi; menghapus metode menghapus materi di dalamnya. Maksimal 20 materi per metode.

### Penilaian uraian dengan AI (GPT-5 mini) — opsional

Tanpa pengaturan ini semuanya tetap berjalan; tombol AI hanya menampilkan pesan dan Anda menilai manual.

1. Buat API key di platform OpenAI.
2. Cloudflare → Worker → **Settings → Variables and Secrets → Add** → tipe **Secret**,
   nama `OPENAI_API_KEY`, isi dengan key, lalu Deploy.
3. (Opsional) tambahkan variabel teks `OPENAI_MODEL` untuk mengganti model (bawaan `gpt-5-mini`).
4. Pada halaman metode, saklar **AI Grading** harus **ON**, lalu di **Lihat Peserta → Jawaban** klik **Nilai AI**
   atau **Nilai semua uraian dengan AI**. Hasil AI tetap bisa diubah manual.

Jawaban peserta dikirim ke OpenAI hanya saat tombol AI ditekan.

## Menjalankan di komputer sendiri

```bash
npm install
npm run dev        # http://localhost:8787
```

Salin `.dev.vars.example` menjadi `.dev.vars` bila ingin menguji penilaian AI.

## Keamanan singkat

- Access Code disimpan sebagai hash PBKDF2-SHA256; sesi memakai cookie HttpOnly, SameSite=Strict, ditandatangani HMAC.
- Pembatasan percobaan login (8 kali gagal → tunggu 15 menit).
- Pemeriksaan asal permintaan (anti-CSRF), jenis konten, dan ukuran data; unggah gambar diperiksa isinya.
- Header keamanan dan CSP pada `public/_headers`.

## Struktur

```
wrangler.jsonc      konfigurasi Worker (tanpa ID yang perlu diisi)
src/worker.js       API, login, hak akses, konten beranda
src/training.js     modul pelatihan (program, soal, nilai, AI)
src/materials.js    materi (unggah file, tulisan, generate AI)
public/materi.js    tampilan materi
public/penampil/    penampil PDF, Word, Excel, PowerPoint (lihat.js + pustaka pihak ketiga)
src/seed.js         isi awal (berita, pelatihan, akun awal)
public/             tampilan (index.html, app.js, style.css, img/)
```

## Pencadangan & catatan

- Data tersimpan di Durable Object (SQLite) pada akun Cloudflare Anda. Menghapus Worker menghapus datanya.
- Jika dua pengelola mengedit program yang sama bersamaan, simpanan kedua ditolak dan halaman dimuat ulang
  agar tidak saling menimpa.
- Foto diunggah maksimal 1,5 MB (otomatis dikecilkan di browser).
