export interface Kost {
  id: string;
  name: string;
  category: 'putra' | 'putri' | 'campur' | 'syariah' | 'eksklusif' | 'murah';
  location: string;
  distance: string;
  distanceKm: number;
  price: number;
  maxPrice: number;
  rating: number;
  reviewCount: number;
  facilities: string[];
  images: string[];
  description: string;
  address: string;
  available: boolean;
  status: 'active' | 'inactive';
}

export interface Room {
  id: string;
  kostId: string;
  name: string;
  type: string;
  capacity: number;
  price: number;
  available: boolean;
  images: string[];
  description: string;
}

export interface Booking {
  id: string;
  userId: string;
  userName: string;
  kostId: string;
  kostName: string;
  roomId: string;
  roomName: string;
  startDate: string;
  duration: number;
  status: 'pending' | 'approved' | 'rejected';
  totalCost: number;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  nim: string;
  role: 'student' | 'admin';
  password: string;
  createdAt: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  kostId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

const ROOM_1 = 'https://images.unsplash.com/photo-1720013831162-9a2ee06cf601?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800';
const ROOM_2 = 'https://images.unsplash.com/photo-1642541070065-3912f347e7c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800';
const ROOM_3 = 'https://images.unsplash.com/photo-1750420556288-d0e32a6f517b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800';
const ROOM_4 = 'https://images.unsplash.com/photo-1696762932825-2737db830bbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800';
const ROOM_5 = 'https://images.unsplash.com/photo-1663811397207-418a92396ad5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800';
const BUILD_1 = 'https://images.unsplash.com/photo-1663247455694-35b202bb8a13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800';
const BUILD_2 = 'https://images.unsplash.com/photo-1655543274920-06de452d0d02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800';
const BUILD_3 = 'https://images.unsplash.com/photo-1732115234692-3ee71d5363af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800';

export const kosts: Kost[] = [
  {
    id: 'k1',
    name: 'Kost Putri Melati',
    category: 'putri',
    location: 'Kesambi',
    distance: '800m',
    distanceKm: 0.8,
    price: 850000,
    maxPrice: 1100000,
    rating: 4.7,
    reviewCount: 23,
    facilities: ['WiFi', 'Kamar Mandi Dalam', 'Parkir', 'Air Panas', 'Lemari'],
    images: [ROOM_3, ROOM_1, BUILD_1],
    description:
      'Kost putri nyaman dan bersih di kawasan Kesambi, dekat kampus UINSSC. Lingkungan aman, banyak warung makan di sekitar, mudah akses transportasi umum.',
    address: 'Jl. Kesambi Dalam No.12, Kesambi, Cirebon',
    available: true,
    status: 'active',
  },
  {
    id: 'k2',
    name: 'Kost Putra Amanah',
    category: 'putra',
    location: 'Kalijaga',
    distance: '1.2km',
    distanceKm: 1.2,
    price: 750000,
    maxPrice: 900000,
    rating: 4.5,
    reviewCount: 18,
    facilities: ['WiFi', 'Dapur Bersama', 'Keamanan 24 Jam', 'Parkir Motor'],
    images: [ROOM_4, ROOM_2, BUILD_2],
    description:
      'Kost putra dengan fasilitas lengkap di daerah Kalijaga. Suasana tenang dan kondusif untuk belajar, cocok bagi mahasiswa aktif.',
    address: 'Jl. Kalijaga Permai No.5, Kalijaga, Cirebon',
    available: true,
    status: 'active',
  },
  {
    id: 'k3',
    name: 'Kost Sakura Exclusive',
    category: 'eksklusif',
    location: 'Kedawung',
    distance: '2km',
    distanceKm: 2.0,
    price: 1500000,
    maxPrice: 2000000,
    rating: 4.9,
    reviewCount: 31,
    facilities: ['AC', 'WiFi', 'Laundry', 'Kamar Mandi Dalam', 'Dapur', 'Smart TV'],
    images: [ROOM_2, ROOM_5, BUILD_3],
    description:
      'Kost eksklusif dengan interior modern dan fasilitas premium. Cocok untuk mahasiswa yang menginginkan kenyamanan maksimal selama studi.',
    address: 'Jl. Kedawung Raya No.88, Kedawung, Cirebon',
    available: true,
    status: 'active',
  },
  {
    id: 'k4',
    name: 'Kost Syariah Al-Falah',
    category: 'syariah',
    location: 'Weru',
    distance: '1.5km',
    distanceKm: 1.5,
    price: 950000,
    maxPrice: 1200000,
    rating: 4.6,
    reviewCount: 27,
    facilities: ['WiFi', 'Mushola', 'Parkir', 'Dapur Bersama', 'CCTV'],
    images: [ROOM_1, ROOM_4, BUILD_1],
    description:
      'Kost syariah Islami dengan lingkungan kondusif, ada mushola, aturan ketat menjaga ketertiban dan kenyamanan penghuni.',
    address: 'Jl. Weru Komplek Pesantren No.3, Weru, Cirebon',
    available: true,
    status: 'active',
  },
  {
    id: 'k5',
    name: 'Kost Harmoni Putra-Putri',
    category: 'campur',
    location: 'Harjamukti',
    distance: '900m',
    distanceKm: 0.9,
    price: 800000,
    maxPrice: 1000000,
    rating: 4.4,
    reviewCount: 15,
    facilities: ['WiFi', 'Parkir', 'Dapur Bersama', 'Laundry', 'Taman'],
    images: [ROOM_5, ROOM_3, BUILD_2],
    description:
      'Kost campur modern dengan lingkungan asri di Harjamukti. Dekat pusat perbelanjaan dan fasilitas umum kota Cirebon.',
    address: 'Jl. Harjamukti Barat No.22, Harjamukti, Cirebon',
    available: true,
    status: 'active',
  },
  {
    id: 'k6',
    name: 'Kost Murah Berkah',
    category: 'murah',
    location: 'Majasem',
    distance: '1.8km',
    distanceKm: 1.8,
    price: 500000,
    maxPrice: 650000,
    rating: 4.2,
    reviewCount: 12,
    facilities: ['WiFi', 'Parkir Motor'],
    images: [ROOM_4, ROOM_1, BUILD_3],
    description:
      'Kost ekonomis dengan harga terjangkau, pilihan tepat untuk mahasiswa dengan budget terbatas. Bersih dan aman.',
    address: 'Jl. Majasem Selatan No.7, Majasem, Cirebon',
    available: true,
    status: 'active',
  },
  {
    id: 'k7',
    name: 'Kost Putri Bunga Indah',
    category: 'putri',
    location: 'Sunyaragi',
    distance: '1.1km',
    distanceKm: 1.1,
    price: 900000,
    maxPrice: 1150000,
    rating: 4.8,
    reviewCount: 20,
    facilities: ['WiFi', 'AC', 'Kamar Mandi Dalam', 'Parkir', 'Lemari'],
    images: [ROOM_3, ROOM_2, BUILD_1],
    description:
      'Kost putri eksklusif dengan nuansa bunga-bunga yang menyegarkan. Keamanan 24 jam dijamin dengan CCTV di setiap sudut.',
    address: 'Jl. Sunyaragi Indah No.15, Sunyaragi, Cirebon',
    available: false,
    status: 'active',
  },
  {
    id: 'k8',
    name: 'Kost Griya Perumnas',
    category: 'campur',
    location: 'Perumnas Area',
    distance: '2.5km',
    distanceKm: 2.5,
    price: 700000,
    maxPrice: 850000,
    rating: 4.3,
    reviewCount: 9,
    facilities: ['WiFi', 'Parkir Mobil', 'Dapur', 'Laundry'],
    images: [ROOM_5, ROOM_4, BUILD_2],
    description:
      'Kost nyaman di kawasan perumnas dengan akses jalan lebar. Tersedia parkir mobil, cocok untuk mahasiswa yang membawa kendaraan.',
    address: 'Jl. Perumnas Blok C No.3, Cirebon',
    available: true,
    status: 'active',
  },
];

export const rooms: Room[] = [
  // Kost Putri Melati (k1)
  { id: 'r1', kostId: 'k1', name: 'Kamar Standard A', type: 'Standard', capacity: 1, price: 850000, available: true, images: [ROOM_3, ROOM_1], description: 'Kamar standar dengan tempat tidur single, lemari, dan meja belajar.' },
  { id: 'r2', kostId: 'k1', name: 'Kamar Deluxe', type: 'Deluxe', capacity: 1, price: 1100000, available: true, images: [ROOM_5, ROOM_3], description: 'Kamar deluxe dengan kasur queen, AC, dan kamar mandi pribadi.' },
  { id: 'r3', kostId: 'k1', name: 'Kamar Standard B', type: 'Standard', capacity: 1, price: 850000, available: false, images: [ROOM_1, ROOM_4], description: 'Kamar standar nyaman dengan jendela menghadap taman.' },
  // Kost Putra Amanah (k2)
  { id: 'r4', kostId: 'k2', name: 'Kamar Ekonomi', type: 'Ekonomi', capacity: 1, price: 750000, available: true, images: [ROOM_4, ROOM_2], description: 'Kamar ekonomis bersih dengan fasilitas dasar.' },
  { id: 'r5', kostId: 'k2', name: 'Kamar Standard', type: 'Standard', capacity: 1, price: 900000, available: true, images: [ROOM_2, ROOM_4], description: 'Kamar standar dengan meja belajar dan lemari pakaian.' },
  // Kost Sakura Exclusive (k3)
  { id: 'r6', kostId: 'k3', name: 'Suite Premium', type: 'Premium', capacity: 1, price: 1500000, available: true, images: [ROOM_2, ROOM_5], description: 'Suite premium dengan AC, Smart TV, dan kamar mandi mewah.' },
  { id: 'r7', kostId: 'k3', name: 'Suite Deluxe', type: 'Deluxe', capacity: 1, price: 2000000, available: true, images: [ROOM_5, ROOM_2], description: 'Suite deluxe terlengkap dengan living room kecil dan balkon.' },
  // Kost Syariah Al-Falah (k4)
  { id: 'r8', kostId: 'k4', name: 'Kamar Syariah Standard', type: 'Standard', capacity: 1, price: 950000, available: true, images: [ROOM_1, ROOM_4], description: 'Kamar bersih dengan nuansa Islami dan dekat mushola.' },
  { id: 'r9', kostId: 'k4', name: 'Kamar Syariah Deluxe', type: 'Deluxe', capacity: 1, price: 1200000, available: false, images: [ROOM_4, ROOM_1], description: 'Kamar deluxe dengan fasilitas AC dan kamar mandi dalam.' },
  // Others
  { id: 'r10', kostId: 'k5', name: 'Kamar Standard Harmoni', type: 'Standard', capacity: 1, price: 800000, available: true, images: [ROOM_5, ROOM_3], description: 'Kamar standar bersih dengan view taman.' },
  { id: 'r11', kostId: 'k6', name: 'Kamar Ekonomi Berkah', type: 'Ekonomi', capacity: 1, price: 500000, available: true, images: [ROOM_4, ROOM_1], description: 'Kamar ekonomi terjangkau dan bersih.' },
  { id: 'r12', kostId: 'k7', name: 'Kamar Putri Bunga', type: 'Standard', capacity: 1, price: 900000, available: false, images: [ROOM_3, ROOM_2], description: 'Kamar putri dengan dekorasi bunga yang cantik.' },
  { id: 'r13', kostId: 'k8', name: 'Kamar Perumnas Standard', type: 'Standard', capacity: 1, price: 700000, available: true, images: [ROOM_5, ROOM_4], description: 'Kamar standar luas di kawasan perumnas.' },
];

export const initialBookings: Booking[] = [
  {
    id: 'b1',
    userId: 'u1',
    userName: 'Andi Firmansyah',
    kostId: 'k1',
    kostName: 'Kost Putri Melati',
    roomId: 'r1',
    roomName: 'Kamar Standard A',
    startDate: '2026-07-01',
    duration: 6,
    status: 'approved',
    totalCost: 5100000,
    createdAt: '2026-06-01T10:00:00Z',
  },
  {
    id: 'b2',
    userId: 'u2',
    userName: 'Siti Nurhaliza',
    kostId: 'k3',
    kostName: 'Kost Sakura Exclusive',
    roomId: 'r6',
    roomName: 'Suite Premium',
    startDate: '2026-07-15',
    duration: 12,
    status: 'pending',
    totalCost: 18000000,
    createdAt: '2026-06-05T14:30:00Z',
  },
  {
    id: 'b3',
    userId: 'u3',
    userName: 'Budi Santoso',
    kostId: 'k2',
    kostName: 'Kost Putra Amanah',
    roomId: 'r4',
    roomName: 'Kamar Ekonomi',
    startDate: '2026-06-15',
    duration: 3,
    status: 'rejected',
    totalCost: 2250000,
    createdAt: '2026-06-02T09:00:00Z',
  },
  {
    id: 'b4',
    userId: 'u4',
    userName: 'Dewi Rahayu',
    kostId: 'k4',
    kostName: 'Kost Syariah Al-Falah',
    roomId: 'r8',
    roomName: 'Kamar Syariah Standard',
    startDate: '2026-08-01',
    duration: 12,
    status: 'pending',
    totalCost: 11400000,
    createdAt: '2026-06-07T11:00:00Z',
  },
  {
    id: 'b5',
    userId: 'u5',
    userName: 'Rizky Pratama',
    kostId: 'k5',
    kostName: 'Kost Harmoni Putra-Putri',
    roomId: 'r10',
    roomName: 'Kamar Standard Harmoni',
    startDate: '2026-07-01',
    duration: 6,
    status: 'pending',
    totalCost: 4800000,
    createdAt: '2026-06-06T16:00:00Z',
  },
];

export const initialUsers: User[] = [
  {
    id: 'admin1',
    name: 'Admin FindUrKost',
    email: 'admin@findurkost.com',
    phone: '08111234567',
    nim: 'ADMIN001',
    role: 'admin',
    password: 'Admin@2024',
    createdAt: '2026-01-01T00:00:00Z',
  },
  {
    id: 'u1',
    name: 'Andi Firmansyah',
    email: 'andi@uinssc.ac.id',
    phone: '081234567890',
    nim: '2022110001',
    role: 'student',
    password: 'Student@2024',
    createdAt: '2026-02-10T08:00:00Z',
  },
  {
    id: 'u2',
    name: 'Siti Nurhaliza',
    email: 'siti@uinssc.ac.id',
    phone: '082345678901',
    nim: '2022110002',
    role: 'student',
    password: 'Student@2024',
    createdAt: '2026-02-11T09:00:00Z',
  },
  {
    id: 'u3',
    name: 'Budi Santoso',
    email: 'budi@uinssc.ac.id',
    phone: '083456789012',
    nim: '2022110003',
    role: 'student',
    password: 'Student@2024',
    createdAt: '2026-02-12T10:00:00Z',
  },
  {
    id: 'u4',
    name: 'Dewi Rahayu',
    email: 'dewi@uinssc.ac.id',
    phone: '084567890123',
    nim: '2022110004',
    role: 'student',
    password: 'Student@2024',
    createdAt: '2026-03-01T10:00:00Z',
  },
  {
    id: 'u5',
    name: 'Rizky Pratama',
    email: 'rizky@uinssc.ac.id',
    phone: '085678901234',
    nim: '2022110005',
    role: 'student',
    password: 'Student@2024',
    createdAt: '2026-03-15T11:00:00Z',
  },
];

export const reviews: Review[] = [
  {
    id: 'rev1',
    userId: 'u1',
    userName: 'Andi Firmansyah',
    userAvatar: 'AF',
    kostId: 'k1',
    rating: 5,
    comment: 'Kost sangat nyaman, pemilik ramah, lokasi strategis dekat kampus. Sangat rekomendasi!',
    createdAt: '2026-04-10T10:00:00Z',
  },
  {
    id: 'rev2',
    userId: 'u2',
    userName: 'Siti Nurhaliza',
    userAvatar: 'SN',
    kostId: 'k3',
    rating: 5,
    comment: 'Kamarnya mewah banget, AC, WiFi kencang. Harga sesuai kualitas. Pasti extend!',
    createdAt: '2026-04-15T14:00:00Z',
  },
  {
    id: 'rev3',
    userId: 'u3',
    userName: 'Budi Santoso',
    userAvatar: 'BS',
    kostId: 'k2',
    rating: 4,
    comment: 'Kost putra oke banget, harga terjangkau, fasilitas cukup. Dapur bersama bersih.',
    createdAt: '2026-05-01T09:00:00Z',
  },
  {
    id: 'rev4',
    userId: 'u4',
    userName: 'Dewi Rahayu',
    userAvatar: 'DR',
    kostId: 'k4',
    rating: 5,
    comment: 'Kost Syariah terbaik di Cirebon! Lingkungan islami, ada mushola, penghuni sopan-sopan.',
    createdAt: '2026-05-10T11:00:00Z',
  },
  {
    id: 'rev5',
    userId: 'u5',
    userName: 'Rizky Pratama',
    userAvatar: 'RP',
    kostId: 'k5',
    rating: 4,
    comment: 'Kost campur dengan taman yang asri. Sesuai ekspektasi, harga standar.',
    createdAt: '2026-05-20T16:00:00Z',
  },
];

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
};
