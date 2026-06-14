import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import {
  MapPin, Star, Wifi, AirVent, ShowerHead, Car, WashingMachine,
  ChefHat, Shield, Heart, Share2, ArrowLeft, CheckCircle, XCircle,
  ChevronLeft, ChevronRight, BedDouble, Users, Calendar
} from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { useApp } from '../../context/AppContext';
import { reviews as allReviews, formatCurrency } from '../../data/sampleData';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import Navbar from '../layouts/Navbar';

const facilityIcons: Record<string, React.ReactNode> = {
  'WiFi': <Wifi className="w-5 h-5" />,
  'AC': <AirVent className="w-5 h-5" />,
  'Kamar Mandi Dalam': <ShowerHead className="w-5 h-5" />,
  'Parkir': <Car className="w-5 h-5" />,
  'Laundry': <WashingMachine className="w-5 h-5" />,
  'Dapur': <ChefHat className="w-5 h-5" />,
  'Keamanan 24 Jam': <Shield className="w-5 h-5" />,
  'Dapur Bersama': <ChefHat className="w-5 h-5" />,
  'Parkir Motor': <Car className="w-5 h-5" />,
  'Parkir Mobil': <Car className="w-5 h-5" />,
  'Air Panas': <ShowerHead className="w-5 h-5" />,
  'Mushola': <span className="text-lg">🕌</span>,
  'CCTV': <Shield className="w-5 h-5" />,
  'Smart TV': <span className="text-lg">📺</span>,
  'Lemari': <span className="text-lg">🗄️</span>,
  'Taman': <span className="text-lg">🌿</span>,
};

export default function KosDetailPage() {
  const { id } = useParams();
  const { getKostById, getRoomsByKostId, currentUser } = useApp();
  const navigate = useNavigate();
  const [imgIdx, setImgIdx] = useState(0);

  const kost = getKostById(id!);
  const rooms = getRoomsByKostId(id!);
  const kostReviews = allReviews.filter(r => r.kostId === id);

  if (!kost) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-700 mb-2">Kost tidak ditemukan</h2>
            <Link to="/cari-kos">
              <Button className="bg-blue-600 hover:bg-blue-700">Cari Kost Lain</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const categoryLabel: Record<string, string> = {
    putra: 'Putra', putri: 'Putri', campur: 'Campur',
    syariah: 'Syariah', eksklusif: 'Eksklusif', murah: 'Murah',
  };

  const categoryColors: Record<string, string> = {
    putra: 'bg-blue-100 text-blue-700', putri: 'bg-pink-100 text-pink-700',
    campur: 'bg-purple-100 text-purple-700', syariah: 'bg-green-100 text-green-700',
    eksklusif: 'bg-amber-100 text-amber-700', murah: 'bg-teal-100 text-teal-700',
  };

  const handleBooking = (roomId: string) => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    navigate(`/booking/${roomId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link to="/cari-kos" className="hover:text-blue-600">Cari Kost</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium truncate">{kost.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Image Gallery */}
        <div className="relative rounded-2xl overflow-hidden mb-6 bg-gray-200 h-64 sm:h-96">
          <ImageWithFallback
            src={kost.images[imgIdx]}
            alt={kost.name}
            className="w-full h-full object-cover"
          />

          {/* Nav Arrows */}
          {kost.images.length > 1 && (
            <>
              <button
                onClick={() => setImgIdx(i => (i - 1 + kost.images.length) % kost.images.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow-md hover:bg-white"
              >
                <ChevronLeft className="w-5 h-5 text-gray-700" />
              </button>
              <button
                onClick={() => setImgIdx(i => (i + 1) % kost.images.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow-md hover:bg-white"
              >
                <ChevronRight className="w-5 h-5 text-gray-700" />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {kost.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setImgIdx(i)}
                    className={`w-2 h-2 rounded-full transition-colors ${i === imgIdx ? 'bg-white' : 'bg-white/50'}`}
                  />
                ))}
              </div>
            </>
          )}

          {/* Thumbnail strip */}
          <div className="absolute bottom-3 right-3 flex gap-1.5">
            {kost.images.map((img, i) => (
              <button key={i} onClick={() => setImgIdx(i)} className={`w-12 h-10 rounded-lg overflow-hidden border-2 transition-all ${i === imgIdx ? 'border-white' : 'border-transparent opacity-70'}`}>
                <ImageWithFallback src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${categoryColors[kost.category]} mb-2 inline-block`}>
                    Kost {categoryLabel[kost.category]}
                  </span>
                  <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins' }}>{kost.name}</h1>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button className="w-9 h-9 border border-gray-200 rounded-xl flex items-center justify-center hover:bg-gray-50">
                    <Heart className="w-4 h-4 text-gray-500" />
                  </button>
                  <button className="w-9 h-9 border border-gray-200 rounded-xl flex items-center justify-center hover:bg-gray-50">
                    <Share2 className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-blue-500" />
                  <span>{kost.address}</span>
                </div>
                <div className="flex items-center gap-1 bg-yellow-50 text-yellow-700 px-2.5 py-1 rounded-full">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{kost.rating}</span>
                  <span className="text-gray-400 text-xs">({kost.reviewCount} ulasan)</span>
                </div>
                <span className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full text-xs font-medium">
                  📍 {kost.distance} dari UINSSC
                </span>
              </div>

              <div className="mt-4">
                <span className="text-3xl font-bold text-blue-600">{formatCurrency(kost.price)}</span>
                <span className="text-gray-500">/bulan</span>
                {kost.maxPrice > kost.price && (
                  <span className="text-gray-400 text-sm ml-2">s/d {formatCurrency(kost.maxPrice)}/bulan</span>
                )}
              </div>

              <div className="mt-4">
                {kost.available
                  ? <span className="flex items-center gap-1.5 text-green-600 text-sm"><CheckCircle className="w-4 h-4" /> Tersedia</span>
                  : <span className="flex items-center gap-1.5 text-red-500 text-sm"><XCircle className="w-4 h-4" /> Penuh</span>
                }
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="font-semibold text-gray-900 mb-3" style={{ fontFamily: 'Poppins' }}>Tentang Kost</h2>
              <p className="text-gray-600 text-sm leading-relaxed">{kost.description}</p>
            </div>

            {/* Facilities */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Poppins' }}>Fasilitas</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {kost.facilities.map(facility => (
                  <div key={facility} className="flex items-center gap-2.5 p-3 bg-gray-50 rounded-xl">
                    <span className="text-blue-600">{facilityIcons[facility] || <BedDouble className="w-5 h-5" />}</span>
                    <span className="text-sm text-gray-700">{facility}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Available Rooms */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Poppins' }}>Pilih Kamar</h2>
              <div className="space-y-3">
                {rooms.map(room => (
                  <div key={room.id} className={`rounded-xl border p-4 flex gap-4 ${room.available ? 'border-gray-200 hover:border-blue-300 transition-colors' : 'border-gray-100 opacity-60'}`}>
                    <ImageWithFallback
                      src={room.images[0]}
                      alt={room.name}
                      className="w-20 h-16 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{room.name}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{room.description}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-bold text-blue-600">{formatCurrency(room.price)}</p>
                          <p className="text-xs text-gray-400">/bulan</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {room.capacity} orang</span>
                          <span className="flex items-center gap-1"><BedDouble className="w-3 h-3" /> {room.type}</span>
                        </div>
                        {room.available ? (
                          <Button
                            size="sm"
                            onClick={() => handleBooking(room.id)}
                            className="bg-blue-600 hover:bg-blue-700 text-xs h-7 px-3"
                          >
                            Booking
                          </Button>
                        ) : (
                          <span className="text-xs text-red-500 font-medium">Tidak Tersedia</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Poppins' }}>Lokasi</h2>
              <div className="rounded-xl overflow-hidden h-48 bg-gray-100 flex items-center justify-center border border-gray-200">
                <div className="text-center text-gray-500">
                  <MapPin className="w-10 h-10 mx-auto mb-2 text-blue-500" />
                  <p className="font-medium text-sm">{kost.address}</p>
                  <p className="text-xs mt-1 text-gray-400">{kost.distance} dari UINSSC</p>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(kost.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-blue-600 text-xs hover:underline"
                  >
                    Buka di Google Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900" style={{ fontFamily: 'Poppins' }}>Ulasan ({kostReviews.length})</h2>
                <div className="flex items-center gap-1 bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-bold">{kost.rating}</span>
                </div>
              </div>

              {kostReviews.length === 0 ? (
                <p className="text-gray-500 text-sm text-center py-6">Belum ada ulasan</p>
              ) : (
                <div className="space-y-4">
                  {kostReviews.map(rev => (
                    <div key={rev.id} className="border-b border-gray-50 pb-4 last:border-0 last:pb-0">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-bold">
                          {rev.userAvatar}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{rev.userName}</p>
                          <div className="flex gap-0.5 mt-0.5">
                            {Array.from({ length: rev.rating }).map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                        <span className="ml-auto text-xs text-gray-400">{new Date(rev.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sticky Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-1" style={{ fontFamily: 'Poppins' }}>{kost.name}</h3>
              <div className="flex items-center gap-1 text-xs text-gray-500 mb-4">
                <MapPin className="w-3 h-3" />
                {kost.location}
              </div>

              <div className="mb-4">
                <span className="text-2xl font-bold text-blue-600">{formatCurrency(kost.price)}</span>
                <span className="text-gray-400 text-sm">/bulan</span>
              </div>

              <div className="space-y-2 mb-5">
                {rooms.filter(r => r.available).slice(0, 3).map(room => (
                  <div key={room.id} className="flex items-center justify-between py-2 border-b border-gray-50">
                    <span className="text-sm text-gray-700">{room.name}</span>
                    <Button
                      size="sm"
                      onClick={() => handleBooking(room.id)}
                      className="h-7 text-xs bg-blue-600 hover:bg-blue-700"
                    >
                      Booking
                    </Button>
                  </div>
                ))}
              </div>

              {!currentUser && (
                <div className="bg-blue-50 rounded-xl p-3 text-sm text-blue-700 text-center mb-4">
                  <Link to="/login" className="font-medium hover:underline">Login</Link> untuk booking kost ini
                </div>
              )}

              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  <span>Minimal sewa: 1 bulan</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-500" />
                  <span>{kost.distance} dari UINSSC</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span>{kost.rating} ({kost.reviewCount} ulasan)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
