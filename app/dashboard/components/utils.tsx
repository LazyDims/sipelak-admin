import React from 'react';

export const getStatusBadge = (status: string) => {
  switch (status) {
    case 'Verifikasi Berkas':
      return (
        <span className="inline-flex items-center rounded-md bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-600/10 ring-inset">
          Verifikasi Berkas
        </span>
      );
    case 'Sedang Diproses':
      return (
        <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-600/10 ring-inset">
          Sedang Diproses
        </span>
      );
    case 'Siap Diambil':
      return (
        <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-semibold text-green-700 ring-1 ring-green-600/20 ring-inset">
          Siap Diambil
        </span>
      );
    case 'Ditolak':
      return (
        <span className="inline-flex items-center rounded-md bg-red-50 px-2 py-1 text-xs font-semibold text-red-700 ring-1 ring-red-600/10 ring-inset">
          Ditolak
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center rounded-md bg-gray-50 px-2 py-1 text-xs font-semibold text-gray-600 ring-1 ring-gray-500/10 ring-inset">
          {status}
        </span>
      );
  }
};

export const formatDate = (isoString: string) => {
  try {
    const date = new Date(isoString);
    return (
      date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }) + ' WIB'
    );
  } catch (e) {
    return isoString;
  }
};
