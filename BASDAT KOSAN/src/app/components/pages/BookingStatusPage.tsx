import { useState } from 'react';
import { Link } from 'react-router';
import { Clock, CheckCircle, XCircle, MapPin, Calendar, BedDouble, Search, Filter } from 'lucide-react';
import { Button } from '../ui/button';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../data/sampleData';
import { ImageWithFallback } from '../figma/ImageWithFallback';

type StatusFilter = 'all' | 'pending' | 'approved' | 'rejected';

const statusConfig = {
  pending: {
    label: 'Menunggu Konfirmasi',
    color: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    dot: 'bg-yellow-400',
    icon: Clock,
    bgCard: 'border-yellow-100',
  },
  approved: {
    label: 'Disetujui',
    color: 'bg-green-100 text-green-700 border-green-200',
    dot: 'bg-green-400',
    icon: CheckCircle,
    bgCard: 'border-green-100',
  },
  rejected: {
    label: 'Ditolak',
    color: 'bg-red-100 text-red-700 border-red-200',
    dot: 'bg-red-400',
    icon: XCircle,
    bgCard: 'border-red-100',
  },
};

export default function BookingStatusPage() {
  const { currentUser, getBookingsByUserId, kosts } = useApp();
  const [filter, setFilter] = useState<StatusFilter>('all');

  if (!currentUser) return null;

  const allBookings = getBookingsByUserId(currentUser.id).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const filtered = filter === 'all' ? allBookings : allBookings.filter(b => b.status === filter);

  const counts = {
    all: allBookings.length,
    pending: allBookings.filter(b => b.status === 'pending').length,
    approved: allBookings.filter(b => b.status === 'approved').length,
    rejected: allBookings.filter(b => b.status === 'rejected').length,
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins' }}>Status Booking</h1>
        <p className="text-gray-500 text-sm mt-1">Pantau status semua permintaan booking Anda</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {([
          { key: 'all', label: 'Semua', color: 'bg-gray-50 border-gray-200', text: 'text-gray-700' },
          { key: 'pending', label: 'Menunggu', color: 'bg-yellow-50 border-yellow-100', text: 'text-yellow-700' },
          { key: 'approved', label: 'Disetujui', color: 'bg-green-50 border-green-100', text: 'text-green-700' },
          { key: 'rejected', label: 'Ditolak', color: 'bg-red-50 border-red-100', text: 'text-red-700' },
        ] as const).map(item => (
          <button
            key={item.key}
            onClick={() => setFilter(item.key)}
            className={`rounded-2xl p-3 border text-left transition-all ${
              filter === item.key ? `${item.color} ring-2 ring-blue-500` : `${item.color} hover:opacity-80`
            }`}
          >
            <div className={`text-2xl font-bold ${item.text}`}>{counts[item.key]}</div>
            <div className="text-xs text-gray-500 mt-0.5">{item.label}</div>
          </button>
        ))}
      </div>

      {/* Bookings List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
          <Search className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">Tidak ada booking</p>
          <p className="text-gray-400 text-sm mb-4">
            {filter === 'all' ? 'Belum ada booking yang dibuat.' : `Tidak ada booking dengan status "${statusConfig[filter as Exclude<StatusFilter, 'all'>]?.label}".`}
          </p>
          <Link to="/cari-kos">
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">Cari Kost</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(booking => {
            const status = statusConfig[booking.status];
            const StatusIcon = status.icon;
            const kost = kosts.find(k => k.id === booking.kostId);

            return (
              <div key={booking.id} className={`bg-white rounded-2xl border shadow-sm p-5 ${status.bgCard}`}>
                <div className="flex flex-col sm:flex-row gap-4">
                  {kost && (
                    <Link to={`/kos/${kost.id}`} className="shrink-0">
                      <ImageWithFallback
                        src={kost.images[0]}
                        alt={kost.name}
                        className="w-full sm:w-24 h-32 sm:h-20 rounded-xl object-cover"
                      />
                    </Link>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <Link to={`/kos/${booking.kostId}`} className="font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                          {booking.kostName}
                        </Link>
                        <p className="text-sm text-gray-500">{booking.roomName}</p>
                      </div>
                      <span className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border shrink-0 ${status.color}`}>
                        <StatusIcon className="w-3.5 h-3.5" />
                        {status.label}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1.5 text-xs text-gray-500 mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-blue-400" />
                        Mulai: {booking.startDate}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-blue-400" />
                        Durasi: {booking.duration} bulan
                      </div>
                      {kost && (
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-blue-400" />
                          {kost.location}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-gray-50">
                      <div>
                        <span className="text-blue-600 font-bold">{formatCurrency(booking.totalCost)}</span>
                        <span className="text-gray-400 text-xs ml-1">total</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400">
                          {new Date(booking.createdAt).toLocaleDateString('id-ID', {
                            day: 'numeric', month: 'short', year: 'numeric'
                          })}
                        </span>
                        {booking.status === 'rejected' && (
                          <Link to={`/kos/${booking.kostId}`}>
                            <Button variant="outline" size="sm" className="h-7 text-xs">Coba Lagi</Button>
                          </Link>
                        )}
                        {booking.status === 'approved' && (
                          <span className="flex items-center gap-1 text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full">
                            <CheckCircle className="w-3 h-3" /> Aktif
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div className="mt-4 pt-3 border-t border-gray-50">
                  <div className="flex items-center gap-0 text-xs">
                    {[
                      { label: 'Pengajuan', done: true },
                      { label: 'Review', done: booking.status !== 'pending' },
                      { label: booking.status === 'rejected' ? 'Ditolak' : 'Dikonfirmasi', done: booking.status === 'approved' || booking.status === 'rejected', rejected: booking.status === 'rejected' },
                      { label: 'Aktif', done: booking.status === 'approved', hidden: booking.status === 'rejected' },
                    ].filter(s => !s.hidden).map((step, i, arr) => (
                      <div key={i} className="flex items-center flex-1">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                          step.done
                            ? step.rejected
                              ? 'bg-red-500 text-white'
                              : 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-400'
                        }`}>
                          {step.done ? (
                            step.rejected ? <XCircle className="w-3 h-3" /> : <CheckCircle className="w-3 h-3" />
                          ) : (
                            <div className="w-1.5 h-1.5 rounded-full bg-current" />
                          )}
                        </div>
                        <div className="flex-1 flex flex-col items-center">
                          <div className={`h-0.5 w-full ${i < arr.length - 1 ? (step.done ? 'bg-blue-200' : 'bg-gray-200') : ''}`} />
                          <span className={`text-center leading-tight mt-1 ${step.done ? 'text-gray-700' : 'text-gray-400'}`}>{step.label}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
