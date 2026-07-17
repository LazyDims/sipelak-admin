# 🏛️ Dokumentasi Teknis Lengkap - SIPELAK Admin

Selamat datang di dokumentasi teknis resmi untuk **SIPELAK Admin** (Sistem Informasi Pelayanan Administrasi Kecamatan - Portal Admin). Dokumen ini dirancang untuk membantu pengembang, administrator sistem, dan pemangku kepentingan memahami arsitektur, skema basis data, alur autentikasi, serta cara kerja operasional aplikasi.

---

## 📋 Daftar Isi

1. [Gambaran Umum & Arsitektur](#1-gambaran-umum--arsitektur)
2. [Struktur Direktori Proyek](#2-struktur-direktori-proyek)
3. [Skema Basis Data (Supabase & Local JSON)](#3-skema-basis-data-supabase--local-json)
4. [Arsitektur Transisi Status & Roles](#4-arsitektur-transisi-status--roles)
5. [Referensi API Mock (API Endpoints)](#5-referensi-api-mock-api-endpoints)
6. [Sistem Autentikasi Hybrid](#6-sistem-autentikasi-hybrid)
7. [Panduan Instalasi & Konfigurasi](#7-panduan-instalasi--konfigurasi)
8. [Penjelasan Komponen Dashboard (Dashboard Components)](#8-penjelasan-komponen-dashboard-dashboard-components)

---

## 1. Gambaran Umum & Arsitektur

**SIPELAK Admin** adalah bagian internal dari ekosistem SIPELAK, yang dirancang khusus untuk memfasilitasi petugas kecamatan dalam mengelola data administrasi warga. Aplikasi ini dibangun dengan framework **Next.js 16** (App Router), **React 19**, **TypeScript**, dan **Tailwind CSS v4.0**.

### Arsitektur Dual-Backend (Hybrid Mode)
Aplikasi ini memiliki keunikan berupa **arsitektur fallback otomatis** (Dual-Backend):
- **Mode Supabase (Produksi)**: Jika variabel lingkungan `.env` dikonfigurasi dengan URL & API Key Supabase, aplikasi akan berkomunikasi langsung secara real-time ke **Supabase Database (PostgreSQL)** dan **Supabase Auth**.
- **Mode Mock JSON (Pengembangan/Lokal)**: Jika Supabase tidak dikonfigurasi, aplikasi secara otomatis beralih menggunakan server mock internal yang membaca/menulis ke berkas fisik [db.json](file:///home/dimasarjuna/Documents/sipelak/admin/db.json) melalui utilitas [db.ts](file:///home/dimasarjuna/Documents/sipelak/admin/app/lib/db.ts) dan Endpoint API Catch-all.

```mermaid
graph TD
    User([Petugas Admin]) --> UI[Frontend React/Next.js]
    UI --> Service{Apakah Supabase Terkonfigurasi?}
    
    %% Cabang Supabase %%
    Service -- Ya --> SupabaseClient[Supabase JS Client]
    SupabaseClient --> SupabaseCloud[Supabase Cloud Database & Auth]
    
    %% Cabang Mock %%
    Service -- Tidak --> MockAPI[API Route Handler: /api/mock/*]
    MockAPI --> DB_TS[app/lib/db.ts Reader/Writer]
    DB_TS --> DB_JSON[db.json file]
```

---

## 2. Struktur Direktori Proyek

Proyek ini terstruktur dengan rapi untuk memisahkan logika UI, hooks, API mock, dan utilitas database:

```bash
admin/
├── app/                              # Direktori Utama Next.js App Router
│   ├── api/                          # Backend Mock API
│   │   └── mock/
│   │       └── [...slug]/
│   │           └── route.ts          # Catch-all Route Handler untuk CRUD Mock
│   ├── dashboard/                    # Fitur Dashboard Utama
│   │   ├── components/               # Komponen Modular Tab & Modal Dashboard
│   │   │   ├── OverviewTab.tsx       # Tab ringkasan statistik & grafik data
│   │   │   ├── PengajuanTab.tsx      # Manajemen & filter berkas pengajuan warga
│   │   │   ├── ServicesTab.tsx       # Manajemen direktori layanan kependudukan
│   │   │   ├── NewsTab.tsx           # Manajemen berita & pengumuman kecamatan
│   │   │   ├── FaqsTab.tsx           # Manajemen Pertanyaan Sering Diajukan (FAQ)
│   │   │   ├── ContactTab.tsx        # Detail profil pimpinan, kontak & alur kerja
│   │   │   ├── AdminsTab.tsx         # Manajemen akun petugas (Khusus Super Admin)
│   │   │   ├── DocDetailModal.tsx    # Modal detail & aksi perubahan status berkas
│   │   │   └── ...                   # Komponen modal pembantu lainnya
│   │   ├── hooks/
│   │   │   └── useDashboard.ts       # Hook state controller untuk interaksi dashboard
│   │   └── page.tsx                  # Entry point layout halaman dashboard
│   ├── lib/                          # Pustaka/Utility Logika
│   │   ├── db.ts                     # Skema data, data awal, & handler I/O db.json
│   │   └── supabaseService.ts        # Service API Client (Supabase & Mock API wrapper)
│   ├── login/
│   │   └── page.tsx                  # Halaman log masuk petugas admin
│   ├── globals.css                   # Impor Tailwind CSS v4 & custom variables
│   ├── layout.tsx                    # Layout dasar aplikasi HTML
│   └── page.tsx                      # Root Page (Mengecek auth lokal/Supabase)
├── public/                           # Aset gambar statis
├── db.json                           # Database fisik lokal (Format JSON)
├── supabase_migration.sql            # Skrip DDL lengkap untuk migrasi Supabase
├── package.json                      # Konfigurasi dependensi dan skrip NPM
└── tsconfig.json                     # Konfigurasi TypeScript compiler
```

---

## 3. Skema Basis Data (Supabase & Local JSON)

Tipe data utama didefinisikan secara identik di kode TypeScript ([app/lib/db.ts](file:///home/dimasarjuna/Documents/sipelak/admin/app/lib/db.ts)) dan file DDL PostgreSQL ([supabase_migration.sql](file:///home/dimasarjuna/Documents/sipelak/admin/supabase_migration.sql)).

### A. Tabel Utama & Definisinya

1. **`profiles` (Warga)**: Menyimpan profil dasar warga yang mendaftar melalui portal warga.
   - Kolom: `id` (UUID, PK), `nik` (Unique), `nama_lengkap`, `phone`, `created_at`.
2. **`admins` (Administrator)**: Menyimpan akun petugas kecamatan.
   - Kolom: `id` (UUID, PK), `username` (Unique), `nama`, `role` (Enum), `created_at`.
3. **`services` (Layanan)**: Direktori pelayanan kependudukan (KTP, KK, SKTM, dll.).
   - Kolom: `id` (Text, PK), `title`, `description`, `requirements` (Array of Text), `created_at`.
4. **`pengajuan` (Submissions)**: Berkas permohonan yang diajukan oleh warga ke kecamatan.
   - Kolom: `id` (UUID, PK), `code` (Tracking Code, Unique), `user_id` (FK), `nik`, `nama`, `service_type`, `service_title`, `phone`, `email`, `alamat`, `rt`, `rw`, `status` (Enum), `status_detail`, `created_at`, `verified_at`, `document_url`, `document_name`.
5. **`news` (Berita)**: Kabar terbaru, pengumuman, dan publikasi kegiatan kecamatan.
   - Kolom: `id` (PK), `title`, `category` (Enum), `content`, `image_url`, `created_at`.
6. **`faqs` (FAQs)**: Daftar tanya jawab umum warga.
   - Kolom: `id` (PK), `question`, `answer`, `created_at`.
7. **`contact` (Kontak)**: Data profil pimpinan (Camat) dan alamat dinas resmi (Satu Baris/Single Row).
   - Kolom: `id` (PK, bernilai 1), `phone`, `email`, `alamat`, `camat_nama`, `camat_nip`, `updated_at`.
8. **`statistik` (Statistik)**: Pencapaian/angka data interaktif.
   - Kolom: `id` (PK), `value`, `label`, `description`, `color_class`, `icon_name`, `created_at`.
9. **`alur` (Alur)**: Tahapan proses layanan yang ditampilkan kepada warga.
   - Kolom: `id` (PK), `step_number`, `title`, `description`, `icon_name`, `created_at`.

### B. Trigger Keamanan & Sinkronisasi di PostgreSQL
Pada file [supabase_migration.sql](file:///home/dimasarjuna/Documents/sipelak/admin/supabase_migration.sql), terdapat dua trigger PL/pgSQL utama:

1. **Trigger `on_auth_user_created`**:
   Sinkronisasi otomatis setiap kali user baru mendaftar melalui Supabase Auth.
   - Jika email berakhiran `@sipelak.go.id` atau metadata mengandung role admin, user otomatis dimasukkan ke tabel `public.admins`.
   - Selain itu, user otomatis dimasukkan ke tabel `public.profiles` sebagai warga biasa.
2. **Trigger `before_pengajuan_status_update`**:
   Mencegah manipulasi status berkas oleh pihak warga biasa melalui client API Supabase. Hanya pengguna yang terdaftar di tabel `public.admins` yang diizinkan mengubah kolom `status`, `status_detail`, dan `verified_at`.

### C. Kebijakan Row Level Security (RLS)
Keamanan data di Supabase dilindungi secara ketat menggunakan kebijakan RLS:
- **Tabel Publik** (`services`, `faqs`, `news`, `contact`, `statistik`, `alur`, `pengajuan`): Dapat dibaca oleh semua orang tanpa autentikasi (untuk keperluan pelacakan status anonim & konsumsi portal warga publik), tetapi perubahan data (Insert/Update/Delete) **hanya diizinkan** bagi user terautentikasi yang berstatus Admin (`public.is_admin()`).
- **Tabel Profil (`profiles`)**: Warga hanya dapat melihat/mengedit profil miliknya sendiri (`auth.uid() = id`), sedangkan Admin dapat melihat/mengubah seluruh profil warga.
- **Tabel Admin (`admins`)**: Seluruh admin dapat melihat daftar admin. Namun, operasi penambahan, perubahan, dan penghapusan akun admin **hanya diizinkan** bagi Super Admin (`public.is_super_admin()`).

---

## 4. Arsitektur Transisi Status & Roles

### A. Transisi Status Pengajuan Dokumen
Setiap pengajuan dari warga diproses melalui siklus transisi status terkontrol di panel admin:

```mermaid
stateDiagram-v2
    [*] --> Verifikasi_Berkas : Warga mengajukan dokumen baru
    
    state Verifikasi_Berkas {
        [*] --> Pemeriksaan_Berkas
    }
    
    Verifikasi_Berkas --> Sedang_Diproses : Berkas Lengkap (Admin memproses berkas)
    Verifikasi_Berkas --> Ditolak : Berkas Buram / Tidak Sesuai Syarat
    
    Sedang_Diproses --> Siap_Diambil : Dokumen Ditandatangani Camat / TTE Terbit
    Sedang_Diproses --> Ditolak : Terjadi pembatalan/masalah teknis
    
    Ditolak --> [*]
    Siap_Diambil --> [*] : Warga mengunduh dokumen / mengambil fisik di loket
```

- **Verifikasi Berkas**: Status awal berkas masuk. Petugas memeriksa kelayakan foto/dokumen persyaratan.
- **Sedang Diproses**: Berkas valid. Sedang diproses di internal staf kecamatan atau menunggu tanda tangan Camat.
- **Siap Diambil**: Dokumen selesai. Admin mengunggah nama dokumen atau menunjuk loket pengambilan fisik. Sistem mencatat `verified_at`.
- **Ditolak**: Pengajuan dibatalkan disertai alasan rinci agar warga dapat melakukan koreksi berkas.

### B. Matriks Hak Akses Peran Admin (Admin Roles)

| Tab Fitur | Super Admin | Verifikator | Petugas Pelayanan |
|---|:---:|:---:|:---:|
| **Ringkasan (Overview)** | ✅ Baca | ✅ Baca | ✅ Baca |
| **Daftar Pengajuan** | ✅ Edit Status & Hapus | ✅ Edit Status | ❌ Tidak Ada Akses |
| **Kelola Layanan** | ✅ Tambah/Edit/Hapus | ❌ Baca Saja | ✅ Tambah/Edit/Hapus |
| **Kelola Berita** | ✅ Tambah/Edit/Hapus | ❌ Baca Saja | ✅ Tambah/Edit/Hapus |
| **Kelola FAQ** | ✅ Tambah/Edit/Hapus | ❌ Baca Saja | ✅ Tambah/Edit/Hapus |
| **Kelola Kontak & Alur** | ✅ Tambah/Edit/Hapus | ❌ Baca Saja | ✅ Tambah/Edit/Hapus |
| **Kelola Akun Admin** | ✅ Tambah/Edit/Hapus | ❌ Tidak Ada Akses | ❌ Tidak Ada Akses |

---

## 5. Referensi API Mock (API Endpoints)

Endpoint mock diimplementasikan secara dinamis di [app/api/mock/[...slug]/route.ts](file:///home/dimasarjuna/Documents/sipelak/admin/app/api/mock/%5B...slug%5D/route.ts). Berikut detail penanganan request:

### Autentikasi
- **`POST /api/mock/auth/admin-login`**
  - Deskripsi: Log masuk akun admin.
  - Body: `{ email, password }`
- **`POST /api/mock/auth/signin`**
  - Deskripsi: Log masuk portal warga.
  - Body: `{ email, password }`
- **`POST /api/mock/auth/signup`**
  - Deskripsi: Registrasi warga baru. Memeriksa keunikan email dan NIK.
  - Body: `{ email, password, nama_lengkap, nik, phone }`

### Pengajuan Berkas
- **`GET /api/mock/pengajuan`**: Mendapatkan seluruh data pengajuan (untuk admin).
- **`GET /api/mock/pengajuan/user/[userId]`**: Mendapatkan semua berkas milik warga tertentu.
- **`GET /api/mock/pengajuan/code/[code]`**: Mencari berkas berdasarkan kode unik tracking (misal: `SPLK-12345`).
- **`POST /api/mock/pengajuan`**: Membuat draf pengajuan dokumen baru oleh warga.
- **`PUT /api/mock/pengajuan/[id]`**: Memperbarui status (`status`, `status_detail`) berkas pengajuan.

### Konten & Informasi
- **`/api/mock/services`** (`GET`, `POST`, `PUT`, `DELETE`): Mengelola daftar jenis layanan kecamatan.
- **`/api/mock/faqs`** (`GET`, `POST`, `PUT`, `DELETE`): Mengelola bank tanya jawab warga.
- **`/api/mock/news`** (`GET`, `POST`, `PUT`, `DELETE`): Mengelola rilis berita kedaerahan.
- **`/api/mock/contact`** (`GET`, `PUT`): Mengelola info alamat, e-mail, telp, dan profil Camat.
- **`/api/mock/statistik`** (`GET`, `PUT`): Mengubah angka pencapaian di web warga.
- **`/api/mock/alur`** (`GET`, `PUT`): Mengubah detail petunjuk alur pelayanan.

---

## 6. Sistem Autentikasi Hybrid

Proses autentikasi didesain agar fleksibel menghadapi dua jenis mode server:

1. **Jika Supabase Aktif**:
   - Fungsi login akan terlebih dahulu memeriksa apakah input berupa `username`. Jika berupa `username` (misal: `admin`), sistem secara otomatis mengubah formatnya menjadi format e-mail default (`admin@sipelak.go.id`).
   - Melakukan sign-in menggunakan `supabase.auth.signInWithPassword`.
   - Mengambil data profil terkait dari tabel `public.admins` untuk mengambil kolom `nama` dan `role` riil milik admin tersebut.
   - Menyimpan session admin ke `localStorage` dengan key `sipelak_admin_user`.
2. **Jika Supabase Tidak Aktif**:
   - Melakukan fetch `POST` ke `/api/mock/auth/admin-login`.
   - Mencocokkan data inputan dengan data yang terdaftar di berkas `db.json` pada field array `admins`.
   - Mengembalikan data profil admin dan menyimpannya ke `localStorage`.

---

## 7. Panduan Instalasi & Konfigurasi

### A. Konfigurasi Lingkungan (Environment Variables)
Salin atau buat file `.env` di root direktori proyek admin:

```env
# Konfigurasi Supabase (Kosongkan/Gunakan placeholder jika menggunakan Local Mock DB)
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key-here
```

### B. Perintah Menjalankan Aplikasi

1. **Instalasi Paket Dependensi**:
   ```bash
   npm install
   ```
2. **Menjalankan Server Pengembangan (Local Dev)**:
   ```bash
   npm run dev
   ```
   Aplikasi dapat diakses melalui browser di alamat [http://localhost:3000](http://localhost:3000).
3. **Akun Pengembang Bawaan (Default Mock)**:
   Jika berjalan pada mode mock, gunakan kredensial berikut:
   - **Username**: `admin` atau `admin@sipelak.go.id`
   - **Password**: `admin123`
4. **Membangun Aplikasi untuk Produksi**:
   ```bash
   npm run build
   npm start
   ```

### C. Cara Melakukan Migrasi Supabase
Jika Anda ingin memindahkan basis data ke Supabase:
1. Buat proyek baru di [Supabase Console](https://supabase.com).
2. Salin isi berkas [supabase_migration.sql](file:///home/dimasarjuna/Documents/sipelak/admin/supabase_migration.sql).
3. Buka **SQL Editor** pada panel kiri dasbor Supabase proyek Anda, buat query baru, tempel kode SQL tersebut, lalu jalankan (**Run**).
4. Ambil URL dan API Key proyek Supabase Anda dari menu **Project Settings -> API** lalu tempel ke file `.env` proyek SIPELAK Anda.
5. Jalankan aplikasi, sistem otomatis mendeteksi koneksi dan bertransisi dari local mock database ke database cloud Supabase PostgreSQL secara instan.

---

## 8. Penjelasan Komponen Dashboard (Dashboard Components)

Seluruh komponen pendukung antarmuka dan interaksi dashboard terletak pada folder `app/dashboard/components/`. Berikut adalah daftar komponen beserta fungsinya:

### A. Komponen Layout & Navigasi Utama
- **[Sidebar.tsx](file:///home/dimasarjuna/Documents/sipelak/admin/app/dashboard/components/Sidebar.tsx)**: Panel menu navigasi kiri. Menampilkan logo Semarang (`logo_smg.png`), daftar menu navigasi antar tab, informasi petugas yang sedang masuk, jumlah pengajuan berkas baru (*pending count*), serta tombol Logout.
- **[Topbar.tsx](file:///home/dimasarjuna/Documents/sipelak/admin/app/dashboard/components/Topbar.tsx)**: Bilah navigasi atas (header) yang dinamis menampilkan nama halaman tab aktif, avatar profil, serta tombol pemicu (*hamburger menu*) untuk membuka/menutup sidebar pada tampilan mobile.
- **[MainContent.tsx](file:///home/dimasarjuna/Documents/sipelak/admin/app/dashboard/components/MainContent.tsx)**: Kontainer utama yang mendeteksi tab menu yang sedang aktif (`activeTab`) dan secara dinamis merender komponen isi tab yang sesuai.

### B. Komponen Konten Tab Halaman (Content Tabs)
- **[OverviewTab.tsx](file:///home/dimasarjuna/Documents/sipelak/admin/app/dashboard/components/OverviewTab.tsx)**: Halaman ringkasan statistik (dashboard utama) yang menampilkan total berkas masuk, diproses, disetujui, dan ditolak, grafik tren pengajuan bulanan/harian, serta riwayat pengajuan dokumen terbaru.
- **[PengajuanTab.tsx](file:///home/dimasarjuna/Documents/sipelak/admin/app/dashboard/components/PengajuanTab.tsx)**: Panel manajemen berkas pemohon. Menyediakan filter status, pencarian data, serta tabel daftar pengajuan berkas warga beserta tombol aksi untuk melihat detail berkas.
- **[ServicesTab.tsx](file:///home/dimasarjuna/Documents/sipelak/admin/app/dashboard/components/ServicesTab.tsx)**: Panel manajemen direktori pelayanan publik kecamatan. Admin dapat menambah, mengedit, atau menghapus daftar syarat berkas pelayanan.
- **[NewsTab.tsx](file:///home/dimasarjuna/Documents/sipelak/admin/app/dashboard/components/NewsTab.tsx)**: Panel untuk manajemen berita dan pengumuman kecamatan yang dipublikasikan bagi portal warga.
- **[FaqsTab.tsx](file:///home/dimasarjuna/Documents/sipelak/admin/app/dashboard/components/FaqsTab.tsx)**: Panel untuk menambah, menyunting, atau menghapus FAQ (*Frequently Asked Questions*) yang sering diajukan warga.
- **[ContactTab.tsx](file:///home/dimasarjuna/Documents/sipelak/admin/app/dashboard/components/ContactTab.tsx)**: Panel untuk mengelola data profil, jam operasional, alamat instansi, nama Camat/NIP, kontak resmi, serta manajemen alur kerja visual pelayanan.
- **[AdminsTab.tsx](file:///home/dimasarjuna/Documents/sipelak/admin/app/dashboard/components/AdminsTab.tsx)**: Panel manajemen akun administrator (hanya dapat dikelola penuh oleh Super Admin).

### C. Komponen Dialog Pop-up (Modals)
- **[Modals.tsx](file:///home/dimasarjuna/Documents/sipelak/admin/app/dashboard/components/Modals.tsx)**: Komponen penggabung yang bertugas mengontrol serta merender seluruh komponen modal individual secara kondisional berdasarkan state dari hook dashboard.
- **[DocDetailModal.tsx](file:///home/dimasarjuna/Documents/sipelak/admin/app/dashboard/components/DocDetailModal.tsx)**: Modal detail permohonan surat warga. Digunakan untuk memeriksa keaslian formulir data diri, daftar berkas syarat (dengan tombol preview), serta form persetujuan/penolakan berkas oleh petugas.
- **[DocPreviewModal.tsx](file:///home/dimasarjuna/Documents/sipelak/admin/app/dashboard/components/DocPreviewModal.tsx)**: Modal penampil berkas unggahan (gambar / PDF) secara instan tanpa perlu men-download berkas.
- **[ServiceModal.tsx](file:///home/dimasarjuna/Documents/sipelak/admin/app/dashboard/components/ServiceModal.tsx)**: Modal dialog formulir input/edit jenis pelayanan kecamatan beserta dokumen persyaratan.
- **[NewsModal.tsx](file:///home/dimasarjuna/Documents/sipelak/admin/app/dashboard/components/NewsModal.tsx)**: Modal dialog formulir input/edit artikel berita dan unggah cover gambar berita.
- **[FaqModal.tsx](file:///home/dimasarjuna/Documents/sipelak/admin/app/dashboard/components/FaqModal.tsx)**: Modal dialog formulir input/edit pertanyaan dan jawaban FAQ.
- **[AdminModal.tsx](file:///home/dimasarjuna/Documents/sipelak/admin/app/dashboard/components/AdminModal.tsx)**: Modal dialog pendaftaran akun admin baru atau edit detail akun admin.

### D. Utilitas Pendukung (Helpers)
- **[utils.tsx](file:///home/dimasarjuna/Documents/sipelak/admin/app/dashboard/components/utils.tsx)**: Menyimpan fungsi pembantu bersama, yaitu:
  - `getStatusBadge(status)`: Mengembalikan badge HTML ter-styling warna Tailwind sesuai status dokumen ("Verifikasi Berkas" = kuning, "Siap Diambil" = hijau, dsb.).
  - `formatDate(isoString)`: Mengubah string timestamp ISO menjadi penulisan tanggal berformat lokal Indonesia disertai zona waktu Barat (`WIB`).
