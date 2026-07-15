import React from 'react';
import { X } from 'lucide-react';
import type { NewsItem } from '../../lib/db';

interface NewsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentNews: Partial<NewsItem>;
  setCurrentNews: (news: Partial<NewsItem>) => void;
  handleSaveNews: (e: React.FormEvent) => void;
}

export const NewsModal: React.FC<NewsModalProps> = ({
  isOpen,
  onClose,
  currentNews,
  setCurrentNews,
  handleSaveNews,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <form
        onSubmit={handleSaveNews}
        className="w-full max-w-lg bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200 animate-float"
        style={{ animationDuration: '0s' }}
      >
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <h3 className="font-extrabold text-slate-900 text-base">
            {currentNews.id ? 'Ubah Informasi Berita' : 'Tambah Pengumuman Terkini'}
          </h3>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-4 text-left">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Judul Berita / Pengumuman
            </label>
            <input
              type="text"
              required
              placeholder="Masukkan judul pengumuman..."
              value={currentNews.title || ''}
              onChange={(e) => setCurrentNews({ ...currentNews, title: e.target.value })}
              className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Kategori Publikasi
            </label>
            <select
              value={currentNews.category || 'Layanan'}
              onChange={(e) => setCurrentNews({ ...currentNews, category: e.target.value as any })}
              className="w-full rounded-lg border border-slate-200 py-2.5 px-3.5 text-sm font-semibold outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="Layanan">Layanan</option>
              <option value="Pengumuman">Pengumuman</option>
              <option value="Kegiatan">Kegiatan</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Detail Isi Pengumuman
            </label>
            <textarea
              required
              rows={5}
              placeholder="Ketik konten artikel secara lengkap di sini..."
              value={currentNews.content || ''}
              onChange={(e) => setCurrentNews({ ...currentNews, content: e.target.value })}
              className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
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
            Terbitkan Berita
          </button>
        </div>
      </form>
    </div>
  );
};
