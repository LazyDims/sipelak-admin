import React from 'react';
import { Menu, Calendar, RefreshCw } from 'lucide-react';

interface TopbarProps {
  activeTab: string;
  setSidebarOpen: (open: boolean) => void;
  loading: boolean;
  fetchDbData: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({
  activeTab,
  setSidebarOpen,
  loading,
  fetchDbData,
}) => {
  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white px-6 shadow-sm">
      <div className="flex items-center gap-4">
        <button
          className="lg:hidden text-slate-500 hover:text-slate-800"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu size={22} />
        </button>

        {/* Dynamic Breadcrumbs */}
        <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-500">
          <span className="text-slate-400">SIPELAK</span>
          <span>/</span>
          <span className="text-slate-800 font-bold capitalize">
            {activeTab === 'services'
              ? 'Jenis Layanan'
              : activeTab === 'faqs'
              ? 'FAQ'
              : activeTab === 'contact'
              ? 'Informasi Kontak & Profil'
              : activeTab === 'admins'
              ? 'Akun Admin'
              : activeTab}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
        <div className="hidden sm:flex items-center gap-2 rounded-full bg-slate-100 px-3.5 py-1.5">
          <Calendar size={13} className="text-slate-400" />
          <span>
            {new Date().toLocaleDateString('id-ID', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </span>
        </div>

        <button
          onClick={fetchDbData}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition duration-200"
          title="Perbarui Data"
        >
          <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>
    </header>
  );
};
