import React from 'react';
import { Plus, Check, Edit3, Trash2 } from 'lucide-react';
import type { ServiceItem } from '../../lib/db';

interface ServicesTabProps {
  services: ServiceItem[];
  handleOpenServiceModal: (service?: ServiceItem) => void;
  handleDeleteService: (id: string) => void;
  readOnly?: boolean;
}

export const ServicesTab: React.FC<ServicesTabProps> = ({
  services,
  handleOpenServiceModal,
  handleDeleteService,
  readOnly = false,
}) => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Panel Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Manajemen Jenis Layanan</h1>
          <p className="text-sm text-slate-500 mt-1">
            Kelola jenis layanan administrasi kecamatan dan syarat dokumen pengajuannya.
          </p>
        </div>
        {!readOnly && (
          <button
            onClick={() => handleOpenServiceModal()}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition"
          >
            <Plus size={16} />
            Tambah Layanan
          </button>
        )}
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((s) => (
          <div
            key={s.id}
            className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base text-slate-900">{s.title}</h3>
                <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded uppercase tracking-wider">
                  ID: {s.id}
                </span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">{s.description}</p>

              <div className="space-y-1.5 pt-2">
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Berkas Persyaratan:
                </h5>
                <ul className="space-y-1 text-xs font-semibold text-slate-600">
                  {s.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check size={13} className="text-green-500 mt-0.5 shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {!readOnly && (
              <div className="flex items-center gap-3 border-t border-slate-100 pt-4 mt-auto">
                <button
                  onClick={() => handleOpenServiceModal(s)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 transition"
                >
                  <Edit3 size={13} />
                  Ubah
                </button>
                <button
                  onClick={() => handleDeleteService(s.id)}
                  className="inline-flex items-center justify-center h-9 w-9 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600 transition"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
