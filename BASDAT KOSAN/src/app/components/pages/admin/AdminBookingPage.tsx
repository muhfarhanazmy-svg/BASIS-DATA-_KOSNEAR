import { useState } from 'react';
import { Search, Eye, X, Clock, CheckCircle, XCircle, Filter } from 'lucide-react';
import { Button } from '../../ui/button';
import { useApp } from '../../../context/AppContext';
import { Booking, formatCurrency } from '../../../data/sampleData';

const statusConfig = {
  pending: { label: 'Menunggu', color: 'bg-yellow-100 text-yellow-700', icon: Clock },
  approved: { label: 'Disetujui', color: 'bg-green-100 text-green-700', icon: CheckCircle },
  rejected: { label: 'Ditolak', color: 'bg-red-100 text-red-700', icon: XCircle },
};

export default function AdminBookingPage() {
  const { bookings, kosts } = useApp();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | Booking['status']>('all');
  const [viewBooking, setViewBooking] = useState<Booking | null>(null);
  const [page, setPage] = useState(1);
  const PER_PAGE = 10;

  const filtered = bookings.filter(b => {
    const matchSearch = b.userName.toLowerCase().includes(search.toLowerCase()) ||
      b.kostName.toLowerCase().includes(search.toLowerCase()) ||
      b.roomName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || b.status === filterStatus;
    return matchSearch && matchStatus;
  }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const counts = {
    all: bookings.length,
    pending: bookings.filter(b => b.status === 'pending').length,
    approved: bookings.filter(b => b.status === 'approved').length,
    rejected: bookings.filter(b => b.status === 'rejected').length,
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins' }}>Kelola Booking</h1>
          <p className="text-gray-500 text-sm mt-1">{bookings.length} total booking</p>
        </div>
      </div>

      {/* Status Tabs */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
        {([
          { key: 'all', label: 'Semua' },
          { key: 'pending', label: 'Menunggu' },
          { key: 'approved', label: 'Disetujui' },
          { key: 'rejected', label: 'Ditolak' },
        ] as const).map(tab => (
          <button
            key={tab.key}
            onClick={() => { setFilterStatus(tab.key); setPage(1); }}
            className={`flex items-center gap-1.5 text-sm px-4 py-2 rounded-xl font-medium shrink-0 transition-colors ${
              filterStatus === tab.key
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {tab.label}
            <span className={`text-xs px-1.5 py-0.5 rounded-full ${filterStatus === tab.key ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'}`}>
              {counts[tab.key]}
            </span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
          placeholder="Cari nama mahasiswa atau nama kost..."
          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl bg-white text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 max-w-md"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {['Mahasiswa', 'Kost & Kamar', 'Tanggal Mulai', 'Durasi', 'Total', 'Booking Dibuat', 'Status', 'Aksi'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginated.map(b => {
                const status = statusConfig[b.status];
                const StatusIcon = status.icon;
                return (
                  <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center shrink-0">
                          {b.userName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </div>
                        <span className="text-sm font-medium text-gray-900 whitespace-nowrap">{b.userName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-gray-900 font-medium truncate max-w-[180px]">{b.kostName}</p>
                      <p className="text-xs text-gray-500">{b.roomName}</p>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{b.startDate}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{b.duration} bulan</td>
                    <td className="px-4 py-3 text-sm font-medium text-blue-600 whitespace-nowrap">{formatCurrency(b.totalCost)}</td>
                    <td className="px-4 py-3 text-xs text-gray-500 whitespace-nowrap">
                      {new Date(b.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full w-fit ${status.color}`}>
                        <StatusIcon className="w-3 h-3" />
                        {status.label}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => setViewBooking(b)}
                        className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-blue-50 hover:border-blue-300 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5 text-blue-600" />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-gray-400 text-sm">Tidak ada data booking</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3 border-t border-gray-50">
            <p className="text-xs text-gray-500">
              Menampilkan {(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, filtered.length)} dari {filtered.length}
            </p>
            <div className="flex gap-1">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-1.5 text-xs rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
              >
                ← Prev
              </button>
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-3 py-1.5 text-xs rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* View Modal */}
      {viewBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/40" onClick={() => setViewBooking(null)} />
          <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-sm">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900">Detail Booking</h2>
              <button onClick={() => setViewBooking(null)} className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3">
              {[
                { label: 'Mahasiswa', value: viewBooking.userName },
                { label: 'Kost', value: viewBooking.kostName },
                { label: 'Kamar', value: viewBooking.roomName },
                { label: 'Tanggal Mulai', value: viewBooking.startDate },
                { label: 'Durasi', value: `${viewBooking.duration} bulan` },
                { label: 'Total', value: formatCurrency(viewBooking.totalCost) },
                { label: 'Dibuat', value: new Date(viewBooking.createdAt).toLocaleString('id-ID') },
              ].map(item => (
                <div key={item.label} className="flex items-start justify-between gap-3">
                  <span className="text-sm text-gray-500 shrink-0">{item.label}</span>
                  <span className="text-sm font-medium text-gray-900 text-right">{item.value}</span>
                </div>
              ))}
              <div className="flex items-start justify-between gap-3 pt-2 border-t border-gray-50">
                <span className="text-sm text-gray-500">Status</span>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusConfig[viewBooking.status].color}`}>
                  {statusConfig[viewBooking.status].label}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
