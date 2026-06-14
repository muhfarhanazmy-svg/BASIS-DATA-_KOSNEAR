import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { MapPin, Calendar, Clock, CreditCard, CheckCircle, ChevronRight, AlertCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../data/sampleData';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export default function BookingPage() {
  const { id: roomId } = useParams();
  const { currentUser, rooms, kosts, addBooking } = useApp();
  const navigate = useNavigate();

  const room = rooms.find(r => r.id === roomId);
  const kost = kosts.find(k => k.id === room?.kostId);

  const [startDate, setStartDate] = useState('');
  const [duration, setDuration] = useState(6);
  const [paymentMethod, setPaymentMethod] = useState('transfer');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!room || !kost || !currentUser) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-3" />
        <h2 className="text-lg font-bold text-gray-700 mb-4">Data tidak ditemukan</h2>
        <Link to="/cari-kos">
          <Button className="bg-blue-600 hover:bg-blue-700">Cari Kost</Button>
        </Link>
      </div>
    );
  }

  const totalCost = room.price * duration;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate) return;
    setLoading(true);

    await new Promise(r => setTimeout(r, 800));

    addBooking({
      userId: currentUser.id,
      userName: currentUser.name,
      kostId: kost.id,
      kostName: kost.name,
      roomId: room.id,
      roomName: room.name,
      startDate,
      duration,
      status: 'pending',
      totalCost,
    });

    setSubmitted(true);
    setLoading(false);
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Poppins' }}>Booking Berhasil!</h2>
          <p className="text-gray-500 mb-2">Permintaan booking Anda telah dikirim.</p>
          <p className="text-gray-500 text-sm mb-6">Admin akan mengkonfirmasi booking Anda dalam 1x24 jam.</p>
          <div className="bg-gray-50 rounded-xl p-4 mb-6 text-left">
            <p className="text-sm text-gray-600"><span className="font-medium">Kost:</span> {kost.name}</p>
            <p className="text-sm text-gray-600 mt-1"><span className="font-medium">Kamar:</span> {room.name}</p>
            <p className="text-sm text-gray-600 mt-1"><span className="font-medium">Mulai:</span> {startDate}</p>
            <p className="text-sm text-gray-600 mt-1"><span className="font-medium">Durasi:</span> {duration} bulan</p>
            <p className="text-sm font-semibold text-blue-600 mt-2">Total: {formatCurrency(totalCost)}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/status-booking" className="flex-1">
              <Button className="w-full bg-blue-600 hover:bg-blue-700">Lihat Status Booking</Button>
            </Link>
            <Link to="/cari-kos" className="flex-1">
              <Button variant="outline" className="w-full">Cari Kost Lain</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-6">
        <Link to={`/kos/${kost.id}`} className="hover:text-blue-600">{kost.name}</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900 font-medium">Form Booking</span>
      </div>

      <h1 className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Poppins' }}>Konfirmasi Booking</h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Form */}
        <div className="lg:col-span-3 space-y-5">
          {/* Room Summary */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h2 className="font-semibold text-gray-900 mb-4">Kamar Dipilih</h2>
            <div className="flex gap-4">
              <ImageWithFallback
                src={room.images[0]}
                alt={room.name}
                className="w-20 h-16 rounded-xl object-cover shrink-0"
              />
              <div>
                <p className="font-medium text-gray-900">{room.name}</p>
                <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3" /> {kost.location} · {kost.distance} dari UINSSC
                </p>
                <p className="text-blue-600 font-bold mt-1">{formatCurrency(room.price)}/bulan</p>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h2 className="font-semibold text-gray-900 mb-4">Detail Sewa</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Tanggal Mulai Sewa</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="date"
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    required
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Durasi Sewa</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <select
                    value={duration}
                    onChange={e => setDuration(Number(e.target.value))}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 9, 12].map(d => (
                      <option key={d} value={d}>{d} bulan</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Metode Pembayaran</label>
                <div className="space-y-2">
                  {[
                    { value: 'transfer', label: 'Transfer Bank', desc: 'BCA / BNI / Mandiri / BRI' },
                    { value: 'cash', label: 'Tunai', desc: 'Bayar langsung ke pemilik' },
                    { value: 'qris', label: 'QRIS', desc: 'Semua dompet digital' },
                  ].map(opt => (
                    <label key={opt.value} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${paymentMethod === opt.value ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                      <input
                        type="radio"
                        name="payment"
                        value={opt.value}
                        checked={paymentMethod === opt.value}
                        onChange={e => setPaymentMethod(e.target.value)}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                      />
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-gray-500" />
                        <div>
                          <span className="text-sm font-medium text-gray-900">{opt.label}</span>
                          <span className="text-xs text-gray-400 ml-2">{opt.desc}</span>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Catatan (Opsional)</label>
                <textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  rows={3}
                  placeholder="Tambahkan catatan untuk pemilik kost..."
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none placeholder-gray-400"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading || !startDate}
              className="w-full mt-5 bg-blue-600 hover:bg-blue-700 h-11 rounded-xl font-medium"
            >
              {loading ? 'Memproses...' : 'Konfirmasi Booking'}
            </Button>
          </form>
        </div>

        {/* Summary Sidebar */}
        <div className="lg:col-span-2">
          <div className="sticky top-24 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h2 className="font-semibold text-gray-900 mb-4">Ringkasan Booking</h2>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">{kost.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Kamar</span>
                <span className="text-gray-900 font-medium">{room.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Harga/bulan</span>
                <span className="text-gray-900 font-medium">{formatCurrency(room.price)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Durasi</span>
                <span className="text-gray-900 font-medium">{duration} bulan</span>
              </div>
              {startDate && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Mulai</span>
                  <span className="text-gray-900 font-medium">{startDate}</span>
                </div>
              )}
            </div>

            <div className="border-t border-gray-100 pt-3">
              <div className="flex justify-between">
                <span className="font-semibold text-gray-900">Total</span>
                <span className="font-bold text-blue-600 text-lg">{formatCurrency(totalCost)}</span>
              </div>
              <p className="text-xs text-gray-400 mt-1 text-right">Termasuk pajak & biaya admin</p>
            </div>

            <div className="mt-4 bg-yellow-50 border border-yellow-100 rounded-xl p-3">
              <p className="text-xs text-yellow-800">
                <span className="font-medium">⚠️ Perhatian:</span> Booking akan dikonfirmasi admin dalam 1x24 jam. Pembayaran dilakukan setelah booking disetujui.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
