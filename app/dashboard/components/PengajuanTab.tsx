import React, { useState } from 'react';
import { Search, Eye } from 'lucide-react';
import type { PengajuanDocument } from '../../lib/db';
import { getStatusBadge, formatDate } from './utils';

interface PengajuanTabProps {
  pengajuan: PengajuanDocument[];
  handleOpenDocModal: (doc: PengajuanDocument) => void;
}

export const PengajuanTab: React.FC<PengajuanTabProps> = ({
  pengajuan,
  handleOpenDocModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'Verifikasi Berkas' | 'Sedang Diproses' | 'Siap Diambil' | 'Ditolak'
  >('all');

  // Filter & Search Logic for Submissions Table
  const filteredSubmissions = pengajuan.filter((doc) => {
    const matchesSearch =
      doc.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.nik.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.code.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || doc.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Sort submissions by creation time descending (latest first)
  filteredSubmissions.sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  // Statistics counters
  const totalCount = pengajuan.length;
  const pendingCount = pengajuan.filter((d) => d.status === 'Verifikasi Berkas').length;
  const processingCount = pengajuan.filter((d) => d.status === 'Sedang Diproses').length;
  const completedCount = pengajuan.filter((d) => d.status === 'Siap Diambil').length;
  const rejectedCount = pengajuan.filter((d) => d.status === 'Ditolak').length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Panel Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Daftar Pengajuan Warga</h1>
          <p className="text-sm text-slate-500 mt-1">
            Kelola permohonan berkas kependudukan warga secara real time.
          </p>
        </div>
      </div>

      {/* Filter Toolbar & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        {/* Search Bar */}
        <div className="relative max-w-sm w-full">
          <Search size={18} className="absolute top-1/2 left-3 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Cari NAMA, NIK, atau KODE..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-slate-200 py-2 pr-4 pl-10 text-xs font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Status filter tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
          <button
            onClick={() => setStatusFilter('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition shrink-0 ${
              statusFilter === 'all'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 bg-slate-100 hover:bg-slate-200'
            }`}
          >
            Semua ({totalCount})
          </button>
          <button
            onClick={() => setStatusFilter('Verifikasi Berkas')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition shrink-0 ${
              statusFilter === 'Verifikasi Berkas'
                ? 'bg-amber-500 text-slate-900'
                : 'text-amber-700 bg-amber-50 hover:bg-amber-100/70'
            }`}
          >
            Verifikasi ({pendingCount})
          </button>
          <button
            onClick={() => setStatusFilter('Sedang Diproses')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition shrink-0 ${
              statusFilter === 'Sedang Diproses'
                ? 'bg-blue-600 text-white'
                : 'text-blue-700 bg-blue-50 hover:bg-blue-100/70'
            }`}
          >
            Diproses ({processingCount})
          </button>
          <button
            onClick={() => setStatusFilter('Siap Diambil')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition shrink-0 ${
              statusFilter === 'Siap Diambil'
                ? 'bg-green-600 text-white'
                : 'text-green-700 bg-green-50 hover:bg-green-100/70'
            }`}
          >
            Selesai ({completedCount})
          </button>
          <button
            onClick={() => setStatusFilter('Ditolak')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition shrink-0 ${
              statusFilter === 'Ditolak'
                ? 'bg-red-600 text-white'
                : 'text-red-700 bg-red-50 hover:bg-red-100/70'
            }`}
          >
            Ditolak ({rejectedCount})
          </button>
        </div>
      </div>

      {/* Submissions Table card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <th className="px-6 py-4">Kode / Tanggal</th>
                <th className="px-6 py-4">Pemohon</th>
                <th className="px-6 py-4">Layanan</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm font-medium text-slate-700">
              {filteredSubmissions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-10 text-slate-400 font-medium">
                    Tidak ada pengajuan yang sesuai filter.
                  </td>
                </tr>
              ) : (
                filteredSubmissions.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50/50 transition">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">{doc.code}</div>
                      <div className="text-[10px] text-slate-400 font-semibold mt-0.5">
                        {formatDate(doc.created_at)}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">{doc.nama}</div>
                      <div className="text-xs text-slate-400 font-medium mt-0.5">NIK: {doc.nik}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-700">{doc.service_title}</div>
                    </td>
                    <td className="px-6 py-4">{getStatusBadge(doc.status)}</td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleOpenDocModal(doc)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-600 hover:bg-blue-100 hover:text-blue-700 transition"
                      >
                        <Eye size={13} />
                        Verifikasi Berkas
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
