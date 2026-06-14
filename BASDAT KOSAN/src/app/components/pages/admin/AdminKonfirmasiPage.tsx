import { useState } from 'react';
import { Clock, CheckCircle, XCircle, X, MapPin, Calendar, User } from 'lucide-react';
import { Button } from '../../ui/button';
import { useApp } from '../../../context/AppContext';
import { Booking, formatCurrency } from '../../../data/sampleData';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

export default function AdminKonfirmasiPage() {
  const { bookings, kosts, rooms, updateBookingStatus } = useApp();
  const [confirmModal, setConfirmModal] = useState<{ booking: Booking; action: 'approved' | 'rejected' } | null>(null);
  const [processing, setProcessing] = useState(false);

  const pendingBookings = bookings
    .filter(b => b.status === 'pending')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const handleConfirm = async () => {
    if (!confirmModal) return;
    setProcessing(true);
    await new Promise(r => setTimeout(r, 500));
    updateBookingStatus(confirmModal.booking.id, confirmModal.action);
    setConfirmModal(null);
    setProcessing(false);
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins' }}>Konfirmasi Booking</h1>
        <p className="text-gray-500 text-sm mt-1">
          {pendingBookings.length} booking menunggu konfirmasi
        </p>
      </div>

      {pendingBookings.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="font-semibold text-gray-700 text-lg mb-1">Semua Bersih!</h3>
          <p className="text-gray-400 text-sm">Tidak ada booking yang menunggu konfirmasi.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {pendingBookings.map(booking => {
            const kost = kosts.find(k => k.id === booking.kostId);
            const room = rooms.find(r => r.id === booking.roomId);

            return (
              <div key={booking.id} className="bg-white rounded-2xl border border-yellow-100 shadow-sm overflow-hidden">
                <div className="bg-yellow-50 px-5 py-2.5 flex items-center justify-between border-b border-yellow-100">
                  <div className="flex items-center gap-2 text-yellow-700 text-sm font-medium">
                    <Clock className="w-4 h-4" />
                    Menunggu Konfirmasi
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date(booking.createdAt).toLocaleString('id-ID', {
                      day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                    })}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex flex-col sm:flex-row gap-5">
                    {kost && (
                      <div className="sm:w-32 shrink-0">
                        <ImageWithFallback
                          src={kost.images[0]}
                          alt={kost.name}
                          className="w-full h-24 rounded-xl object-cover"
                        />
                      </div>
                    )}

                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Student Info */}
                      <div>
                        <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-2">Pemohon</p>
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold text-sm flex items-center justify-center shrink-0">
                            {booking.userName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900 text-sm">{booking.userName}</p>
                            <p className="text-xs text-gray-500">Mahasiswa UINSSC</p>
                          </div>
                        </div>
                      </div>

                      {/* Kost Info */}
                      <div>
                        <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-2">Kost & Kamar</p>
                        <p className="font-semibold text-gray-900 text-sm">{booking.kostName}</p>
                        <p className="text-xs text-gray-500">{booking.roomName}</p>
                        {kost && (
                          <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                            <MapPin className="w-3 h-3" />
                            {kost.location}
                          </div>
                        )}
                      </div>

                      {/* Booking Details */}
                      <div>
                        <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-2">Detail Sewa</p>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 text-xs text-gray-600">
                            <Calendar className="w-3.5 h-3.5 text-blue-400" />
                            Mulai: {booking.startDate}
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-gray-600">
                            <Clock className="w-3.5 h-3.5 text-blue-400" />
                            Durasi: {booking.duration} bulan
                          </div>
                        </div>
                      </div>

                      {/* Pricing */}
                      <div>
                        <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-2">Pembayaran</p>
                        {room && (
                          <p className="text-xs text-gray-500">{formatCurrency(room.price)}/bulan × {booking.duration}</p>
                        )}
                        <p className="text-xl font-bold text-blue-600 mt-1">{formatCurrency(booking.totalCost)}</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 mt-5 pt-4 border-t border-gray-50">
                    <Button
                      onClick={() => setConfirmModal({ booking, action: 'approved' })}
                      className="flex-1 gap-2 bg-green-600 hover:bg-green-700 text-white"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Setujui Booking
                    </Button>
                    <Button
                      onClick={() => setConfirmModal({ booking, action: 'rejected' })}
                      variant="outline"
                      className="flex-1 gap-2 border-red-200 text-red-600 hover:bg-red-50"
                    >
                      <XCircle className="w-4 h-4" />
                      Tolak Booking
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Confirm Modal */}
      {confirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/40" onClick={() => !processing && setConfirmModal(null)} />
          <div className="relative bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full">
            <button
              onClick={() => !processing && setConfirmModal(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center"
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>

            <div className="text-center mb-5">
              <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3 ${
                confirmModal.action === 'approved' ? 'bg-green-100' : 'bg-red-100'
              }`}>
                {confirmModal.action === 'approved'
                  ? <CheckCircle className="w-7 h-7 text-green-600" />
                  : <XCircle className="w-7 h-7 text-red-600" />
                }
              </div>
              <h3 className="font-bold text-gray-900 text-lg">
                {confirmModal.action === 'approved' ? 'Setujui Booking?' : 'Tolak Booking?'}
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                {confirmModal.action === 'approved'
                  ? `Booking dari ${confirmModal.booking.userName} untuk ${confirmModal.booking.kostName} akan disetujui.`
                  : `Booking dari ${confirmModal.booking.userName} untuk ${confirmModal.booking.kostName} akan ditolak.`
                }
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-3 mb-5 text-sm text-gray-600 space-y-1.5">
              <div className="flex justify-between">
                <span>Total</span>
                <span className="font-bold text-blue-600">{formatCurrency(confirmModal.booking.totalCost)}</span>
              </div>
              <div className="flex justify-between">
                <span>Durasi</span>
                <span>{confirmModal.booking.duration} bulan</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setConfirmModal(null)} disabled={processing}>
                Batal
              </Button>
              <Button
                className={`flex-1 ${confirmModal.action === 'approved' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'} text-white`}
                onClick={handleConfirm}
                disabled={processing}
              >
                {processing ? 'Memproses...' : (confirmModal.action === 'approved' ? 'Ya, Setujui' : 'Ya, Tolak')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
