import React, { useState } from 'react';
import { X } from 'lucide-react';
import type { ServiceItem } from '../../lib/db';

interface ServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentService: Partial<ServiceItem>;
  setCurrentService: (service: Partial<ServiceItem>) => void;
  handleSaveService: (e: React.FormEvent) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({
  isOpen,
  onClose,
  currentService,
  setCurrentService,
  handleSaveService,
}) => {
  const [newRequirement, setNewRequirement] = useState('');

  if (!isOpen) return null;

  const handleAddRequirement = () => {
    if (!newRequirement.trim()) return;
    const reqs = currentService.requirements || [];
    setCurrentService({
      ...currentService,
      requirements: [...reqs, newRequirement.trim()],
    });
    setNewRequirement('');
  };

  const handleRemoveRequirement = (index: number) => {
    const reqs = currentService.requirements || [];
    setCurrentService({
      ...currentService,
      requirements: reqs.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <form
        onSubmit={handleSaveService}
        className="w-full max-w-lg bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200 animate-float"
        style={{ animationDuration: '0s' }}
      >
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <h3 className="font-extrabold text-slate-900 text-base">
            {currentService.id ? 'Ubah Jenis Layanan' : 'Tambah Jenis Layanan Baru'}
          </h3>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-4 text-left">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Judul Layanan Administrasi
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: Akta Kelahiran"
              value={currentService.title || ''}
              onChange={(e) => setCurrentService({ ...currentService, title: e.target.value })}
              className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Deskripsi Pelayanan
            </label>
            <textarea
              required
              rows={3}
              placeholder="Deskripsikan secara singkat prosedur atau fungsi layanan ini..."
              value={currentService.description || ''}
              onChange={(e) => setCurrentService({ ...currentService, description: e.target.value })}
              className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Requirement List Editor */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Daftar Dokumen Persyaratan
            </label>

            {/* Inputs for adding new requirements */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Contoh: Fotokopi KK Orang Tua"
                value={newRequirement}
                onChange={(e) => setNewRequirement(e.target.value)}
                className="flex-1 rounded-lg border border-slate-200 py-2 px-3 text-xs outline-none focus:border-blue-500"
              />
              <button
                type="button"
                onClick={handleAddRequirement}
                className="rounded-lg bg-blue-600 px-3.5 text-xs font-bold text-white hover:bg-blue-700 transition"
              >
                Tambah
              </button>
            </div>

            {/* Requirements badges */}
            <div className="border border-slate-100 rounded-lg p-3 bg-slate-50 space-y-1.5 max-h-40 overflow-y-auto">
              {!currentService.requirements || currentService.requirements.length === 0 ? (
                <span className="text-xs text-slate-400 font-medium block text-center py-2">
                  Belum ada berkas syarat yang dimasukkan.
                </span>
              ) : (
                currentService.requirements.map((req, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-3 bg-white p-2 rounded border border-slate-200 text-xs font-semibold text-slate-700"
                  >
                    <span>{req}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveRequirement(i)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 transition"
          >
            Batal
          </button>
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 transition shadow-md shadow-blue-500/10"
          >
            Simpan Layanan
          </button>
        </div>
      </form>
    </div>
  );
};
