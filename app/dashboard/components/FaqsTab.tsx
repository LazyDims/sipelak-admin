import React from 'react';
import { Plus, HelpCircle, Edit3, Trash2 } from 'lucide-react';
import type { FaqItem } from '../../lib/db';

interface FaqsTabProps {
  faqs: FaqItem[];
  handleOpenFaqModal: (faq?: FaqItem) => void;
  handleDeleteFaq: (id: string) => void;
  readOnly?: boolean;
}

export const FaqsTab: React.FC<FaqsTabProps> = ({
  faqs,
  handleOpenFaqModal,
  handleDeleteFaq,
  readOnly = false,
}) => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Panel Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Manajemen Pertanyaan Umum (FAQ)</h1>
          <p className="text-sm text-slate-500 mt-1">
            Kelola daftar tanya jawab yang tampil pada portal layanan masyarakat.
          </p>
        </div>
        {!readOnly && (
          <button
            onClick={() => handleOpenFaqModal()}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition"
          >
            <Plus size={16} />
            Tambah FAQ
          </button>
        )}
      </div>

      {/* FAQ List cards */}
      <div className="space-y-4">
        {faqs.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-400 text-sm">
            Belum ada FAQ terdaftar.
          </div>
        ) : (
          faqs.map((f) => (
            <div
              key={f.id}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-slate-300 transition duration-150 flex flex-col md:flex-row justify-between items-start gap-4"
            >
              <div className="space-y-2 text-left">
                <h3 className="font-extrabold text-sm text-slate-900 flex items-start gap-2">
                  <HelpCircle size={18} className="text-blue-500 shrink-0 mt-0.5" />
                  <span>{f.question}</span>
                </h3>
                <p className="text-slate-500 text-xs font-semibold leading-relaxed pl-7">
                  {f.answer}
                </p>
              </div>

              {!readOnly && (
                <div className="flex items-center gap-2 shrink-0 self-end md:self-start">
                  <button
                    onClick={() => handleOpenFaqModal(f)}
                    className="inline-flex h-8.5 px-3 items-center gap-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-700 transition"
                  >
                    <Edit3 size={13} />
                    Ubah
                  </button>
                  <button
                    onClick={() => handleDeleteFaq(f.id)}
                    className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-lg border border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600 transition"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
