import fs from 'fs';
import path from 'path';

// Define the absolute path to db.json in the admin workspace
const DB_PATH = path.join(process.cwd(), 'db.json');

export interface UserProfile {
  id: string;
  email: string;
  nama_lengkap: string;
  nik: string;
  phone: string;
  created_at: string;
}

export interface PengajuanDocument {
  id: string;
  code: string;
  user_id: string;
  nik: string;
  nama: string;
  service_type: string;
  service_title: string;
  phone: string;
  email: string;
  alamat: string;
  rt: string;
  rw: string;
  status: 'Verifikasi Berkas' | 'Sedang Diproses' | 'Siap Diambil' | 'Ditolak';
  status_detail: string;
  created_at: string;
  document_url?: string;
  verified_at?: string;
  document_name?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  requirements: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: 'Layanan' | 'Pengumuman' | 'Kegiatan';
  content: string;
  created_at: string;
  image_url?: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  alamat: string;
  camat_nama: string;
  camat_nip: string;
}

export interface StatistikItem {
  id: number;
  value: string;
  label: string;
  description: string;
  color_class: string;
}

export interface AlurItem {
  id: number;
  step_number: string;
  title: string;
  description: string;
  icon_name: string;
}

export interface AdminAccount {
  id: string;
  email: string;
  username: string;
  nama: string;
  role: 'Super Admin' | 'Verifikator' | 'Petugas Pelayanan';
  password: string; // Stored simply for mock/dev auth
  created_at: string;
}

export interface DatabaseSchema {
  profiles: UserProfile[];
  pengajuan: PengajuanDocument[];
  services: ServiceItem[];
  faqs: FaqItem[];
  news: NewsItem[];
  contact: ContactInfo;
  admins: AdminAccount[];
  statistik: StatistikItem[];
  alur: AlurItem[];
}

const DEFAULT_DB: DatabaseSchema = {
  profiles: [
    {
      id: 'mock-user-1',
      email: 'budi@gmail.com',
      nama_lengkap: 'Budi Santoso',
      nik: '3273012345670001',
      phone: '08123456789',
      created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 'mock-user-2',
      email: 'joko@gmail.com',
      nama_lengkap: 'Joko Susilo',
      nik: '3273011122330003',
      phone: '08112233445',
      created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
    }
  ],
  pengajuan: [
    {
      id: '1',
      code: 'SPLK-98234',
      user_id: 'mock-user-1',
      nik: '3273012345670001',
      nama: 'Budi Santoso',
      service_type: 'ktp',
      service_title: 'Kartu Tanda Penduduk (KTP-el)',
      phone: '08123456789',
      email: 'budi@gmail.com',
      alamat: 'Jl. Merdeka No. 12',
      rt: '003',
      rw: '004',
      status: 'Siap Diambil',
      status_detail: 'KTP-el fisik Anda telah selesai dicetak. Silakan datang ke kantor kecamatan dan mengambilnya di loket pelayanan Nomor 3 dengan membawa Kartu Keluarga (KK) asli.',
      created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      verified_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: '2',
      code: 'SPLK-12403',
      user_id: 'mock-user-1',
      nik: '3273017654320002',
      nama: 'Siti Aminah',
      service_type: 'kk',
      service_title: 'Kartu Keluarga (KK)',
      phone: '08987654321',
      email: 'siti@gmail.com',
      alamat: 'Jl. Melati No. 45',
      rt: '002',
      rw: '001',
      status: 'Sedang Diproses',
      status_detail: 'Berkas Kartu Keluarga Anda telah diverifikasi lengkap. Saat ini sedang dalam proses penerbitan Tanda Tangan Elektronik (TTE) resmi Camat.',
      created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: '3',
      code: 'SPLK-87291',
      user_id: 'mock-user-2',
      nik: '3273011122330003',
      nama: 'Joko Susilo',
      service_type: 'sktm',
      service_title: 'Surat Keterangan Tidak Mampu (SKTM)',
      phone: '08112233445',
      email: 'joko@gmail.com',
      alamat: 'Jl. Anggrek No. 8',
      rt: '001',
      rw: '002',
      status: 'Ditolak',
      status_detail: 'Pengajuan ditolak karena surat pernyataan miskin tidak ditandatangani RT/RW setempat. Silakan ajukan ulang dengan berkas bertanda tangan lengkap.',
      created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
    }
  ],
  services: [
    {
      id: 'ktp',
      title: 'Kartu Tanda Penduduk (KTP-el)',
      description: 'Pengajuan KTP-el baru (pemula usia 17 tahun) maupun penggantian KTP yang rusak atau hilang.',
      requirements: [
        'Berusia minimal 17 tahun atau sudah menikah',
        'Fotokopi Kartu Keluarga (KK) terbaru',
        'Surat Pengantar dari RT/RW setempat',
        'Surat Keterangan Kehilangan dari Kepolisian (khusus jika KTP hilang)',
        'KTP lama yang rusak (khusus jika KTP rusak)'
      ]
    },
    {
      id: 'kk',
      title: 'Kartu Keluarga (KK)',
      description: 'Pengurusan Kartu Keluarga baru, perubahan data anggota keluarga, atau pemecahan KK.',
      requirements: [
        'Surat Pengantar RT/RW',
        'Kartu Keluarga (KK) asli yang lama',
        'Fotokopi Akta Nikah / Buku Nikah bagi yang baru menikah',
        'Fotokopi Akta Kelahiran (untuk penambahan anggota keluarga baru)',
        'Surat Keterangan Pindah (jika ada anggota keluarga yang pindah masuk)'
      ]
    },
    {
      id: 'kia',
      title: 'Kartu Identitas Anak (KIA)',
      description: 'Penerbitan kartu identitas resmi bagi anak di bawah usia 17 tahun untuk akses fasilitas publik.',
      requirements: [
        'Fotokopi Akta Kelahiran Anak',
        'Fotokopi Kartu Keluarga (KK) orang tua',
        'Fotokopi KTP kedua orang tua / wali',
        'Pas foto anak ukuran 2x3 berwarna sebanyak 2 lembar (bagi anak usia di atas 5 tahun)'
      ]
    },
    {
      id: 'skp',
      title: 'Surat Keterangan Pindah (SKP)',
      description: 'Pengurusan surat kepindahan domisili penduduk ke luar daerah/kecamatan.',
      requirements: [
        'Surat Pengantar RT/RW',
        'Kartu Keluarga (KK) asli dan fotokopi',
        'KTP-el asli dan fotokopi',
        'Alamat tujuan pindah yang lengkap (RT/RW, Desa/Kelurahan, Kecamatan, Kota/Kabupaten, Provinsi)',
        'Pas foto terbaru ukuran 3x4 sebanyak 3 lembar'
      ]
    },
    {
      id: 'sktm',
      title: 'Surat Keterangan Tidak Mampu (SKTM)',
      description: 'Surat keterangan untuk keringanan biaya pendidikan, pelayanan kesehatan, atau bantuan sosial.',
      requirements: [
        'Surat Pengantar RT/RW',
        'Fotokopi KTP dan Kartu Keluarga (KK) pemohon',
        'Surat Pernyataan Miskin yang ditandatangani oleh RT/RW di atas materai Rp10.000',
        'Fotokopi Kartu Indonesia Sehat (KIS) / BPJS (jika ada)',
        'Foto rumah tampak depan'
      ]
    },
    {
      id: 'sku',
      title: 'Surat Keterangan Usaha (SKU)',
      description: 'Pemberian surat keterangan legalitas usaha mikro/kecil untuk syarat pengajuan kredit atau kemitraan.',
      requirements: [
        'Surat Pengantar RT/RW',
        'Fotokopi KTP-el pengusaha',
        'Fotokopi Kartu Keluarga (KK)',
        'Surat Pernyataan Kepemilikan Usaha dari yang bersangkutan',
        'Foto kegiatan / lokasi usaha secara jelas'
      ]
    },
    {
      id: 'nikah',
      title: 'Surat Pengantar Nikah (N1-N4)',
      description: 'Pengurusan berkas administrasi dan surat pengantar pengantar nikah ke KUA.',
      requirements: [
        'Surat Pengantar RT/RW',
        'Fotokopi KTP-el calon pengantin laki-laki & perempuan',
        'Fotokopi Kartu Keluarga (KK) calon pengantin',
        'Fotokopi Akta Kelahiran calon pengantin',
        'Pas foto latar belakang biru (2x3 sebanyak 4 lembar, 4x6 sebanyak 2 lembar)'
      ]
    },
    {
      id: 'skck',
      title: 'Surat Pengantar SKCK',
      description: 'Surat rekomendasi kecamatan untuk pengajuan SKCK di Kepolisian Sektor (Polsek) setempat.',
      requirements: [
        'Surat Pengantar RT/RW',
        'Fotokopi KTP-el pemohon',
        'Fotokopi Kartu Keluarga (KK)',
        'Fotokopi Akta Kelahiran atau Ijazah Terakhir',
        'Pas foto berwarna ukuran 4x6 sebanyak 2 lembar'
      ]
    }
  ],
  faqs: [
    {
      id: 'faq-1',
      question: 'Apakah pelayanan administrasi SIPELAK dipungut biaya?',
      answer: 'Tidak sama sekali. Semua jenis pelayanan administrasi kependudukan yang dilakukan melalui sistem SIPELAK adalah 100% gratis atau Rp0 (tanpa biaya apapun), sebagai komitmen kami memberantas pungli.'
    },
    {
      id: 'faq-2',
      question: 'Berapa lama waktu yang dibutuhkan hingga dokumen selesai?',
      answer: 'Rata-rata proses verifikasi dan penyelesaian berkas berlangsung selama 1x24 jam hari kerja sejak berkas Anda diunggah dengan lengkap. Anda akan menerima notifikasi status pengajuan Anda secara berkala.'
    },
    {
      id: 'faq-3',
      question: 'Bagaimana cara memantau status pengajuan dokumen saya?',
      answer: 'Anda dapat memantau status secara langsung melalui fitur "Lacak Status Pengajuan" di halaman Beranda. Cukup masukkan Kode Pengajuan (misalnya: SPLK-XXXXX) yang Anda dapatkan sesaat setelah mengirim formulir.'
    },
    {
      id: 'faq-4',
      question: 'Apakah saya masih perlu datang ke kantor kecamatan?',
      answer: 'Untuk beberapa dokumen yang sudah menggunakan Tanda Tangan Elektronik (TTE) resmi seperti KK atau SKTM, Anda dapat mengunduh dan mencetaknya sendiri di rumah. Namun, untuk berkas fisik seperti KTP-el asli atau kartu KIA, Anda harus datang mengambilnya ke kantor kecamatan dengan menunjukkan Kode Pengajuan.'
    },
    {
      id: 'faq-5',
      question: 'Apa yang harus dilakukan jika pengajuan saya ditolak?',
      answer: 'Jika pengajuan ditolak, Anda akan menerima keterangan atau alasan penolakan secara transparan (misalnya: foto dokumen buram atau KK kedaluwarsa). Anda dipersilakan melakukan pengajuan ulang dengan memperbaiki dokumen sesuai instruksi petugas.'
    },
    {
      id: 'faq-6',
      question: 'Bagaimana cara menghubungi petugas jika ada kendala?',
      answer: 'Anda dapat menghubungi layanan pengaduan dan bantuan kami melalui nomor WhatsApp resmi kecamatan atau mengunjungi bagian Layanan Pelanggan di kantor kecamatan yang detail kontaknya tercantum di bagian bawah website ini.'
    }
  ],
  news: [
    {
      id: 'news-1',
      title: 'Pelayanan KTP Digital (IKD) Mulai Diterapkan di Kecamatan Cerdas',
      category: 'Layanan',
      content: 'Mulai Juli 2026, seluruh warga Kecamatan Cerdas sudah dapat mengaktifkan Identitas Kependudukan Digital (IKD) melalui loket pelayanan nomor 2 di Kantor Kecamatan. Cukup membawa KTP-el fisik dan HP Android/iOS untuk proses verifikasi wajah dan email. IKD mempermudah warga dalam bertransaksi pelayanan publik tanpa perlu lagi memfotokopi fisik KTP.',
      created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 'news-2',
      title: 'Jadwal Pelayanan Keliling Pekan Ini di Desa Cerdas Jaya',
      category: 'Pengumuman',
      content: 'Untuk mempermudah warga desa yang terpencil, Kantor Kecamatan Cerdas menyelenggarakan program "SIPELAK Keliling Jemput Bola" di Aula Desa Cerdas Jaya pada hari Rabu, 15 Juli 2026. Pelayanan dibuka pukul 09.00 - 13.00 WIB untuk perekaman KTP-el pemula, perbaikan KK, dan cetak KIA. Harap membawa dokumen asli dan fotokopi lengkap.',
      created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
    }
  ],
  contact: {
    phone: '08123456789',
    email: 'kecamatan.cerdas@sipelak.go.id',
    alamat: 'Jl. Raya Pembangunan No. 45, Komplek Perkantoran Terpadu, Kode Pos 14045',
    camat_nama: 'Drs. H. ADITYA NUGRAHA, M.Si.',
    camat_nip: '19780512 200501 1 002'
  },
  admins: [
    {
      id: 'admin-1',
      email: 'admin@sipelak.go.id',
      username: 'admin',
      nama: 'Admin Utama',
      role: 'Super Admin',
      password: 'admin123',
      created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 'admin-2',
      email: 'verifikator@sipelak.go.id',
      username: 'verifikator',
      nama: 'Petugas Verifikasi',
      role: 'Verifikator',
      password: 'verifikator123',
      created_at: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 'admin-3',
      email: 'pelayanan@sipelak.go.id',
      username: 'pelayanan',
      nama: 'Petugas Pelayanan',
      role: 'Petugas Pelayanan',
      password: 'pelayanan123',
      created_at: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString()
    }
  ],
  statistik: [
    {
      id: 1,
      value: '14,825',
      label: 'Total Pengajuan',
      description: 'Dokumen masuk terhitung sejak awal tahun',
      color_class: 'blue'
    },
    {
      id: 2,
      value: '14,562',
      label: 'Selesai Diproses',
      description: 'Dokumen berhasil diterbitkan & diserahkan',
      color_class: 'green'
    },
    {
      id: 3,
      value: '24 Jam',
      label: 'Rata-rata Waktu Proses',
      description: 'Lebih cepat dibanding pengurusan konvensional',
      color_class: 'yellow'
    },
    {
      id: 4,
      value: '98.6%',
      label: 'Kepuasan Warga (IKM)',
      description: 'Berdasarkan survei kepuasan pelayanan online',
      color_class: 'teal'
    }
  ],
  alur: [
    {
      id: 1,
      step_number: '01',
      title: 'Pilih Layanan',
      description: 'Tentukan jenis administrasi yang Anda butuhkan, baca persyaratannya, lalu klik tombol Ajukan Sekarang.',
      icon_name: 'Search'
    },
    {
      id: 2,
      step_number: '02',
      title: 'Isi Data & Unggah',
      description: 'Lengkapi formulir online dengan data diri Anda yang valid, dan unggah foto/scan dokumen persyaratan yang diminta.',
      icon_name: 'Edit3'
    },
    {
      id: 3,
      step_number: '03',
      title: 'Verifikasi Petugas',
      description: 'Petugas kecamatan akan memverifikasi berkas Anda secara online. Jika ada kekurangan, Anda akan langsung dihubungi.',
      icon_name: 'ShieldAlert'
    },
    {
      id: 4,
      step_number: '04',
      title: 'Selesai & Ambil',
      description: 'Setelah dokumen selesai diproses, Anda akan menerima notifikasi untuk mengunduh dokumen atau mengambilnya di kantor.',
      icon_name: 'CheckCircle2'
    }
  ]
};

// Thread-safe read/write using sync methods for simplicity in local mock db
export function getDb(): DatabaseSchema {
  try {
    if (!fs.existsSync(DB_PATH)) {
      saveDb(DEFAULT_DB);
      return DEFAULT_DB;
    }
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    
    // Self-healing: if new fields are missing, populate them with defaults
    let modified = false;
    if (!parsed.statistik) {
      parsed.statistik = DEFAULT_DB.statistik;
      modified = true;
    }
    if (!parsed.alur) {
      parsed.alur = DEFAULT_DB.alur;
      modified = true;
    }
    if (modified) {
      saveDb(parsed);
    }
    
    return parsed;
  } catch (err) {
    console.error("Error reading database file, returning default schema:", err);
    return DEFAULT_DB;
  }
}

export function saveDb(data: DatabaseSchema): void {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error("Error writing to database file:", err);
  }
}
