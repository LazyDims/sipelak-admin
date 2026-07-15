import React from 'react';
import { Plus, Edit3, Trash2 } from 'lucide-react';
import type { AdminAccount } from '../../lib/db';
import { formatDate } from './utils';

interface AdminsTabProps {
  admins: AdminAccount[];
  adminUser: AdminAccount;
  handleOpenAdminModal: (admin?: AdminAccount) => void;
  handleDeleteAdmin: (id: string) => void;
}

export const AdminsTab: React.FC<AdminsTabProps> = ({
  admins,
  adminUser,
  handleOpenAdminModal,
  handleDeleteAdmin,
}) => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Panel Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Manajemen Akun Admin</h1>
          <p className="text-sm text-slate-500 mt-1">
            Kelola otorisasi akun admin (Super Admin, Verifikator, Petugas Pelayanan).
          </p>
        </div>
        <button
          onClick={() => handleOpenAdminModal()}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition"
        >
          <Plus size={16} />
          Tambah Admin
        </button>
      </div>

      {/* Admin lists card table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <th className="px-6 py-4">Nama Lengkap</th>
                <th className="px-6 py-4">Username / Email</th>
                <th className="px-6 py-4">Otoritas Role</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm font-medium text-slate-700">
              {admins.map((adm) => (
                <tr key={adm.id} className="hover:bg-slate-50/50 transition">
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-900">{adm.nama}</div>
                    <div className="text-[10px] text-slate-400 font-semibold mt-0.5">
                      Dibuat: {formatDate(adm.created_at)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-800">{adm.username}</div>
                    <div className="text-xs text-slate-400 font-medium mt-0.5">{adm.email}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${
                        adm.role === 'Super Admin'
                          ? 'bg-red-50 text-red-700 ring-red-600/10'
                          : adm.role === 'Verifikator'
                          ? 'bg-blue-50 text-blue-700 ring-blue-600/10'
                          : 'bg-gray-50 text-gray-700 ring-gray-600/10'
                      }`}
                    >
                      {adm.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleOpenAdminModal(adm)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition"
                      >
                        <Edit3 size={13} />
                      </button>
                      <button
                        onClick={() => handleDeleteAdmin(adm.id)}
                        disabled={adm.id === adminUser.id}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600 disabled:opacity-40 transition"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
