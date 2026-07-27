import React from 'react';
import { Plus, Edit3, Trash2 } from 'lucide-react';
import type { NewsItem } from '../../lib/db';
import { formatDate } from './utils';

interface NewsTabProps {
  news: NewsItem[];
  handleOpenNewsModal: (news?: NewsItem) => void;
  handleDeleteNews: (id: string) => void;
  readOnly?: boolean;
}

export const NewsTab: React.FC<NewsTabProps> = ({
  news,
  handleOpenNewsModal,
  handleDeleteNews,
  readOnly = false,
}) => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Panel Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Manajemen Berita & Pengumuman</h1>
          <p className="text-sm text-slate-500 mt-1">
            Publikasikan pengumuman penting atau berita layanan untuk warga.
          </p>
        </div>
        {!readOnly && (
          <button
            onClick={() => handleOpenNewsModal()}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition"
          >
            <Plus size={16} />
            Tambah Pengumuman
          </button>
        )}
      </div>

      {/* News list table card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <th className="px-6 py-4">Kategori / Tanggal</th>
                <th className="px-6 py-4">Judul Informasi</th>
                <th className="px-6 py-4">Isi Konten Ringkas</th>
                {!readOnly && <th className="px-6 py-4 text-right">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm font-medium text-slate-700">
              {news.length === 0 ? (
                <tr>
                  <td colSpan={readOnly ? 3 : 4} className="text-center py-10 text-slate-400 font-medium">
                    Belum ada pengumuman yang diterbitkan.
                  </td>
                </tr>
              ) : (
                news.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition">
                    <td className="px-6 py-4 shrink-0">
                      <span
                        className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${
                          item.category === 'Layanan'
                            ? 'bg-blue-50 text-blue-700 ring-blue-600/10'
                            : item.category === 'Pengumuman'
                            ? 'bg-amber-50 text-amber-700 ring-amber-600/10'
                            : 'bg-green-50 text-green-700 ring-green-600/10'
                        }`}
                      >
                        {item.category}
                      </span>
                      <div className="text-[10px] text-slate-400 font-semibold mt-1">
                        {formatDate(item.created_at)}
                      </div>
                    </td>
                    <td className="px-6 py-4 max-w-xs">
                      <div className="font-bold text-slate-900 leading-normal truncate">
                        {item.title}
                      </div>
                    </td>
                    <td className="px-6 py-4 max-w-sm">
                      <p className="text-slate-500 text-xs truncate leading-normal">
                        {item.content}
                      </p>
                    </td>
                    {!readOnly && (
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleOpenNewsModal(item)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition"
                          >
                            <Edit3 size={13} />
                          </button>
                          <button
                            onClick={() => handleDeleteNews(item.id)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600 transition"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    )}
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
