# 🏛️ SIPELAK Admin - Sistem Informasi Pelayanan Administrasi Kecamatan

Selamat datang di repositori **SIPELAK Admin**, portal panel kontrol administrasi digital untuk kecamatan cerdas. Aplikasi ini dibangun di atas framework **Next.js** modern dengan menggunakan simulasi basis data lokal berbasis berkas JSON untuk mempermudah pengembangan, demonstrasi, dan deployment mandiri.

## 📋 Daftar Isi

1. [Pendahuluan](#-pendahuluan)
2. [Teknologi Utama (Tech Stack)](#-teknologi-utama-tech-stack)
3. [Struktur Folder Proyek](#-struktur-folder-proyek)
4. [Skema Basis Data (Database Schema)](#-skema-basis-data-database-schema)
5. [Daftar Endpoint API Mock (API Reference)](#-daftar-endpoint-api-mock-api-reference)
6. [Alur Kerja Utama Aplikasi (Application Flow)](#-alur-kerja-utama-aplikasi-application-flow)
7. [Panduan Instalasi & Menjalankan Aplikasi](#-panduan-instalasi--menjalankan-aplikasi)
8. [Peran Pengguna (Admin Roles)](#-peran-pengguna-admin-roles)

---

## 🌟 Pendahuluan

**SIPELAK** (Sistem Informasi Pelayanan Administrasi Kecamatan) adalah aplikasi yang dirancang khusus untuk memfasilitasi urusan administrasi warga tingkat kecamatan secara digital, cepat, transparan, dan efisien.

Aplikasi **SIPELAK Admin** ini bertindak sebagai portal internal bagi para petugas pelayanan, verifikator, dan administrator tingkat kecamatan untuk mengelola berbagai pengajuan dokumen kependudukan (KTP, KK, KIA, SKTM, SKU, dll.), memperbarui informasi layanan, membuat pengumuman/berita kecamatan, mengelola daftar FAQ, serta mengatur profil administrasi kecamatan.

---

## 🛠️ Teknologi Utama (Tech Stack)

Aplikasi ini menggunakan teknologi web mutakhir untuk performa dan kenyamanan pengembangan yang optimal:

- **Framework**: [Next.js v16.2.10](https://nextjs.org/) (dengan router App Directory).
- **Library UI**: [React v19.2.4](https://react.dev/).
- **Styling**: [Tailwind CSS v4.0](https://tailwindcss.com/) (menggunakan `@tailwindcss/postcss` untuk performa kompilasi instan).
- **Bahasa**: [TypeScript v5.x](https://www.typescriptlang.org/) untuk keamanan tipe data (type-safety).
- **Ikonografi**: [Lucide React](https://lucide.dev/) untuk visualisasi UI yang elegan dan seragam.
- **Basis Data Mock**: Berkas JSON lokal (`db.json`) dengan antarmuka I/O tersinkronisasi di server Next.js ([db.ts](file:///home/dimasarjuna/Documents/sipelak/admin/app/lib/db.ts)).

---

## 📁 Struktur Folder Proyek

Berikut adalah struktur berkas utama dari proyek SIPELAK Admin:

```bash
admin/
├── app/                         # Direktori utama Next.js App Router
│   ├── api/                     # Endpoint API backend mock
│   │   └── mock/
│   │       └── [...slug]/
│   │           └── route.ts     # Route handler dinamis untuk API CRUD
│   ├── dashboard/               # Halaman Panel Kontrol Admin Utama
│   │   └── page.tsx             # Halaman Dashboard yang mencakup seluruh tab manajemen
│   ├── lib/                     # Utilitas pendukung
│   │   └── db.ts                # Handler database JSON, tipe data, & inisialisasi awal
│   ├── login/                   # Halaman masuk Administrator
│   │   └── page.tsx             # Form masuk berbasis session lokal
│   ├── favicon.ico              # Ikon browser
│   ├── globals.css              # Styling global & impor Tailwind CSS v4
│   ├── layout.tsx               # Layout dasar aplikasi (HTML, Font, Metadata)
│   └── page.tsx                 # Root redirector (mengecek auth local storage)
├── public/                      # Asset statis (SVG, Gambar)
├── db.json                      # Berkas fisik basis data mock (dibuat otomatis jika belum ada)
├── package.json                 # Berkas konfigurasi dependencies & script NPM
├── tsconfig.json                # Konfigurasi TypeScript compiler
└── next.config.ts               # Konfigurasi Next.js
```

---

## 🗄️ Skema Basis Data (Database Schema)

Seluruh tipe data didefinisikan secara eksplisit di berkas [app/lib/db.ts](file:///home/dimasarjuna/Documents/sipelak/admin/app/lib/db.ts). Basis data menggunakan berkas fisik [db.json](file:///home/dimasarjuna/Documents/sipelak/admin/db.json) sebagai penyimpanan persistence lokal.

### 1. Profil Pengguna (`UserProfile`)
Menyimpan informasi warga terdaftar yang melakukan pengajuan dokumen:
```typescript
interface UserProfile {
  id: string;
  email: string;
  nama_lengkap: string;
  nik: string;
  phone: string;
  created_at: string;
}
```

### 2. Dokumen Pengajuan (`PengajuanDocument`)
Menyimpan berkas permohonan layanan yang diajukan oleh warga:
```typescript
interface PengajuanDocument {
  id: string;
  code: string;           // Kode pelacakan unik (contoh: SPLK-XXXXX)
  user_id: string;
  nik: string;
  nama: string;
  service_type: string;   // Kategori layanan (contoh: ktp, kk, sktm)
  service_title: string;  // Nama layanan lengkap
  phone: string;
  email: string;
  alamat: string;
  rt: string;
  rw: string;
  status: 'Verifikasi Berkas' | 'Sedang Diproses' | 'Siap Diambil' | 'Ditolak';
  status_detail: string;  // Penjelasan detail status untuk warga
  created_at: string;
  document_url?: string;
  verified_at?: string;
  document_name?: string;
}
```

### 3. Daftar Layanan (`ServiceItem`)
Menyimpan jenis pelayanan administrasi yang disediakan kecamatan beserta persyaratannya:
```typescript
interface ServiceItem {
  id: string;             // ID Unik (contoh: ktp, kk, sktm, kia)
  title: string;          // Nama Pelayanan
  description: string;    // Penjelasan singkat layanan
  requirements: string[]; // Daftar berkas persyaratan yang harus diunggah
}
```

### 4. Berita & Pengumuman (`NewsItem`)
Menyimpan kabar terbaru, artikel, dan pengumuman untuk ditampilkan kepada publik:
```typescript
interface NewsItem {
  id: string;
  title: string;
  category: 'Layanan' | 'Pengumuman' | 'Kegiatan';
  content: string;
  created_at: string;
  image_url?: string;
}
```

### 5. FAQ (`FaqItem`)
Pertanyaan yang sering diajukan untuk mempermudah warga memahami sistem:
```typescript
interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
```

### 6. Kontak & Info Kecamatan (`ContactInfo`)
Menyimpan profil pimpinan kecamatan (Camat) dan alamat dinas resmi:
```typescript
interface ContactInfo {
  phone: string;
  email: string;
  alamat: string;
  camat_nama: string;
  camat_nip: string;
}
```

### 7. Akun Admin (`AdminAccount`)
Data kredensial administrator pengelola panel kontrol:
```typescript
interface AdminAccount {
  id: string;
  email: string;
  username: string;
  nama: string;
  role: 'Super Admin' | 'Verifikator' | 'Petugas Pelayanan';
  password?: string; // Disembunyikan saat fetch eksternal
  created_at: string;
}
```

---

## 🌐 Daftar Endpoint API Mock (API Reference)

Aplikasi menggunakan Route Handler Next.js dinamis (Catch-all route) di [app/api/mock/[...slug]/route.ts](file:///home/dimasarjuna/Documents/sipelak/admin/app/api/mock/%5B...slug%5D/route.ts). Route ini merespons permintaan CRUD dari antarmuka admin dan mendukung integrasi CORS penuh untuk client web eksternal (misalnya aplikasi portal warga).

| No | Endpoint | Metode | Deskripsi |
|---|---|---|---|
| 1 | `/api/mock/auth/admin-login` | `POST` | Autentikasi masuk untuk akun administrator |
| 2 | `/api/mock/auth/signin` | `POST` | Autentikasi masuk untuk akun warga |
| 3 | `/api/mock/auth/signup` | `POST` | Pendaftaran akun warga baru (validasi keunikan NIK/Email) |
| 4 | `/api/mock/pengajuan` | `GET` | Mendapatkan seluruh daftar pengajuan dokumen warga |
| 5 | `/api/mock/pengajuan` | `POST` | Membuat draf pengajuan dokumen baru |
| 6 | `/api/mock/pengajuan/[id]` | `PUT` | Memperbarui status & detail progres pengajuan |
| 7 | `/api/mock/pengajuan/user/[userId]` | `GET` | Mendapatkan daftar pengajuan milik satu pengguna tertentu |
| 8 | `/api/mock/pengajuan/code/[code]` | `GET` | Mendapatkan status pengajuan berdasarkan kode pelacakan |
| 9 | `/api/mock/services` | `GET` | Mendapatkan seluruh daftar pelayanan kecamatan |
| 10 | `/api/mock/services` | `POST` | Menambahkan jenis pelayanan baru |
| 11 | `/api/mock/services/[id]` | `PUT` | Mengedit deskripsi & syarat pelayanan |
| 12 | `/api/mock/services/[id]` | `DELETE` | Menghapus jenis pelayanan |
| 13 | `/api/mock/news` | `GET` | Mendapatkan seluruh berita & pengumuman kecamatan |
| 14 | `/api/mock/news` | `POST` | Menulis berita/pengumuman baru |
| 15 | `/api/mock/news/[id]` | `PUT` | Mengedit konten berita |
| 16 | `/api/mock/news/[id]` | `DELETE` | Menghapus berita |
| 17 | `/api/mock/faqs` | `GET`/`POST` | Mendapatkan / Menambahkan daftar FAQ baru |
| 18 | `/api/mock/faqs/[id]` | `PUT`/`DELETE`| Mengedit / Menghapus FAQ tertentu |
| 19 | `/api/mock/contact` | `GET`/`PUT` | Mendapatkan / Mengupdate kontak kecamatan & profil Camat |
| 20 | `/api/mock/admins` | `GET`/`POST` | Mendapatkan daftar admin / Menambah admin baru |
| 21 | `/api/mock/admins/[id]` | `PUT`/`DELETE`| Mengedit data admin / Menghapus akun admin |

---

## 🔄 Alur Kerja Utama Aplikasi (Application Flow)

### 1. Alur Autentikasi Sederhana
- Pengguna mengakses halaman utama `/`.
- Komponen [app/page.tsx](file:///home/dimasarjuna/Documents/sipelak/admin/app/page.tsx) memeriksa keberadaan kunci `sipelak_admin_user` di dalam `localStorage`.
- Jika **ada**, pengguna otomatis diarahkan ke halaman `/dashboard`.
- Jika **tidak ada**, pengguna diarahkan ke `/login`.
- Pada halaman `/login`, form mengirim request `POST` ke `/api/mock/auth/admin-login`. Jika berhasil, detail profil disimpan di `localStorage` dan session dimulai.

### 2. Pengelolaan Pengajuan Dokumen
- Petugas admin membuka tab **Pengajuan**.
- Mereka dapat mencari pengajuan berdasarkan Nama Warga atau Kode Tracking (`SPLK-XXXXX`).
- Admin dapat melakukan filter berdasarkan status pengajuan.
- Ketika salah satu pengajuan dipilih, modal pratinjau data terbuka. Admin dapat mengubah status pengajuan warga dengan opsi:
  - **Verifikasi Berkas**: Status awal pemeriksaan.
  - **Sedang Diproses**: Berkas lengkap, sedang diproses di internal/tanda tangan Camat.
  - **Siap Diambil**: Dokumen selesai. Sistem mencatat tanggal verifikasi selesai (`verified_at`).
  - **Ditolak**: Pengajuan ditolak dengan alasan detail agar warga dapat mengunggah ulang berkas.

### 3. Pengelolaan Dinamis Layanan & Konten
- Perubahan pada tab **Layanan (Services)**, **Berita (News)**, **FAQ**, **Kontak**, maupun **Admin** secara real-time akan memicu request API `POST`/`PUT`/`DELETE` ke backend mock.
- Handler API akan memuat isi data terbaru dari `db.json`, memanipulasi array di memori, dan menyimpannya kembali ke berkas `db.json` dengan metode sinkronisasi yang aman.

---

## 🚀 Panduan Instalasi & Menjalankan Aplikasi

Ikuti langkah-langkah di bawah ini untuk menjalankan portal admin lokal di komputer Anda:

### 📋 Prasyarat
- **Node.js** (Versi 18.x atau yang lebih baru sangat direkomendasikan).
- **NPM** atau **Yarn** atau **PNPM** sebagai package manager.

### 🛠️ Langkah-langkah Penginstalan

1. **Unduh Dependencies**
   Masuk ke direktori admin, kemudian jalankan instalasi paket-paket dependensi:
   ```bash
   npm install
   ```

2. **Jalankan Development Server**
   Mulai server pengembangan Next.js lokal:
   ```bash
   npm run dev
   ```
   Aplikasi akan berjalan secara otomatis di portal [http://localhost:3000](http://localhost:3000).

3. **Autentikasi Akun Bawaan (Default Account)**
   Untuk masuk ke dalam dashboard admin pertama kali, gunakan akun default berikut yang tersimpan di skema basis data awal:
   - **Username / Email**: `admin@sipelak.go.id` atau `admin`
   - **Password**: `admin123`

4. **Kompilasi Produksi (Production Build)**
   Untuk membangun aplikasi siap pakai dalam lingkungan produksi:
   ```bash
   npm run build
   npm start
   ```

---

## 🛡️ Peran Pengguna (Admin Roles)

Aplikasi membagi hak akses ke dalam tiga kategori peran (roles) utama yang membedakan otoritas pengelolaan data:
1. **Super Admin**: Memiliki hak penuh untuk mengelola semua data, termasuk menambah/mengedit/menghapus akun admin lainnya di tab "Admin".
2. **Verifikator**: Berfokus pada pemeriksaan pengajuan dokumen dari warga dan mengubah status kelayakan berkas.
3. **Petugas Pelayanan**: Memiliki akses operasional untuk melayani administrasi warga sehari-hari dan memperbarui informasi publik (Berita, FAQ, Kontak).
