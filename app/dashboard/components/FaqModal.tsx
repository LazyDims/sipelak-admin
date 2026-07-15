import React from 'react';
import { X } from 'lucide-react';
import type { FaqItem } from '../../lib/db';

interface FaqModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentFaq: Partial<FaqItem>;
  setCurrentFaq: (faq: Partial<FaqItem>) => void;
  handleSaveFaq: (e: React.FormEvent) => void;
}

export const FaqModal: React.FC<FaqModalProps> = ({
  isOpen,
  onClose,
  currentFaq,
  setCurrentFaq,
  handleSaveFaq,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <form
        onSubmit={handleSaveFaq}
        className="w-full max-w-lg bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200 animate-float"
        style={{ animationDuration: '0s' }}
      >
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <h3 className="font-extrabold text-slate-900 text-base">
            {currentFaq.id ? 'Ubah Pertanyaan FAQ' : 'Tambah Pertanyaan FAQ Baru'}
          </h3>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-4 text-left">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Pertanyaan (Question)
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: Berapa biaya pengurusan KK?"
              value={currentFaq.question || ''}
              onChange={(e) => setCurrentFaq({ ...currentFaq, question: e.target.value })}
              className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Jawaban Resmi (Answer)
            </label>
            <textarea
              required
              rows={4}
              placeholder="Ketik jawaban penjelasan resmi di sini..."
              value={currentFaq.answer || ''}
              onChange={(e) => setCurrentFaq({ ...currentFaq, answer: e.target.value })}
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
            Simpan FAQ
          </button>
        </div>
      </form>
    </div>
  );
};
