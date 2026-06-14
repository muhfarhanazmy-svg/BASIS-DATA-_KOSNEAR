import { useState } from 'react';
import { User, Mail, Phone, Hash, Edit3, Save, X, LogOut, BookOpen, Star, Settings } from 'lucide-react';
import { Button } from '../ui/button';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router';
import { formatCurrency } from '../../data/sampleData';

export default function ProfilePage() {
  const { currentUser, logout, getBookingsByUserId } = useApp();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    nim: currentUser?.nim || '',
  });

  if (!currentUser) return null;

  const myBookings = getBookingsByUserId(currentUser.id);
  const approvedBookings = myBookings.filter(b => b.status === 'approved');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSave = () => {
    // In a real app this would update the user in the context
    setEditing(false);
  };

  const initials = currentUser.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Poppins' }}>Profil Saya</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
              {initials}
            </div>
            <h2 className="font-bold text-gray-900 text-lg" style={{ fontFamily: 'Poppins' }}>{currentUser.name}</h2>
            <p className="text-gray-500 text-sm mt-1">{currentUser.email}</p>
            <div className="mt-3">
              <span className="inline-block bg-blue-100 text-blue-700 text-xs font-medium px-3 py-1 rounded-full">
                🎓 Mahasiswa UINSSC
              </span>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-50 grid grid-cols-3 gap-3">
              {[
                { label: 'Booking', value: myBookings.length },
                { label: 'Aktif', value: approvedBookings.length },
                { label: 'Ulasan', value: 0 },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="text-xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-2">
              <Button
                variant="outline"
                className="w-full gap-2 text-gray-700"
                onClick={() => setEditing(!editing)}
              >
                <Edit3 className="w-4 h-4" />
                {editing ? 'Batal Edit' : 'Edit Profil'}
              </Button>
              <Button
                variant="outline"
                className="w-full gap-2 text-red-600 border-red-200 hover:bg-red-50"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mt-4">
            <h3 className="font-semibold text-gray-900 mb-3 text-sm">Menu Cepat</h3>
            <div className="space-y-1">
              {[
                { icon: BookOpen, label: 'Status Booking', to: '/status-booking', count: myBookings.filter(b => b.status === 'pending').length },
                { icon: Star, label: 'Kost Favorit', to: '/cari-kos', count: 0 },
                { icon: Settings, label: 'Pengaturan', to: '#', count: 0 },
              ].map(item => (
                <a
                  key={item.label}
                  href={item.to}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <item.icon className="w-4 h-4 text-gray-500 group-hover:text-blue-600" />
                    <span className="text-sm text-gray-700">{item.label}</span>
                  </div>
                  {item.count > 0 && (
                    <span className="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full font-medium">{item.count}</span>
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-gray-900" style={{ fontFamily: 'Poppins' }}>Informasi Pribadi</h2>
              {editing && (
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => setEditing(false)} className="gap-1.5">
                    <X className="w-3.5 h-3.5" /> Batal
                  </Button>
                  <Button size="sm" onClick={handleSave} className="gap-1.5 bg-blue-600 hover:bg-blue-700">
                    <Save className="w-3.5 h-3.5" /> Simpan
                  </Button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { icon: User, label: 'Nama Lengkap', key: 'name' },
                { icon: Mail, label: 'Email', key: 'email' },
                { icon: Phone, label: 'Nomor HP', key: 'phone' },
                { icon: Hash, label: 'NIM', key: 'nim' },
              ].map(field => {
                const Icon = field.icon;
                return (
                  <div key={field.key}>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">{field.label}</label>
                    {editing ? (
                      <div className="relative">
                        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          value={(form as Record<string, string>)[field.key]}
                          onChange={e => setForm(prev => ({ ...prev, [field.key]: e.target.value }))}
                          className="w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    ) : (
                      <div className="flex items-center gap-2.5 px-3 py-2.5 bg-gray-50 rounded-xl">
                        <Icon className="w-4 h-4 text-gray-400 shrink-0" />
                        <span className="text-sm text-gray-900">{(currentUser as Record<string, string>)[field.key] || '-'}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-gray-50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-500">Bergabung Sejak</p>
                  <p className="text-sm text-gray-900 mt-1">
                    {new Date(currentUser.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs bg-green-100 text-green-700 px-3 py-1.5 rounded-full">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                    Akun Aktif
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Bookings Summary */}
          {myBookings.length > 0 && (
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Poppins' }}>Riwayat Booking</h2>
              <div className="space-y-3">
                {myBookings.slice(-3).reverse().map(booking => (
                  <div key={booking.id} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{booking.kostName}</p>
                      <p className="text-xs text-gray-500">{booking.roomName} · {booking.duration} bulan</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-blue-600">{formatCurrency(booking.totalCost)}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        booking.status === 'approved' ? 'bg-green-100 text-green-700'
                        : booking.status === 'rejected' ? 'bg-red-100 text-red-700'
                        : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {booking.status === 'approved' ? 'Disetujui' : booking.status === 'rejected' ? 'Ditolak' : 'Menunggu'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Security */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Poppins' }}>Keamanan</h2>
            <div className="flex items-center justify-between py-3 border-b border-gray-50">
              <div>
                <p className="text-sm font-medium text-gray-900">Password</p>
                <p className="text-xs text-gray-500 mt-0.5">Ganti password secara berkala</p>
              </div>
              <Button variant="outline" size="sm">Ubah Password</Button>
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-medium text-gray-900">Notifikasi Email</p>
                <p className="text-xs text-gray-500 mt-0.5">Terima update status booking</p>
              </div>
              <div className="w-10 h-5 bg-blue-600 rounded-full relative cursor-pointer">
                <div className="w-4 h-4 bg-white rounded-full absolute right-0.5 top-0.5 shadow-sm" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
