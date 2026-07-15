import React from 'react';
import { X, FileText, Eye } from 'lucide-react';
import type { PengajuanDocument } from '../../lib/db';
import { formatDate } from './utils';

interface DocDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDoc: PengajuanDocument | null;
  docStatus: string;
  docStatusDetail: string;
  setDocStatusDetail: (val: string) => void;
  handleDocStatusChange: (status: string) => void;
  handleUpdateDocStatus: () => void;
  setPreviewFile: (file: { requirement: string; file_name: string; file_url: string } | null) => void;
}

export const DocDetailModal: React.FC<DocDetailModalProps> = ({
  isOpen,
  onClose,
  selectedDoc,
  docStatus,
  docStatusDetail,
  setDocStatusDetail,
  handleDocStatusChange,
  handleUpdateDocStatus,
  setPreviewFile,
}) => {
  if (!isOpen || !selectedDoc) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <div
        className="w-full max-w-2xl max-h-[90vh] flex flex-col bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200 animate-float"
        style={{ animationDuration: '0s' }}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-slate-900 text-base">Verifikasi Pengajuan Berkas</h3>
            <p className="text-slate-400 text-xs mt-0.5">
              Kode Registrasi: <strong>{selectedDoc.code}</strong>
            </p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700">
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-left">
          {/* Applicant Profile */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-1.5">
              Data Identitas Pemohon
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6 text-sm">
              <div>
                <span className="text-slate-400 font-semibold block text-xs">Nama Lengkap</span>
                <span className="font-bold text-slate-800 mt-0.5 block">{selectedDoc.nama}</span>
              </div>
              <div>
                <span className="text-slate-400 font-semibold block text-xs">NIK</span>
                <span className="font-bold text-slate-800 mt-0.5 block">{selectedDoc.nik}</span>
              </div>
              <div>
                <span className="text-slate-400 font-semibold block text-xs">Nomor WhatsApp</span>
                <span className="font-semibold text-slate-800 mt-0.5 block">{selectedDoc.phone}</span>
              </div>
              <div>
                <span className="text-slate-400 font-semibold block text-xs">Alamat Email</span>
                <span className="font-semibold text-slate-800 mt-0.5 block">{selectedDoc.email}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-slate-400 font-semibold block text-xs">Alamat Tinggal</span>
                <span className="font-semibold text-slate-800 mt-0.5 block leading-normal">
                  {selectedDoc.alamat}, RT {selectedDoc.rt} / RW {selectedDoc.rw}
                </span>
              </div>
            </div>
          </div>

          {/* Service Requested */}
          <div className="space-y-3 bg-blue-50/50 p-4 rounded-xl border border-blue-100">
            <h4 className="text-xs font-bold text-blue-800 uppercase tracking-wider">Layanan Yang Diajukan</h4>
            <div className="flex items-center justify-between text-sm">
              <span className="font-bold text-blue-900">{selectedDoc.service_title}</span>
              <span className="text-slate-400 text-xs font-bold">{formatDate(selectedDoc.created_at)}</span>
            </div>
          </div>

          {/* Uploaded Documents Attachment */}
          {(() => {
            const documentsList = (() => {
              const docName = selectedDoc.document_name;
              if (!docName) {
                return [
                  {
                    requirement: 'Berkas Persyaratan',
                    file_name: 'berkas_persyaratan.pdf',
                    file_url: selectedDoc.document_url || '',
                  },
                ];
              }
              if (docName.startsWith('[')) {
                try {
                  const parsed = JSON.parse(docName);
                  if (Array.isArray(parsed)) {
                    return parsed.map((item: any) => ({
                      requirement: item.requirement || 'Berkas Persyaratan',
                      file_name: item.file_name || 'berkas.pdf',
                      file_url: item.file_url || '',
                    }));
                  }
                } catch (e) {
                  console.error('Failed to parse document_name JSON', e);
                }
              }
              return [
                {
                  requirement: 'Berkas Persyaratan',
                  file_name: docName,
                  file_url: selectedDoc.document_url || '',
                },
              ];
            })();

            return (
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-1.5">
                  Berkas Lampiran Persyaratan ({documentsList.length})
                </h4>
                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                  {documentsList.map((doc, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100/50 transition"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-blue-100 rounded-lg text-blue-600">
                          <FileText size={20} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="text-[10px] text-blue-600 font-extrabold uppercase tracking-wide block truncate">
                            {doc.requirement}
                          </span>
                          <span
                            className="font-bold text-xs text-slate-800 block truncate mt-0.5"
                            title={doc.file_name}
                          >
                            {doc.file_name}
                          </span>
                        </div>
                      </div>

                      {/* Action Link for Attachment */}
                      <button
                        type="button"
                        onClick={() => setPreviewFile(doc)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 ml-2 shrink-0 bg-blue-50 px-2.5 py-1.5 rounded-lg hover:bg-blue-100 transition"
                      >
                        <Eye size={14} />
                        <span>Lihat Berkas</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          {/* Status Verification Form */}
          <div className="space-y-4 pt-2">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-1.5">
              Perubahan Status Verifikasi
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Status Pengajuan</label>
                <select
                  value={docStatus}
                  onChange={(e) => handleDocStatusChange(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm font-semibold outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="Verifikasi Berkas">Verifikasi Berkas</option>
                  <option value="Sedang Diproses">Sedang Diproses</option>
                  <option value="Siap Diambil">Siap Diambil (Selesai)</option>
                  <option value="Ditolak">Ditolak</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                Catatan & Keterangan Petugas (Ditampilkan ke Warga)
              </label>
              <textarea
                rows={4}
                value={docStatusDetail}
                onChange={(e) => setDocStatusDetail(e.target.value)}
                placeholder="Masukkan penjelasan alasan status terbaru..."
                className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 transition"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleUpdateDocStatus}
            className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 transition shadow-md shadow-blue-500/10"
          >
            Simpan & Update Status
          </button>
        </div>
      </div>
    </div>
  );
};
