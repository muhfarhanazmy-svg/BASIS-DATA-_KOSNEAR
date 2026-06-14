import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Search, MapPin, Star, SlidersHorizontal, X, Wifi, AirVent, ShowerHead, Car, WashingMachine, ChefHat, Shield, Heart, BedDouble } from 'lucide-react';
import { Button } from '../ui/button';
import { useApp } from '../../context/AppContext';
import { Kost, formatCurrency } from '../../data/sampleData';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import Navbar from '../layouts/Navbar';

const facilityOptions = ['WiFi', 'AC', 'Kamar Mandi Dalam', 'Parkir', 'Laundry', 'Dapur Bersama', 'Keamanan 24 Jam'];

const facilityIcons: Record<string, React.ReactNode> = {
  'WiFi': <Wifi className="w-3.5 h-3.5" />,
  'AC': <AirVent className="w-3.5 h-3.5" />,
  'Kamar Mandi Dalam': <ShowerHead className="w-3.5 h-3.5" />,
  'Parkir': <Car className="w-3.5 h-3.5" />,
  'Laundry': <WashingMachine className="w-3.5 h-3.5" />,
  'Dapur Bersama': <ChefHat className="w-3.5 h-3.5" />,
  'Keamanan 24 Jam': <Shield className="w-3.5 h-3.5" />,
  'Dapur': <ChefHat className="w-3.5 h-3.5" />,
};

const categoryOptions = [
  { value: '', label: 'Semua' },
  { value: 'putra', label: 'Putra' },
  { value: 'putri', label: 'Putri' },
  { value: 'campur', label: 'Campur' },
  { value: 'syariah', label: 'Syariah' },
  { value: 'eksklusif', label: 'Eksklusif' },
  { value: 'murah', label: 'Murah' },
];

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const { kosts } = useApp();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [maxPrice, setMaxPrice] = useState(Number(searchParams.get('maxPrice')) || 0);
  const [maxDistance, setMaxDistance] = useState(0);
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'price' | 'rating' | 'distance'>('rating');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = kosts.filter(k => k.status === 'active');

    if (query) {
      const q = query.toLowerCase();
      result = result.filter(k =>
        k.name.toLowerCase().includes(q) ||
        k.location.toLowerCase().includes(q) ||
        k.address.toLowerCase().includes(q)
      );
    }

    if (category) result = result.filter(k => k.category === category);
    if (maxPrice > 0) result = result.filter(k => k.price <= maxPrice);
    if (maxDistance > 0) result = result.filter(k => k.distanceKm <= maxDistance);

    if (selectedFacilities.length > 0) {
      result = result.filter(k =>
        selectedFacilities.every(f => k.facilities.some(kf => kf.toLowerCase().includes(f.toLowerCase())))
      );
    }

    result.sort((a, b) => {
      if (sortBy === 'price') return a.price - b.price;
      if (sortBy === 'distance') return a.distanceKm - b.distanceKm;
      return b.rating - a.rating;
    });

    return result;
  }, [kosts, query, category, maxPrice, maxDistance, selectedFacilities, sortBy]);

  const toggleFacility = (f: string) => {
    setSelectedFacilities(prev =>
      prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f]
    );
  };

  const clearFilters = () => {
    setQuery('');
    setCategory('');
    setMaxPrice(0);
    setMaxDistance(0);
    setSelectedFacilities([]);
  };

  const hasFilters = query || category || maxPrice > 0 || maxDistance > 0 || selectedFacilities.length > 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Search Header */}
      <div className="bg-white border-b border-gray-100 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Cari lokasi atau nama kost..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className={`gap-2 shrink-0 ${showFilters ? 'bg-blue-50 border-blue-300 text-blue-700' : ''}`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filter
              {hasFilters && <span className="w-2 h-2 rounded-full bg-blue-600 ml-0.5" />}
            </Button>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 mt-3 overflow-x-auto pb-1 scrollbar-hide">
            {categoryOptions.map(opt => (
              <button
                key={opt.value}
                onClick={() => setCategory(opt.value)}
                className={`shrink-0 text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                  category === opt.value
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <div className="border-t border-gray-100 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-2">Harga Maksimal</label>
                <select
                  value={maxPrice}
                  onChange={e => setMaxPrice(Number(e.target.value))}
                  className="w-full py-2 px-3 border border-gray-200 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value={0}>Semua Harga</option>
                  <option value={500000}>Max Rp 500.000</option>
                  <option value={750000}>Max Rp 750.000</option>
                  <option value={1000000}>Max Rp 1.000.000</option>
                  <option value={1500000}>Max Rp 1.500.000</option>
                  <option value={2000000}>Max Rp 2.000.000</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-2">Jarak dari Kampus</label>
                <select
                  value={maxDistance}
                  onChange={e => setMaxDistance(Number(e.target.value))}
                  className="w-full py-2 px-3 border border-gray-200 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value={0}>Semua Jarak</option>
                  <option value={1}>Max 1 km</option>
                  <option value={1.5}>Max 1.5 km</option>
                  <option value={2}>Max 2 km</option>
                  <option value={3}>Max 3 km</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-2">Urutkan</label>
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value as typeof sortBy)}
                  className="w-full py-2 px-3 border border-gray-200 rounded-lg text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="rating">Rating Tertinggi</option>
                  <option value="price">Harga Termurah</option>
                  <option value="distance">Jarak Terdekat</option>
                </select>
              </div>

              <div className="sm:col-span-3">
                <label className="block text-xs font-medium text-gray-700 mb-2">Fasilitas</label>
                <div className="flex flex-wrap gap-2">
                  {facilityOptions.map(f => (
                    <button
                      key={f}
                      onClick={() => toggleFacility(f)}
                      className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border transition-colors ${
                        selectedFacilities.includes(f)
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      {facilityIcons[f]}
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {hasFilters && (
                <div className="sm:col-span-3">
                  <button onClick={clearFilters} className="flex items-center gap-1.5 text-sm text-red-600 hover:text-red-700">
                    <X className="w-4 h-4" /> Hapus Semua Filter
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-gray-600">
            Ditemukan <span className="font-semibold text-gray-900">{filtered.length}</span> kost
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-700 mb-1">Tidak ada hasil</h3>
            <p className="text-gray-500 text-sm mb-4">Coba ubah filter pencarian Anda</p>
            <Button onClick={clearFilters} variant="outline" size="sm">Hapus Filter</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map(kost => (
              <KostCard key={kost.id} kost={kost} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function KostCard({ kost }: { kost: Kost }) {
  const categoryColors: Record<string, string> = {
    putra: 'bg-blue-100 text-blue-700', putri: 'bg-pink-100 text-pink-700',
    campur: 'bg-purple-100 text-purple-700', syariah: 'bg-green-100 text-green-700',
    eksklusif: 'bg-amber-100 text-amber-700', murah: 'bg-teal-100 text-teal-700',
  };
  const categoryLabels: Record<string, string> = {
    putra: 'Putra', putri: 'Putri', campur: 'Campur',
    syariah: 'Syariah', eksklusif: 'Eksklusif', murah: 'Murah',
  };

  return (
    <Link to={`/kos/${kost.id}`} className="block group">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 h-full flex flex-col">
        <div className="relative h-44 overflow-hidden">
          <ImageWithFallback
            src={kost.images[0]}
            alt={kost.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-2.5 left-2.5">
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${categoryColors[kost.category]}`}>
              {categoryLabels[kost.category]}
            </span>
          </div>
          <button className="absolute top-2.5 right-2.5 w-7 h-7 bg-white/90 rounded-full flex items-center justify-center hover:bg-white">
            <Heart className="w-3.5 h-3.5 text-gray-500 hover:text-red-500" />
          </button>
          {!kost.available && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="bg-red-500 text-white text-xs font-medium px-3 py-1 rounded-full">Penuh</span>
            </div>
          )}
        </div>

        <div className="p-4 flex-1 flex flex-col">
          <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors line-clamp-1">{kost.name}</h3>
          <div className="flex items-center gap-1 text-gray-500 text-xs mb-3">
            <MapPin className="w-3 h-3 shrink-0" />
            <span className="truncate">{kost.location} · {kost.distance} dari UINSSC</span>
          </div>

          <div className="flex flex-wrap gap-1 mb-3 flex-1">
            {kost.facilities.slice(0, 3).map(f => (
              <span key={f} className="flex items-center gap-1 text-xs bg-gray-50 text-gray-600 px-1.5 py-0.5 rounded">
                {facilityIcons[f] || <BedDouble className="w-3 h-3" />}
                <span className="hidden sm:inline">{f}</span>
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-gray-50">
            <div>
              <span className="text-blue-600 font-bold text-sm">{formatCurrency(kost.price)}</span>
              <span className="text-gray-400 text-xs">/bln</span>
            </div>
            <div className="flex items-center gap-1 bg-yellow-50 text-yellow-700 text-xs px-2 py-0.5 rounded-full">
              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{kost.rating}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
