import { useState } from 'react';
import { Search, User, Mail, Phone, Hash, Calendar, BookOpen, Shield } from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { formatCurrency } from '../../../data/sampleData';

export default function AdminUsersPage() {
  const { users, bookings } = useApp();
  const [search, setSearch] = useState('');
  const [filterRole, setFilterRole] = useState<'all' | 'student' | 'admin'>('student');
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.nim.toLowerCase().includes(search.toLowerCase());
    const matchRole = filterRole === 'all' || u.role === filterRole;
    return matchSearch && matchRole;
  });

  const selectedUser = users.find(u => u.id === selected);
  const userBookings = selected ? bookings.filter(b => b.userId === selected) : [];

  const counts = {
    all: users.length,
    student: users.filter(u => u.role === 'student').length,
    admin: users.filter(u => u.role === 'admin').length,
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins' }}>Data User</h1>
        <p className="text-gray-500 text-sm mt-1">{users.length} pengguna terdaftar</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { key: 'all', label: 'Total', icon: User, color: 'bg-gray-50 text-gray-700 border-gray-200' },
          { key: 'student', label: 'Mahasiswa', icon: User, color: 'bg-blue-50 text-blue-700 border-blue-100' },
          { key: 'admin', label: 'Admin', icon: Shield, color: 'bg-purple-50 text-purple-700 border-purple-100' },
        ].map(stat => {
          const Icon = stat.icon;
          return (
            <div key={stat.key} className={`rounded-2xl p-4 border ${stat.color.split(' ').slice(0, 1).join(' ')} border-${stat.color.split(' ')[2]}`}>
              <Icon className={`w-4 h-4 mb-2 ${stat.color.split(' ')[1]}`} />
              <div className={`text-2xl font-bold ${stat.color.split(' ')[1]}`}>{counts[stat.key as keyof typeof counts]}</div>
              <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* User List */}
        <div className="lg:col-span-2">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Cari nama, email, atau NIM..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl bg-white text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex gap-1 bg-gray-100 rounded-xl p-0.5">
              {(['all', 'student', 'admin'] as const).map(role => (
                <button
                  key={role}
                  onClick={() => setFilterRole(role)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    filterRole === role ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'
                  }`}
                >
                  {role === 'all' ? 'Semua' : role === 'student' ? 'Mahasiswa' : 'Admin'}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {['Pengguna', 'NIM', 'No. HP', 'Peran', 'Bergabung', 'Booking'].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map(user => {
                    const userBkgs = bookings.filter(b => b.userId === user.id);
                    return (
                      <tr
                        key={user.id}
                        className={`hover:bg-gray-50 transition-colors cursor-pointer ${selected === user.id ? 'bg-blue-50' : ''}`}
                        onClick={() => setSelected(selected === user.id ? null : user.id)}
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                              user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                            }`}>
                              {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                              <p className="text-xs text-gray-500 truncate">{user.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">{user.nim}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{user.phone}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                            user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {user.role === 'admin' ? 'Admin' : 'Mahasiswa'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-500 whitespace-nowrap">
                          {new Date(user.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </td>
                        <td className="px-4 py-3">
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                            userBkgs.length > 0 ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                          }`}>
                            {userBkgs.length}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-4 py-12 text-center text-gray-400 text-sm">Tidak ada user ditemukan</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* User Detail */}
        <div>
          {selectedUser ? (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
              {/* Header */}
              <div className={`p-5 text-center ${selectedUser.role === 'admin' ? 'bg-gradient-to-br from-purple-600 to-indigo-700' : 'bg-gradient-to-br from-blue-600 to-indigo-700'} text-white`}>
                <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-xl font-bold mx-auto mb-2">
                  {selectedUser.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <h3 className="font-bold text-lg">{selectedUser.name}</h3>
                <p className="text-blue-100 text-xs">{selectedUser.role === 'admin' ? 'Administrator' : 'Mahasiswa UINSSC'}</p>
              </div>

              {/* Info */}
              <div className="p-4 space-y-3">
                {[
                  { icon: Mail, label: 'Email', value: selectedUser.email },
                  { icon: Phone, label: 'HP', value: selectedUser.phone },
                  { icon: Hash, label: 'NIM', value: selectedUser.nim },
                  { icon: Calendar, label: 'Bergabung', value: new Date(selectedUser.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) },
                ].map(item => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-start gap-2.5">
                      <Icon className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs text-gray-400">{item.label}</p>
                        <p className="text-sm text-gray-900 font-medium break-all">{item.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Booking History */}
              {userBookings.length > 0 && (
                <div className="border-t border-gray-50 p-4">
                  <p className="text-xs font-medium text-gray-500 mb-3 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" /> Riwayat Booking ({userBookings.length})
                  </p>
                  <div className="space-y-2">
                    {userBookings.map(b => (
                      <div key={b.id} className="flex items-center justify-between text-xs">
                        <span className="text-gray-600 truncate mr-2">{b.kostName}</span>
                        <span className={`font-medium px-1.5 py-0.5 rounded shrink-0 ${
                          b.status === 'approved' ? 'bg-green-100 text-green-700'
                          : b.status === 'rejected' ? 'bg-red-100 text-red-700'
                          : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {b.status === 'approved' ? '✓' : b.status === 'rejected' ? '✗' : '⏳'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center text-gray-400 sticky top-24">
              <User className="w-10 h-10 mx-auto mb-2 text-gray-300" />
              <p className="text-sm">Pilih pengguna untuk melihat detail</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
