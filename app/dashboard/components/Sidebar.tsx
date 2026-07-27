import React from 'react';
import { 
  LayoutDashboard, 
  ClipboardList, 
  FileText, 
  Newspaper, 
  HelpCircle, 
  Contact, 
  ShieldAlert, 
  LogOut,
  X
} from 'lucide-react';
import type { AdminAccount } from '../../lib/db';

interface SidebarProps {
  adminUser: AdminAccount;
  activeTab: string;
  setActiveTab: (tab: 'dashboard' | 'pengajuan' | 'services' | 'news' | 'faqs' | 'contact' | 'admins') => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  pendingCount: number;
  handleLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  adminUser,
  activeTab,
  setActiveTab,
  sidebarOpen,
  setSidebarOpen,
  pendingCount,
  handleLogout,
}) => {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-800 bg-slate-900 text-slate-300 transition-transform duration-300 lg:static lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      {/* Brand / Logo Header */}
      <div className="flex h-16 items-center justify-between px-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center">
            <img src="/logo_smg.png" alt="SIPELAK Logo" className="h-8 w-8 object-contain" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-wider">SIPELAK</h2>
            <p className="text-[10px] text-slate-400 font-semibold uppercase">Admin Panel</p>
          </div>
        </div>
        <button
          className="lg:hidden text-slate-400 hover:text-white"
          onClick={() => setSidebarOpen(false)}
        >
          <X size={20} />
        </button>
      </div>

      {/* Sidebar Nav Links */}
      <nav className="flex-1 space-y-1 px-4 py-6 overflow-y-auto">
        <button
          onClick={() => {
            setActiveTab('dashboard');
            setSidebarOpen(false);
          }}
          className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition duration-200 ${
            activeTab === 'dashboard'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15'
              : 'hover:bg-slate-800 hover:text-white'
          }`}
        >
          <LayoutDashboard size={18} />
          Dashboard Ringkasan
        </button>

        {adminUser.role !== 'Petugas Pelayanan' && (
          <button
            onClick={() => {
              setActiveTab('pengajuan');
              setSidebarOpen(false);
            }}
            className={`flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-sm font-medium transition duration-200 ${
              activeTab === 'pengajuan'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15'
                : 'hover:bg-slate-800 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <ClipboardList size={18} />
              Manajemen Pengajuan
            </div>
            {pendingCount > 0 && (
              <span className="flex h-5 items-center justify-center rounded-full bg-amber-500 px-1.5 text-[10px] font-bold text-slate-900 ring-2 ring-slate-900">
                {pendingCount}
              </span>
            )}
          </button>
        )}

        <button
          onClick={() => {
            setActiveTab('services');
            setSidebarOpen(false);
          }}
          className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition duration-200 ${
            activeTab === 'services'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15'
              : 'hover:bg-slate-800 hover:text-white'
          }`}
        >
          <FileText size={18} />
          Jenis Layanan
        </button>

        <button
          onClick={() => {
            setActiveTab('news');
            setSidebarOpen(false);
          }}
          className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition duration-200 ${
            activeTab === 'news'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15'
              : 'hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Newspaper size={18} />
          Berita & Pengumuman
        </button>

        <button
          onClick={() => {
            setActiveTab('faqs');
            setSidebarOpen(false);
          }}
          className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition duration-200 ${
            activeTab === 'faqs'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15'
              : 'hover:bg-slate-800 hover:text-white'
          }`}
        >
          <HelpCircle size={18} />
          FAQ Pertanyaan
        </button>

        <button
          onClick={() => {
            setActiveTab('contact');
            setSidebarOpen(false);
          }}
          className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition duration-200 ${
            activeTab === 'contact'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15'
              : 'hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Contact size={18} />
          Profil & Kontak
        </button>

        {adminUser.role === 'Super Admin' && (
          <button
            onClick={() => {
              setActiveTab('admins');
              setSidebarOpen(false);
            }}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition duration-200 ${
              activeTab === 'admins'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15'
                : 'hover:bg-slate-800 hover:text-white'
            }`}
          >
            <ShieldAlert size={18} />
            Akun Admin
          </button>
        )}
      </nav>

      {/* Sidebar Footer (Admin Session Info) */}
      <div className="border-t border-slate-800 bg-slate-950 p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-blue-400 font-bold border border-slate-700">
            {adminUser.nama.substring(0, 2).toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <h4 className="text-sm font-semibold text-white truncate">{adminUser.nama}</h4>
            <p className="text-xs text-slate-400 truncate">{adminUser.role}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-800 py-2 text-xs font-semibold text-red-400 border border-slate-700/50 hover:bg-red-950 hover:text-red-300 hover:border-red-900 transition duration-200"
        >
          <LogOut size={14} />
          Keluar Sesi
        </button>
      </div>
    </aside>
  );
};
