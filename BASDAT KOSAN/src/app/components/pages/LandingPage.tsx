import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import {
  Search, MapPin, DollarSign, Star, Wifi, AirVent, ShowerHead, Car,
  WashingMachine, ChefHat, Shield, ArrowRight, CheckCircle, Users,
  Building2, Heart, Phone, Mail, Instagram, Twitter, Facebook,
  Home, BedDouble
} from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../data/sampleData';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import Navbar from '../layouts/Navbar';

const facilityIcons: Record<string, React.ReactNode> = {
  'WiFi': <Wifi className="w-4 h-4" />,
  'AC': <AirVent className="w-4 h-4" />,
  'Kamar Mandi Dalam': <ShowerHead className="w-4 h-4" />,
  'Parkir': <Car className="w-4 h-4" />,
  'Laundry': <WashingMachine className="w-4 h-4" />,
  'Dapur': <ChefHat className="w-4 h-4" />,
  'Keamanan 24 Jam': <Shield className="w-4 h-4" />,
  'Dapur Bersama': <ChefHat className="w-4 h-4" />,
  'Parkir Motor': <Car className="w-4 h-4" />,
  'Parkir Mobil': <Car className="w-4 h-4" />,
};

const categories = [
  { label: 'Kost Putra', value: 'putra', color: 'bg-blue-100 text-blue-700', icon: '👨‍🎓' },
  { label: 'Kost Putri', value: 'putri', color: 'bg-pink-100 text-pink-700', icon: '👩‍🎓' },
  { label: 'Kost Campur', value: 'campur', color: 'bg-purple-100 text-purple-700', icon: '🏠' },
  { label: 'Kost Syariah', value: 'syariah', color: 'bg-green-100 text-green-700', icon: '🕌' },
  { label: 'Kost Eksklusif', value: 'eksklusif', color: 'bg-amber-100 text-amber-700', icon: '⭐' },
  { label: 'Kost Murah', value: 'murah', color: 'bg-teal-100 text-teal-700', icon: '💰' },
];

const whyChooseUs = [
  { icon: Search, title: 'Mudah Dicari', desc: 'Temukan kost impian dengan filter lengkap — lokasi, harga, fasilitas.', color: 'bg-blue-50 text-blue-600' },
  { icon: CheckCircle, title: 'Terverifikasi', desc: 'Semua kost telah diverifikasi dan terpercaya untuk mahasiswa UINSSC.', color: 'bg-green-50 text-green-600' },
  { icon: Star, title: 'Ulasan Terpercaya', desc: 'Baca ulasan nyata dari mahasiswa yang pernah tinggal.', color: 'bg-yellow-50 text-yellow-600' },
  { icon: Shield, title: 'Booking Aman', desc: 'Proses booking online yang aman dan transparan.', color: 'bg-purple-50 text-purple-600' },
  { icon: MapPin, title: 'Dekat Kampus', desc: 'Hanya kost yang berlokasi di sekitar kampus UINSSC.', color: 'bg-red-50 text-red-600' },
  { icon: DollarSign, title: 'Harga Terjangkau', desc: 'Pilihan kost mulai dari harga ekonomis hingga eksklusif.', color: 'bg-teal-50 text-teal-600' },
];

const testimonials = [
  { name: 'Andi Firmansyah', program: 'Teknik Informatika', rating: 5, avatar: 'AF', color: 'bg-blue-100 text-blue-700', review: 'FindUrKost memudahkan saya cari kost dekat kampus! Prosesnya gampang banget, informasinya lengkap dan akurat. Highly recommended!' },
  { name: 'Siti Nurhaliza', program: 'Komunikasi Digital', rating: 5, avatar: 'SN', color: 'bg-pink-100 text-pink-700', review: 'Saya menemukan kost putri idaman dalam waktu singkat. Foto, harga, dan fasilitas semuanya jelas. Terima kasih FindUrKost!' },
  { name: 'Budi Santoso', program: 'Ekonomi Islam', rating: 4, avatar: 'BS', color: 'bg-green-100 text-green-700', review: 'Platform yang sangat membantu! Bisa booking langsung online tanpa perlu survey dulu. Efisien sekali.' },
];

export default function LandingPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [budget, setBudget] = useState('');
  const { kosts } = useApp();
  const navigate = useNavigate();

  const featuredKosts = kosts.filter(k => k.status === 'active').slice(0, 6);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (budget) params.set('maxPrice', budget);
    navigate(`/cari-kos?${params.toString()}`);
  };

  const handleCategoryClick = (cat: string) => {
    navigate(`/cari-kos?category=${cat}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-400 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-2xl">
            <Badge className="mb-4 bg-white/20 text-white border-white/30">
              🏫 Khusus Mahasiswa UINSSC
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Temukan Kos Ideal di Sekitar UINSSC dengan Mudah
            </h1>
            <p className="text-lg text-blue-100 mb-8">
              Cari, bandingkan, dan booking kos favoritmu secara online. Ratusan pilihan kost terpercaya dekat kampus UIN Siber Syekh Nurjati Cirebon.
            </p>

            {/* Search Bar */}
            <div className="bg-white rounded-2xl p-3 shadow-xl flex flex-col sm:flex-row gap-3">
              <div className="flex items-center gap-2 flex-1 px-3">
                <MapPin className="w-5 h-5 text-gray-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Cari lokasi atau nama kost..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSearch()}
                  className="flex-1 text-gray-900 placeholder-gray-400 text-sm outline-none bg-transparent"
                />
              </div>
              <div className="flex items-center gap-2 px-3 sm:border-l border-gray-200 sm:w-44">
                <DollarSign className="w-5 h-5 text-gray-400 shrink-0" />
                <select
                  value={budget}
                  onChange={e => setBudget(e.target.value)}
                  className="flex-1 text-gray-700 text-sm outline-none bg-transparent cursor-pointer"
                >
                  <option value="">Semua Budget</option>
                  <option value="500000">Max Rp500rb</option>
                  <option value="750000">Max Rp750rb</option>
                  <option value="1000000">Max Rp1jt</option>
                  <option value="1500000">Max Rp1.5jt</option>
                  <option value="2000000">Max Rp2jt</option>
                </select>
              </div>
              <Button
                onClick={handleSearch}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-xl"
              >
                <Search className="w-4 h-4 mr-2" />
                Cari Kost
              </Button>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              {['Kesambi', 'Kalijaga', 'Harjamukti', 'Kedawung', 'Weru'].map(loc => (
                <button
                  key={loc}
                  onClick={() => { setSearchQuery(loc); handleSearch(); }}
                  className="text-xs bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded-full transition-colors"
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 48" fill="none" className="w-full">
            <path d="M0 48L1440 48L1440 12C1200 48 960 0 720 12C480 24 240 48 0 48Z" fill="#F9FAFB" />
          </svg>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 mb-16">
        <div className="grid grid-cols-3 gap-4 sm:gap-6">
          {[
            { label: 'Kost Tersedia', value: `${kosts.length}+`, icon: Building2 },
            { label: 'Mahasiswa Puas', value: '500+', icon: Users },
            { label: 'Lokasi Strategis', value: '12+', icon: MapPin },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 text-center">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-2">
                <stat.icon className="w-5 h-5 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins' }}>{stat.value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Kost */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins' }}>Kost Unggulan</h2>
            <p className="text-gray-500 text-sm mt-1">Pilihan terbaik untuk mahasiswa UINSSC</p>
          </div>
          <Link to="/cari-kos">
            <Button variant="outline" size="sm" className="gap-1.5">
              Lihat Semua <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredKosts.map(kost => (
            <KostCard key={kost.id} kost={kost} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white py-16 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Poppins' }}>Kategori Kost</h2>
            <p className="text-gray-500 text-sm">Temukan kost sesuai kebutuhanmu</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map(cat => (
              <button
                key={cat.value}
                onClick={() => handleCategoryClick(cat.value)}
                className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors group"
              >
                <div className={`w-12 h-12 rounded-xl ${cat.color} flex items-center justify-center text-2xl`}>
                  {cat.icon}
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors text-center">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16" id="about">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Poppins' }}>Mengapa Pilih FindUrKost?</h2>
          <p className="text-gray-500 text-sm max-w-lg mx-auto">Platform terpercaya untuk mahasiswa UINSSC dalam menemukan tempat tinggal yang nyaman</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((item, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-4`}>
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-16 mb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Poppins' }}>Apa Kata Mereka?</h2>
            <p className="text-gray-500 text-sm">Ulasan nyata dari mahasiswa yang sudah menggunakan FindUrKost</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-sm font-bold`}>
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.program}</div>
                  </div>
                </div>
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">&ldquo;{t.review}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-blue-600 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Poppins' }}>Siap Temukan Kost Impianmu?</h2>
          <p className="text-blue-100 mb-8 text-lg">Daftar sekarang gratis dan mulai cari kost terbaik di sekitar UINSSC!</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8">
                Daftar Sekarang
              </Button>
            </Link>
            <Link to="/cari-kos">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-semibold px-8">
                Cari Kost
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Home className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-white">FindUrKost UINSSC</span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">Platform pencarian dan booking kost untuk mahasiswa UIN Siber Syekh Nurjati Cirebon.</p>
              <div className="flex gap-3 mt-4">
                {[Instagram, Twitter, Facebook].map((Icon, i) => (
                  <a key={i} href="#" className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                {[['/', 'Home'], ['/cari-kos', 'Cari Kost'], ['/register', 'Daftar'], ['/login', 'Masuk']].map(([to, label]) => (
                  <li key={to}>
                    <Link to={to} className="hover:text-blue-400 transition-colors">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Kategori</h4>
              <ul className="space-y-2 text-sm">
                {['Kost Putra', 'Kost Putri', 'Kost Campur', 'Kost Syariah', 'Kost Eksklusif'].map(cat => (
                  <li key={cat}>
                    <a href="#" className="hover:text-blue-400 transition-colors">{cat}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Kontak</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-blue-400" />
                  <span className="text-gray-400">Jl. Perjuangan, Kesambi, Cirebon, Jawa Barat</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 shrink-0 text-blue-400" />
                  <span className="text-gray-400">+62 231 123456</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 shrink-0 text-blue-400" />
                  <span className="text-gray-400">info@findurkost.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-gray-500">© 2026 FindUrKost UINSSC. All rights reserved.</p>
            <p className="text-xs text-gray-500">Untuk Mahasiswa UIN Siber Syekh Nurjati Cirebon</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function KostCard({ kost }: { kost: ReturnType<typeof useApp>['kosts'][0] }) {
  const categoryColors: Record<string, string> = {
    putra: 'bg-blue-100 text-blue-700',
    putri: 'bg-pink-100 text-pink-700',
    campur: 'bg-purple-100 text-purple-700',
    syariah: 'bg-green-100 text-green-700',
    eksklusif: 'bg-amber-100 text-amber-700',
    murah: 'bg-teal-100 text-teal-700',
  };

  const categoryLabels: Record<string, string> = {
    putra: 'Putra', putri: 'Putri', campur: 'Campur',
    syariah: 'Syariah', eksklusif: 'Eksklusif', murah: 'Murah',
  };

  return (
    <Link to={`/kos/${kost.id}`} className="block group">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
        <div className="relative h-48 overflow-hidden">
          <ImageWithFallback
            src={kost.images[0]}
            alt={kost.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3">
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${categoryColors[kost.category]}`}>
              Kost {categoryLabels[kost.category]}
            </span>
          </div>
          <button className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
            <Heart className="w-4 h-4 text-gray-500 hover:text-red-500" />
          </button>
          {!kost.available && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="bg-red-500 text-white text-xs font-medium px-3 py-1 rounded-full">Penuh</span>
            </div>
          )}
        </div>

        <div className="p-4">
          <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors line-clamp-1">{kost.name}</h3>
          <div className="flex items-center gap-1 text-gray-500 text-xs mb-3">
            <MapPin className="w-3 h-3" />
            <span>{kost.location}</span>
            <span className="mx-1">·</span>
            <span>{kost.distance} dari UINSSC</span>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-3">
            {kost.facilities.slice(0, 3).map(f => (
              <span key={f} className="flex items-center gap-1 text-xs bg-gray-50 text-gray-600 px-2 py-0.5 rounded-md">
                {facilityIcons[f] || <BedDouble className="w-3 h-3" />}
                {f}
              </span>
            ))}
            {kost.facilities.length > 3 && (
              <span className="text-xs bg-gray-50 text-gray-500 px-2 py-0.5 rounded-md">+{kost.facilities.length - 3}</span>
            )}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-gray-50">
            <div>
              <span className="text-blue-600 font-bold">{formatCurrency(kost.price)}</span>
              <span className="text-gray-400 text-xs">/bulan</span>
            </div>
            <div className="flex items-center gap-1 bg-yellow-50 text-yellow-700 text-xs px-2 py-0.5 rounded-full">
              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{kost.rating}</span>
              <span className="text-gray-400">({kost.reviewCount})</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
