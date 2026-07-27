import React from 'react';
import type { ContactInfo } from '../../lib/db';

export interface StatistikItem {
  id: number;
  value: string;
  label: string;
  description: string;
  color_class: string;
}

export interface AlurItem {
  id: number;
  step_number: string;
  title: string;
  description: string;
  icon_name: string;
}

interface ContactTabProps {
  contact: ContactInfo;
  setContact: (contact: ContactInfo) => void;
  statistik: StatistikItem[];
  setStatistik: (statistik: StatistikItem[]) => void;
  alur: AlurItem[];
  setAlur: (alur: AlurItem[]) => void;
  handleSaveContact: (e: React.FormEvent) => void;
  handleUpdateStat: (stat: StatistikItem) => void;
  handleUpdateAlur: (step: AlurItem) => void;
  readOnly?: boolean;
}

export const ContactTab: React.FC<ContactTabProps> = ({
  contact,
  setContact,
  statistik,
  setStatistik,
  alur,
  setAlur,
  handleSaveContact,
  handleUpdateStat,
  handleUpdateAlur,
  readOnly = false,
}) => {
  return (
    <div className="max-w-2xl bg-white rounded-xl border border-slate-200 shadow-sm p-6 md:p-8 space-y-6 animate-fade-in">
      {readOnly && (
        <div className="bg-amber-50 border border-amber-200 text-amber-800 rounded-lg p-4 text-xs font-semibold text-left">
          ⚠️ Mode Baca-Saja: Akun Anda tidak memiliki wewenang untuk mengubah data profil, statistik, atau alur kerja kecamatan.
        </div>
      )}
      <div>
        <h1 className="text-xl font-bold text-slate-900">Pengaturan Profil & Informasi Kontak</h1>
        <p className="text-sm text-slate-500 mt-1">
          Data kontak ini akan otomatis memperbarui tampilan footer dan detail surat pada portal warga.
        </p>
      </div>

      <form onSubmit={handleSaveContact} className="space-y-5">
        <div className="space-y-1.5 text-left">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Nomor WhatsApp Pelayanan
          </label>
          <input
            type="text"
            required
            disabled={readOnly}
            value={contact.phone}
            onChange={(e) => setContact({ ...contact, phone: e.target.value })}
            className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100 disabled:text-slate-500"
          />
        </div>

        <div className="space-y-1.5 text-left">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Email Instansi
          </label>
          <input
            type="email"
            required
            disabled={readOnly}
            value={contact.email}
            onChange={(e) => setContact({ ...contact, email: e.target.value })}
            className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100 disabled:text-slate-500"
          />
        </div>

        <div className="space-y-1.5 text-left">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Alamat Kantor Kecamatan
          </label>
          <textarea
            required
            rows={3}
            disabled={readOnly}
            value={contact.alamat}
            onChange={(e) => setContact({ ...contact, alamat: e.target.value })}
            className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100 disabled:text-slate-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5 text-left">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Nama Camat / Kepala
            </label>
            <input
              type="text"
              required
              disabled={readOnly}
              value={contact.camat_nama}
              onChange={(e) => setContact({ ...contact, camat_nama: e.target.value })}
              className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100 disabled:text-slate-500"
            />
          </div>
          <div className="space-y-1.5 text-left">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              NIP Camat
            </label>
            <input
              type="text"
              required
              disabled={readOnly}
              value={contact.camat_nip}
              onChange={(e) => setContact({ ...contact, camat_nip: e.target.value })}
              className="w-full rounded-lg border border-slate-200 py-2.5 px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100 disabled:text-slate-500"
            />
          </div>
        </div>

        {!readOnly && (
          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition"
          >
            Simpan Profil Kecamatan
          </button>
        )}
      </form>

      {/* Statistik Pelayanan Section */}
      <div className="mt-8 pt-8 border-t border-slate-200">
        <h2 className="text-lg font-bold text-slate-900 text-left">Manajemen Statistik Pelayanan</h2>
        <p className="text-sm text-slate-500 mt-1 text-left">
          Ubah data statistik yang ditampilkan pada landing page portal warga.
        </p>

        <div className="mt-4 space-y-4">
          {statistik.map((stat, idx) => (
            <div key={stat.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-blue-100 text-blue-800">
                  Statistik #{stat.id} - {stat.label}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Nilai / Value</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={stat.value}
                    onChange={(e) => {
                      const updated = [...statistik];
                      updated[idx].value = e.target.value;
                      setStatistik(updated);
                    }}
                    className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs outline-none bg-white disabled:bg-slate-100 disabled:text-slate-500"
                  />
                </div>
                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Label</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={stat.label}
                    onChange={(e) => {
                      const updated = [...statistik];
                      updated[idx].label = e.target.value;
                      setStatistik(updated);
                    }}
                    className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs outline-none bg-white disabled:bg-slate-100 disabled:text-slate-500"
                  />
                </div>
                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Warna Card</label>
                  <select
                    disabled={readOnly}
                    value={stat.color_class}
                    onChange={(e) => {
                      const updated = [...statistik];
                      updated[idx].color_class = e.target.value;
                      setStatistik(updated);
                    }}
                    className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs outline-none bg-white font-medium disabled:bg-slate-100 disabled:text-slate-500"
                  >
                    <option value="blue">Biru (Blue)</option>
                    <option value="green">Hijau (Green)</option>
                    <option value="yellow">Kuning (Yellow)</option>
                    <option value="teal">Toska (Teal)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1 text-left">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Deskripsi Statistik</label>
                <input
                  type="text"
                  disabled={readOnly}
                  value={stat.description}
                  onChange={(e) => {
                    const updated = [...statistik];
                    updated[idx].description = e.target.value;
                    setStatistik(updated);
                  }}
                  className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs outline-none bg-white disabled:bg-slate-100 disabled:text-slate-500"
                />
              </div>

              {!readOnly && (
                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => handleUpdateStat(stat)}
                    className="inline-flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold px-4 py-1.5 transition"
                  >
                    Perbarui Stat #{stat.id}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Alur Kerja Section */}
      <div className="mt-8 pt-8 border-t border-slate-200">
        <h2 className="text-lg font-bold text-slate-900 text-left">Manajemen Alur Kerja Pengajuan</h2>
        <p className="text-sm text-slate-500 mt-1 text-left">
          Ubah langkah-langkah alur pengurusan yang ditampilkan di portal warga.
        </p>

        <div className="mt-4 space-y-4">
          {alur.map((step, idx) => (
            <div key={step.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-green-100 text-green-800">
                  Langkah #{step.step_number} - {step.title}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">No. Langkah</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={step.step_number}
                    onChange={(e) => {
                      const updated = [...alur];
                      updated[idx].step_number = e.target.value;
                      setAlur(updated);
                    }}
                    className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs outline-none bg-white disabled:bg-slate-100 disabled:text-slate-500"
                  />
                </div>
                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Judul Langkah</label>
                  <input
                    type="text"
                    disabled={readOnly}
                    value={step.title}
                    onChange={(e) => {
                      const updated = [...alur];
                      updated[idx].title = e.target.value;
                      setAlur(updated);
                    }}
                    className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs outline-none bg-white disabled:bg-slate-100 disabled:text-slate-500"
                  />
                </div>
                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Icon Lucide</label>
                  <select
                    disabled={readOnly}
                    value={step.icon_name}
                    onChange={(e) => {
                      const updated = [...alur];
                      updated[idx].icon_name = e.target.value;
                      setAlur(updated);
                    }}
                    className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs outline-none bg-white font-medium disabled:bg-slate-100 disabled:text-slate-500"
                  >
                    <option value="Search">Search (Pencarian)</option>
                    <option value="Edit3">Edit3 (Pena / Tulis)</option>
                    <option value="ShieldAlert">ShieldAlert (Perisai)</option>
                    <option value="CheckCircle2">CheckCircle2 (Centang)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1 text-left">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Deskripsi Langkah</label>
                <textarea
                  rows={2}
                  disabled={readOnly}
                  value={step.description}
                  onChange={(e) => {
                    const updated = [...alur];
                    updated[idx].description = e.target.value;
                    setAlur(updated);
                  }}
                  className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs outline-none bg-white font-medium disabled:bg-slate-100 disabled:text-slate-500"
                />
              </div>

              {!readOnly && (
                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => handleUpdateAlur(step)}
                    className="inline-flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold px-4 py-1.5 transition"
                  >
                    Perbarui Langkah #{step.step_number}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
