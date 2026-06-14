import { Link } from 'react-router';
import { Building2, BedDouble, ClipboardList, Clock, TrendingUp, Users, CheckCircle, XCircle, ArrowUpRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { useApp } from '../../../context/AppContext';
import { formatCurrency } from '../../../data/sampleData';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

const monthlyData = [
  { month: 'Jan', revenue: 8500000, bookings: 9 },
  { month: 'Feb', revenue: 12000000, bookings: 13 },
  { month: 'Mar', revenue: 9800000, bookings: 11 },
  { month: 'Apr', revenue: 15200000, bookings: 16 },
  { month: 'Mei', revenue: 13700000, bookings: 14 },
  { month: 'Jun', revenue: 18900000, bookings: 20 },
];

const COLORS = ['#2563EB', '#10B981', '#EF4444', '#F59E0B'];

export default function AdminDashboard() {
  const { kosts, rooms, bookings, users } = useApp();

  const activeBookings = bookings.filter(b => b.status === 'approved').length;
  const pendingBookings = bookings.filter(b => b.status === 'pending').length;
  const totalRevenue = bookings.filter(b => b.status === 'approved').reduce((sum, b) => sum + b.totalCost, 0);
  const students = users.filter(u => u.role === 'student').length;

  const statusData = [
    { name: 'Disetujui', value: bookings.filter(b => b.status === 'approved').length },
    { name: 'Ditolak', value: bookings.filter(b => b.status === 'rejected').length },
    { name: 'Menunggu', value: pendingBookings },
  ];

  const recentBookings = [...bookings]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const statCards = [
    { label: 'Total Kost', value: kosts.length, icon: Building2, color: 'bg-blue-50 text-blue-600', trend: '+2 bulan ini' },
    { label: 'Total Kamar', value: rooms.length, icon: BedDouble, color: 'bg-indigo-50 text-indigo-600', trend: `${rooms.filter(r => r.available).length} tersedia` },
    { label: 'Booking Aktif', value: activeBookings, icon: CheckCircle, color: 'bg-green-50 text-green-600', trend: `+${pendingBookings} pending` },
    { label: 'Mahasiswa', value: students, icon: Users, color: 'bg-purple-50 text-purple-600', trend: 'terdaftar' },
    { label: 'Booking Pending', value: pendingBookings, icon: Clock, color: 'bg-yellow-50 text-yellow-600', trend: 'perlu konfirmasi', urgent: pendingBookings > 0 },
    { label: 'Total Pendapatan', value: formatCurrency(totalRevenue), icon: TrendingUp, color: 'bg-teal-50 text-teal-600', trend: 'dari booking aktif', wide: true },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins' }}>Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Selamat datang di panel admin FindUrKost UINSSC</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
        {statCards.filter(s => !s.wide).map(stat => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className={`bg-white rounded-2xl p-4 border shadow-sm ${stat.urgent ? 'border-yellow-200 ring-1 ring-yellow-200' : 'border-gray-100'}`}>
              <div className={`w-9 h-9 rounded-xl ${stat.color.split(' ')[0]} flex items-center justify-center mb-3`}>
                <Icon className={`w-4 h-4 ${stat.color.split(' ')[1]}`} />
              </div>
              <div className="text-xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
              <div className="text-xs text-gray-400 mt-1">{stat.trend}</div>
            </div>
          );
        })}
        {statCards.filter(s => s.wide).map(stat => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-4 text-white">
              <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center mb-3">
                <Icon className="w-4 h-4 text-white" />
              </div>
              <div className="text-xl font-bold">{stat.value}</div>
              <div className="text-xs text-blue-100 mt-0.5">{stat.label}</div>
              <div className="text-xs text-blue-200 mt-1">{stat.trend}</div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900" style={{ fontFamily: 'Poppins' }}>Pendapatan Bulanan</h2>
            <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full font-medium">+24% vs bulan lalu</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} tickFormatter={v => `${(v / 1000000).toFixed(0)}jt`} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v: number) => formatCurrency(v)} labelStyle={{ fontWeight: 600 }} />
              <Bar dataKey="revenue" fill="#2563EB" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Booking Status Pie */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Poppins' }}>Status Booking</h2>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie data={statusData} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3} dataKey="value">
                {statusData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {statusData.map((item, i) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-gray-600">{item.name}</span>
                </div>
                <span className="font-semibold text-gray-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Booking Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Poppins' }}>Tren Booking</h2>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Line type="monotone" dataKey="bookings" stroke="#2563EB" strokeWidth={2.5} dot={{ r: 4, fill: '#2563EB' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pending Bookings Alert */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900" style={{ fontFamily: 'Poppins' }}>Perlu Konfirmasi</h2>
            {pendingBookings > 0 && (
              <span className="text-xs bg-yellow-100 text-yellow-700 px-2.5 py-1 rounded-full font-medium">{pendingBookings} pending</span>
            )}
          </div>
          <div className="space-y-2">
            {bookings.filter(b => b.status === 'pending').slice(0, 4).map(b => {
              const kost = kosts.find(k => k.id === b.kostId);
              return (
                <div key={b.id} className="flex items-center gap-3 p-2.5 bg-yellow-50 rounded-xl">
                  {kost && (
                    <ImageWithFallback src={kost.images[0]} alt={kost.name} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-900 truncate">{b.userName}</p>
                    <p className="text-xs text-gray-500 truncate">{b.kostName}</p>
                  </div>
                  <Link to="/admin/konfirmasi" className="text-xs bg-yellow-500 text-white px-2 py-1 rounded-lg hover:bg-yellow-600 transition-colors shrink-0">
                    Review
                  </Link>
                </div>
              );
            })}
            {pendingBookings === 0 && (
              <div className="text-center py-6 text-gray-400 text-sm">
                <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-400" />
                Semua booking sudah dikonfirmasi
              </div>
            )}
          </div>
          {pendingBookings > 0 && (
            <Link to="/admin/konfirmasi" className="flex items-center justify-center gap-1.5 mt-3 text-sm text-blue-600 hover:underline">
              Lihat Semua <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Recent Bookings Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-50">
          <h2 className="font-semibold text-gray-900" style={{ fontFamily: 'Poppins' }}>Booking Terbaru</h2>
          <Link to="/admin/booking" className="text-sm text-blue-600 hover:underline flex items-center gap-1">
            Lihat Semua <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                {['Mahasiswa', 'Kost', 'Kamar', 'Mulai', 'Durasi', 'Total', 'Status'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentBookings.map(booking => (
                <tr key={booking.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{booking.userName}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 max-w-[140px] truncate">{booking.kostName}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{booking.roomName}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{booking.startDate}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{booking.duration} bln</td>
                  <td className="px-4 py-3 text-sm font-medium text-blue-600">{formatCurrency(booking.totalCost)}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      booking.status === 'approved' ? 'bg-green-100 text-green-700'
                      : booking.status === 'rejected' ? 'bg-red-100 text-red-700'
                      : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {booking.status === 'approved' ? 'Disetujui' : booking.status === 'rejected' ? 'Ditolak' : 'Menunggu'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
