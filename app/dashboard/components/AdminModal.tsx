import React from 'react';
import { X } from 'lucide-react';
import type { AdminAccount } from '../../lib/db';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentAdmin: Partial<AdminAccount>;
  setCurrentAdmin: (admin: Partial<AdminAccount>) => void;
  handleSaveAdmin: (e: React.FormEvent) => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  currentAdmin,
  setCurrentAdmin,
  handleSaveAdmin,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <form
        onSubmit={handleSaveAdmin}
        className="w-full max-w-lg bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200 animate-float"
        style={{ animationDuration: '0s' }}
      >
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <h3 className="font-extrabold text-slate-900 text-base">
            {currentAdmin.id ? 'Ubah Akun Admin' : 'Tambah Akun Admin Baru'}
          </h3>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-4 text-left">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Nama Lengkap Admin
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: Irfan Kurniawan"
              value={currentAdmin.nama || ''}
              onChange={(e) => setCurrentAdmin({ ...currentAdmin, nama: e.target.value })}
              className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Username Admin
              </label>
              <input
                type="text"
                required
                placeholder="contoh: irfan_k"
                value={currentAdmin.username || ''}
                onChange={(e) => setCurrentAdmin({ ...currentAdmin, username: e.target.value })}
                className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Email Admin
              </label>
              <input
                type="email"
                required
                placeholder="irfan@sipelak.go.id"
                value={currentAdmin.email || ''}
                onChange={(e) => setCurrentAdmin({ ...currentAdmin, email: e.target.value })}
                className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Tingkat Hak Otoritas (Role)
              </label>
              <select
                value={currentAdmin.role || 'Verifikator'}
                onChange={(e) => setCurrentAdmin({ ...currentAdmin, role: e.target.value as any })}
                className="w-full rounded-lg border border-slate-200 py-2.5 px-3.5 text-sm font-semibold outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="Super Admin">Super Admin</option>
                <option value="Verifikator">Verifikator</option>
                <option value="Petugas Pelayanan">Petugas Pelayanan</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Kata Sandi (Password)
              </label>
              <input
                type="password"
                required={!currentAdmin.id}
                placeholder={currentAdmin.id ? 'Kosongkan jika tidak diubah' : '••••••••'}
                onChange={(e) => setCurrentAdmin({ ...currentAdmin, password: e.target.value })}
                className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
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
            Simpan Admin
          </button>
        </div>
      </form>
    </div>
  );
};
