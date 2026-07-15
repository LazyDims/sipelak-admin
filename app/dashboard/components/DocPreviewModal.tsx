import React from 'react';
import { X, Check } from 'lucide-react';
import type { PengajuanDocument } from '../../lib/db';

interface DocPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  previewFile: { requirement: string; file_name: string; file_url: string } | null;
  selectedDoc: PengajuanDocument | null;
}

export const DocPreviewModal: React.FC<DocPreviewModalProps> = ({
  isOpen,
  onClose,
  previewFile,
  selectedDoc,
}) => {
  if (!isOpen || !previewFile || !selectedDoc) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/75 p-4 backdrop-blur-sm">
      <div
        className="w-full max-w-3xl max-h-[90vh] flex flex-col bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200 animate-float"
        style={{ animationDuration: '0s' }}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="min-w-0 flex-1">
            <span className="text-[10px] text-blue-600 font-extrabold uppercase tracking-wide block">
              Pratinjau Berkas Persyaratan
            </span>
            <h3 className="font-extrabold text-slate-900 text-base truncate mt-0.5">
              {previewFile.requirement}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 p-1.5 rounded-lg transition ml-4 shrink-0"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto flex-1 bg-slate-100/50 flex flex-col items-center justify-center min-h-[400px]">
          {previewFile.file_url && previewFile.file_url.startsWith('data:image/') ? (
            <div className="w-full flex justify-center p-2 bg-white rounded-lg border border-slate-200 shadow-sm max-h-[60vh] overflow-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewFile.file_url}
                alt={previewFile.file_name}
                className="max-w-full h-auto object-contain rounded"
              />
            </div>
          ) : previewFile.file_url && previewFile.file_url.startsWith('data:application/pdf') ? (
            <div className="w-full h-[60vh] bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm">
              <object data={previewFile.file_url} type="application/pdf" className="w-full h-full">
                <embed src={previewFile.file_url} type="application/pdf" className="w-full h-full" />
              </object>
            </div>
          ) : (
            /* Simulated Document View */
            <div className="w-full max-w-2xl bg-white border border-slate-200 shadow-xl rounded-lg p-8 relative font-serif text-slate-800 overflow-hidden select-none animate-fade-in">
              {/* Background Watermark */}
              <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none rotate-[-30deg] font-sans font-black text-5xl tracking-widest text-center leading-relaxed">
                SIPELAK KECAMATAN CERDAS
                <br />
                ASLI • VALID • RESMI
              </div>

              {/* Header / Kop Surat */}
              <div className="flex flex-col items-center text-center border-b-[3px] border-slate-800 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center font-bold text-lg text-slate-500 font-sans">
                    LOGO
                  </div>
                  <div className="text-left font-sans">
                    <h4 className="font-extrabold text-sm uppercase tracking-wider text-slate-900 leading-none">
                      Pemerintah Kabupaten Cerdas
                    </h4>
                    <h3 className="font-black text-lg uppercase tracking-wide text-slate-900 mt-1 leading-tight">
                      Kantor Kecamatan Cerdas
                    </h3>
                    <p className="text-[10px] text-slate-500 font-semibold leading-normal mt-0.5">
                      Jl. Raya Pembangunan No. 45, Komplek Perkantoran Terpadu | Telp: (021) 123456
                    </p>
                  </div>
                </div>
              </div>

              {/* Document Title */}
              <div className="text-center mb-6 font-sans">
                <h2 className="font-bold text-base underline uppercase tracking-wide text-slate-900">
                  Salinan Lampiran Persyaratan
                </h2>
                <p className="text-xs text-slate-500 font-semibold mt-0.5">
                  Nomor Berkas: {selectedDoc.code}/{previewFile.file_name.substring(0, 8).toUpperCase()}
                </p>
              </div>

              {/* Details */}
              <div className="space-y-4 text-xs font-sans mb-8">
                <p className="leading-relaxed">
                  Yang bertanda tangan di bawah ini menerangkan bahwa dokumen di bawah ini merupakan berkas persyaratan
                  yang sah dan telah dilampirkan oleh pemohon untuk keperluan pengurusan administrasi kependudukan:
                </p>

                <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4 space-y-3 font-medium">
                  <div className="grid grid-cols-3 gap-2">
                    <span className="text-slate-400 font-semibold">Nama Pemohon</span>
                    <span className="col-span-2 font-bold text-slate-800">: {selectedDoc.nama}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <span className="text-slate-400 font-semibold">NIK Pemohon</span>
                    <span className="col-span-2 font-bold text-slate-800">: {selectedDoc.nik}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <span className="text-slate-400 font-semibold">Jenis Pengajuan</span>
                    <span className="col-span-2 font-bold text-slate-800">: {selectedDoc.service_title}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <span className="text-slate-400 font-semibold">Nama Persyaratan</span>
                    <span className="col-span-2 font-bold text-blue-600 underline">
                      : {previewFile.requirement}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <span className="text-slate-400 font-semibold">Nama File Diunggah</span>
                    <span className="col-span-2 font-bold text-slate-700 italic">
                      : {previewFile.file_name}
                    </span>
                  </div>
                </div>

                <p className="leading-relaxed">
                  Demikian keterangan pratinjau dokumen ini dibuat secara sistematis melalui platform SIPELAK untuk
                  digunakan sebagaimana mestinya dalam proses verifikasi berkas pelayanan publik.
                </p>
              </div>

              {/* Footer TTD / Stamp */}
              <div className="flex justify-between items-end mt-8 pt-4 font-sans">
                <div className="text-left">
                  <span className="text-[10px] text-slate-400 block">Sistem Verifikasi SIPELAK</span>
                  <span className="inline-flex items-center gap-1 rounded bg-green-50 px-2 py-0.5 text-[9px] font-bold text-green-700 ring-1 ring-green-600/10 mt-1 uppercase">
                    ✓ Berkas Terunggah
                  </span>
                </div>

                <div className="text-center flex flex-col items-center">
                  <p className="text-[10px] font-semibold text-slate-500">Tertanda Secara Sistem,</p>
                  <div className="w-16 h-16 my-1 bg-green-50 border border-green-200 text-green-600 rounded-full flex items-center justify-center flex-col scale-90">
                    <Check size={28} strokeWidth={3} />
                    <span className="text-[8px] font-black tracking-tighter uppercase leading-none -mt-1">VALID</span>
                  </div>
                  <p className="text-[10px] font-bold text-slate-900 border-t border-slate-300 pt-0.5">
                    Petugas Verifikator
                  </p>
                  <p className="text-[8px] text-slate-400 leading-none mt-0.5">Kecamatan Cerdas</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <span className="text-xs text-slate-400 font-medium">
            Nama File: <strong className="text-slate-600">{previewFile.file_name}</strong>
          </span>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 transition"
            >
              Tutup
            </button>
            {previewFile.file_url && (
              <a
                href={previewFile.file_url}
                download={previewFile.file_name}
                className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 transition shadow-md shadow-blue-500/10 flex items-center gap-1.5"
              >
                <span>Unduh Berkas</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
