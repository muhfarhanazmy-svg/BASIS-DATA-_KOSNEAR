import { Link } from 'react-router';
import { Search, BookOpen, MapPin, Star, Clock, CheckCircle, XCircle, Building2, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../data/sampleData';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const statusConfig = {
  pending: { label: 'Menunggu', color: 'bg-yellow-100 text-yellow-700', icon: Clock },
  approved: { label: 'Disetujui', color: 'bg-green-100 text-green-700', icon: CheckCircle },
  rejected: { label: 'Ditolak', color: 'bg-red-100 text-red-700', icon: XCircle },
};

export default function StudentDashboard() {
  const { currentUser, kosts, getBookingsByUserId } = useApp();
  if (!currentUser) return null;

  const myBookings = getBookingsByUserId(currentUser.id);
  const recentBookings = myBookings.slice(-3).reverse();
  const featuredKosts = kosts.filter(k => k.available && k.status === 'active').slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-6 sm:p-8 text-white mb-8 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="relative">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
            <span className="text-2xl font-bold text-white">
              {currentUser.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </span>
          </div>
          <h1 className="text-2xl font-bold mb-1" style={{ fontFamily: 'Poppins' }}>
            Halo, {currentUser.name.split(' ')[0]}! 👋
          </h1>
          <p className="text-blue-100 text-sm mb-6">NIM: {currentUser.nim} · {currentUser.email}</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/cari-kos">
              <Button className="bg-white text-blue-600 hover:bg-blue-50 font-medium gap-2">
                <Search className="w-4 h-4" /> Cari Kost
              </Button>
            </Link>
            <Link to="/status-booking">
              <Button variant="outline" className="border-white/40 text-white hover:bg-white/10 gap-2">
                <BookOpen className="w-4 h-4" /> Status Booking
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Booking', value: myBookings.length, color: 'bg-blue-50', icon: BookOpen, textColor: 'text-blue-600' },
          { label: 'Menunggu', value: myBookings.filter(b => b.status === 'pending').length, color: 'bg-yellow-50', icon: Clock, textColor: 'text-yellow-600' },
          { label: 'Disetujui', value: myBookings.filter(b => b.status === 'approved').length, color: 'bg-green-50', icon: CheckCircle, textColor: 'text-green-600' },
          { label: 'Ditolak', value: myBookings.filter(b => b.status === 'rejected').length, color: 'bg-red-50', icon: XCircle, textColor: 'text-red-600' },
        ].map(stat => (
          <div key={stat.label} className={`${stat.color} rounded-2xl p-4`}>
            <stat.icon className={`w-5 h-5 ${stat.textColor} mb-2`} />
            <div className={`text-2xl font-bold ${stat.textColor}`}>{stat.value}</div>
            <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Bookings */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900" style={{ fontFamily: 'Poppins' }}>Booking Terbaru</h2>
            <Link to="/status-booking">
              <Button variant="ghost" size="sm" className="gap-1 text-blue-600">Lihat Semua <ArrowRight className="w-3.5 h-3.5" /></Button>
            </Link>
          </div>

          {recentBookings.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
              <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">Belum ada booking</p>
              <p className="text-gray-400 text-sm mb-4">Mulai cari kost dan buat booking pertamamu!</p>
              <Link to="/cari-kos">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">Cari Kost</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentBookings.map(booking => {
                const status = statusConfig[booking.status];
                const StatusIcon = status.icon;
                const kost = kosts.find(k => k.id === booking.kostId);
                return (
                  <div key={booking.id} className="bg-white rounded-2xl border border-gray-100 p-4 flex gap-4 hover:shadow-sm transition-shadow">
                    {kost && (
                      <ImageWithFallback
                        src={kost.images[0]}
                        alt={kost.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <div>
                          <p className="font-medium text-gray-900 text-sm line-clamp-1">{booking.kostName}</p>
                          <p className="text-xs text-gray-500">{booking.roomName}</p>
                        </div>
                        <span className={`flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full shrink-0 ${status.color}`}>
                          <StatusIcon className="w-3 h-3" />
                          {status.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span>Mulai: {booking.startDate}</span>
                        <span>·</span>
                        <span>{booking.duration} bulan</span>
                        <span>·</span>
                        <span className="text-blue-600 font-medium">{formatCurrency(booking.totalCost)}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recommended Kosts */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900" style={{ fontFamily: 'Poppins' }}>Rekomendasi</h2>
            <Link to="/cari-kos">
              <Button variant="ghost" size="sm" className="gap-1 text-blue-600">Semua <ArrowRight className="w-3.5 h-3.5" /></Button>
            </Link>
          </div>

          <div className="space-y-3">
            {featuredKosts.map(kost => (
              <Link key={kost.id} to={`/kos/${kost.id}`} className="block">
                <div className="bg-white rounded-2xl border border-gray-100 p-3 flex gap-3 hover:shadow-sm transition-shadow group">
                  <ImageWithFallback
                    src={kost.images[0]}
                    alt={kost.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm line-clamp-1 group-hover:text-blue-600 transition-colors">{kost.name}</p>
                    <div className="flex items-center gap-1 text-xs text-gray-500 my-0.5">
                      <MapPin className="w-3 h-3" />
                      <span>{kost.location}</span>
                      <span>·</span>
                      <span>{kost.distance}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-blue-600 font-semibold text-xs">{formatCurrency(kost.price)}/bln</span>
                      <div className="flex items-center gap-0.5 text-xs text-yellow-600">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        {kost.rating}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
