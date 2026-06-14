import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Home, Mail, Lock, Eye, EyeOff, User, Phone, Hash, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { useApp } from '../../context/AppContext';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', nim: '', password: '', confirmPassword: '' });
  const [showPw, setShowPw] = useState(false);
  const [showCpw, setShowCpw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useApp();
  const navigate = useNavigate();

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      setError('Password dan konfirmasi password tidak cocok.');
      return;
    }
    if (form.password.length < 8) {
      setError('Password minimal 8 karakter.');
      return;
    }

    setLoading(true);
    await new Promise(r => setTimeout(r, 600));

    const user = register({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      nim: form.nim.trim(),
      password: form.password,
    });

    if (user) {
      navigate('/dashboard');
    } else {
      setError('Email sudah terdaftar. Gunakan email lain atau masuk ke akun Anda.');
    }
    setLoading(false);
  };

  const fields = [
    { key: 'name', label: 'Nama Lengkap', placeholder: 'Contoh: Ahmad Fauzi', icon: User, type: 'text' },
    { key: 'email', label: 'Email', placeholder: 'nama@uinssc.ac.id', icon: Mail, type: 'email' },
    { key: 'phone', label: 'Nomor HP', placeholder: '08xxxxxxxxxx', icon: Phone, type: 'tel' },
    { key: 'nim', label: 'NIM (Nomor Induk Mahasiswa)', placeholder: '2022110001', icon: Hash, type: 'text' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <Home className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-gray-900 text-xl" style={{ fontFamily: 'Poppins' }}>
              FindUrKost <span className="text-blue-600">UINSSC</span>
            </span>
          </Link>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins' }}>Buat Akun Baru</h2>
            <p className="text-gray-500 text-sm mt-1">Daftar gratis dan mulai cari kost impianmu!</p>
          </div>

          {error && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 mb-5 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map(field => {
              const Icon = field.icon;
              return (
                <div key={field.key}>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{field.label}</label>
                  <div className="relative">
                    <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type={field.type}
                      value={(form as Record<string, string>)[field.key]}
                      onChange={update(field.key)}
                      placeholder={field.placeholder}
                      required
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
                    />
                  </div>
                </div>
              );
            })}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={showPw ? 'text' : 'password'}
                  value={form.password}
                  onChange={update('password')}
                  placeholder="Minimal 8 karakter"
                  required
                  className="w-full pl-10 pr-10 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {form.password && (
                <div className="flex items-center gap-1 mt-1">
                  <CheckCircle className={`w-3 h-3 ${form.password.length >= 8 ? 'text-green-500' : 'text-gray-300'}`} />
                  <span className={`text-xs ${form.password.length >= 8 ? 'text-green-600' : 'text-gray-400'}`}>Minimal 8 karakter</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Konfirmasi Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={showCpw ? 'text' : 'password'}
                  value={form.confirmPassword}
                  onChange={update('confirmPassword')}
                  placeholder="Ulangi password"
                  required
                  className="w-full pl-10 pr-10 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
                />
                <button type="button" onClick={() => setShowCpw(!showCpw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {showCpw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {form.confirmPassword && (
                <div className="flex items-center gap-1 mt-1">
                  <CheckCircle className={`w-3 h-3 ${form.password === form.confirmPassword ? 'text-green-500' : 'text-red-400'}`} />
                  <span className={`text-xs ${form.password === form.confirmPassword ? 'text-green-600' : 'text-red-500'}`}>
                    {form.password === form.confirmPassword ? 'Password cocok' : 'Password tidak cocok'}
                  </span>
                </div>
              )}
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11 rounded-xl font-medium mt-2"
            >
              {loading ? 'Mendaftar...' : 'Daftar Sekarang'}
            </Button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Sudah punya akun?{' '}
            <Link to="/login" className="text-blue-600 font-medium hover:underline">Masuk di sini</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
