import React from 'react';
import { FileText, Eye, MapPin, UserCheck, Phone, Mail, Award } from 'lucide-react';
import type { PengajuanDocument, ServiceItem, FaqItem, NewsItem, ContactInfo, AdminAccount } from '../../lib/db';
import { getStatusBadge } from './utils';

interface OverviewTabProps {
  adminUser: AdminAccount;
  pengajuan: PengajuanDocument[];
  contact: ContactInfo | null;
  services: ServiceItem[];
  faqs: FaqItem[];
  news: NewsItem[];
  setActiveTab: (tab: 'dashboard' | 'pengajuan' | 'services' | 'news' | 'faqs' | 'contact' | 'admins') => void;
  handleOpenDocModal: (doc: PengajuanDocument) => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  adminUser,
  pengajuan,
  contact,
  services,
  faqs,
  news,
  setActiveTab,
  handleOpenDocModal,
}) => {
  // Statistics counters
  const totalCount = pengajuan.length;
  const pendingCount = pengajuan.filter((d) => d.status === 'Verifikasi Berkas').length;
  const processingCount = pengajuan.filter((d) => d.status === 'Sedang Diproses').length;
  const completedCount = pengajuan.filter((d) => d.status === 'Siap Diambil').length;
  const rejectedCount = pengajuan.filter((d) => d.status === 'Ditolak').length;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Title Welcome */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Halo, {adminUser.nama}!</h1>
        <p className="text-slate-500 text-sm mt-1">
          Selamat datang kembali di sistem pengolahan administrasi Kecamatan Cerdas. Berikut ringkasan dokumen hari ini.
        </p>
      </div>

      {/* Summary widgets grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Pengajuan</span>
          <div className="flex items-baseline justify-between mt-4">
            <span className="text-3xl font-extrabold text-slate-900">{totalCount}</span>
            <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded">Berkas</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-amber-200 shadow-sm shadow-amber-500/5 flex flex-col justify-between">
          <span className="text-xs font-semibold text-amber-500 uppercase tracking-wider">Menunggu</span>
          <div className="flex items-baseline justify-between mt-4">
            <span className="text-3xl font-extrabold text-amber-600">{pendingCount}</span>
            <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">Antrean</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-blue-200 shadow-sm shadow-blue-500/5 flex flex-col justify-between">
          <span className="text-xs font-semibold text-blue-500 uppercase tracking-wider">Diproses</span>
          <div className="flex items-baseline justify-between mt-4">
            <span className="text-3xl font-extrabold text-blue-600">{processingCount}</span>
            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">Pengerjaan</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-green-200 shadow-sm shadow-green-500/5 flex flex-col justify-between">
          <span className="text-xs font-semibold text-green-500 uppercase tracking-wider">Selesai</span>
          <div className="flex items-baseline justify-between mt-4">
            <span className="text-3xl font-extrabold text-green-600">{completedCount}</span>
            <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded">Selesai</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-red-200 shadow-sm shadow-red-500/5 flex flex-col justify-between col-span-2 lg:col-span-1">
          <span className="text-xs font-semibold text-red-500 uppercase tracking-wider">Ditolak</span>
          <div className="flex items-baseline justify-between mt-4">
            <span className="text-3xl font-extrabold text-red-600">{rejectedCount}</span>
            <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">Ditolak</span>
          </div>
        </div>
      </div>

      {/* Secondary widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Submissions / Quick Links based on role */}
        {adminUser.role !== 'Petugas Pelayanan' ? (
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden lg:col-span-2">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Pengajuan Terbaru</h3>
              <button
                onClick={() => setActiveTab('pengajuan')}
                className="text-xs font-bold text-blue-600 hover:text-blue-700"
              >
                Lihat Semua &rarr;
              </button>
            </div>
            <div className="divide-y divide-slate-100 overflow-x-auto">
              {pengajuan.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-sm">Belum ada pengajuan masuk.</div>
              ) : (
                pengajuan.slice(0, 5).map((doc) => (
                  <div
                    key={doc.id}
                    className="p-4 px-6 flex items-center justify-between hover:bg-slate-50 transition duration-150"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                        <FileText size={18} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm text-slate-800 truncate">{doc.nama}</h4>
                          <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.2 rounded shrink-0">
                            {doc.code}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5 truncate">{doc.service_title}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      {getStatusBadge(doc.status)}
                      <button
                        onClick={() => handleOpenDocModal(doc)}
                        className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition duration-150"
                      >
                        <Eye size={16} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 lg:col-span-2 space-y-6 text-left">
            <div>
              <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-3">Kelola Informasi Publik</h3>
              <p className="text-sm text-slate-500 mt-2">
                Sebagai Petugas Pelayanan, Anda memiliki wewenang penuh untuk mempublikasikan dan memperbarui informasi pelayanan kecamatan untuk warga.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button
                onClick={() => setActiveTab('services')}
                className="flex flex-col items-center justify-center p-5 rounded-xl bg-slate-50 border border-slate-200 hover:bg-blue-50 hover:border-blue-300 group transition text-center"
              >
                <span className="text-2xl font-extrabold text-blue-600 group-hover:scale-110 transition">{services.length}</span>
                <span className="text-xs font-bold text-slate-600 mt-1">Jenis Layanan</span>
                <span className="text-[10px] text-slate-400 mt-0.5">Edit Syarat & Dokumen</span>
              </button>
              <button
                onClick={() => setActiveTab('news')}
                className="flex flex-col items-center justify-center p-5 rounded-xl bg-slate-50 border border-slate-200 hover:bg-blue-50 hover:border-blue-300 group transition text-center"
              >
                <span className="text-2xl font-extrabold text-blue-600 group-hover:scale-110 transition">{news.length}</span>
                <span className="text-xs font-bold text-slate-600 mt-1">Berita & Info</span>
                <span className="text-[10px] text-slate-400 mt-0.5">Tulis Pengumuman</span>
              </button>
              <button
                onClick={() => setActiveTab('faqs')}
                className="flex flex-col items-center justify-center p-5 rounded-xl bg-slate-50 border border-slate-200 hover:bg-blue-50 hover:border-blue-300 group transition text-center"
              >
                <span className="text-2xl font-extrabold text-blue-600 group-hover:scale-110 transition">{faqs.length}</span>
                <span className="text-xs font-bold text-slate-600 mt-1">FAQ</span>
                <span className="text-[10px] text-slate-400 mt-0.5">Tanya Jawab Warga</span>
              </button>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-slate-700">Profil & Kontak Kecamatan</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Kelola nomor telepon instansi, alamat, dan pejabat Camat.</p>
              </div>
              <button
                onClick={() => setActiveTab('contact')}
                className="text-xs font-bold text-blue-600 hover:text-blue-700 bg-white border border-slate-200 px-3 py-1.5 rounded-lg hover:shadow-sm transition"
              >
                Atur Profil
              </button>
            </div>
          </div>
        )}

        {/* Quick Stats & District Profile Summary */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-3">Profil Kecamatan</h3>
            {contact && (
              <div className="space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-slate-400 text-xs uppercase tracking-wider">Alamat Kantor</h5>
                    <p className="text-slate-600 font-medium leading-relaxed mt-0.5">{contact.alamat}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <UserCheck size={18} className="text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-slate-400 text-xs uppercase tracking-wider">Camat Resmi</h5>
                    <p className="text-slate-800 font-bold mt-0.5">{contact.camat_nama}</p>
                    <p className="text-xs text-slate-400 font-medium">NIP: {contact.camat_nip}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-slate-400 shrink-0" />
                  <div>
                    <span className="text-slate-600 font-medium">{contact.phone}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-slate-400 shrink-0" />
                  <div>
                    <span className="text-slate-600 font-medium truncate block max-w-[200px]">{contact.email}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* CRUD items quick indicators */}
          <div className="bg-slate-900 text-slate-400 p-5 rounded-xl border border-slate-800 flex items-center justify-between shadow-sm">
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Informasi Publik</h4>
              <div className="flex gap-4 text-xs font-bold text-white mt-1">
                <span>{services.length} Layanan</span>
                <span>&bull;</span>
                <span>{faqs.length} FAQ</span>
                <span>&bull;</span>
                <span>{news.length} Berita</span>
              </div>
            </div>
            <img src="/logo_smg.png" alt="SIPELAK Logo" className="h-8 w-8 object-contain" />
          </div>
        </div>
      </div>
    </div>
  );
};
