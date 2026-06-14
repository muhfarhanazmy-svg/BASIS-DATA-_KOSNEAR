import { useState } from 'react';
import { Plus, Edit2, Trash2, Search, X, CheckCircle, XCircle, MapPin, Star } from 'lucide-react';
import { Button } from '../../ui/button';
import { useApp } from '../../../context/AppContext';
import { Kost, formatCurrency } from '../../../data/sampleData';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

const categoryLabels: Record<string, string> = {
  putra: 'Putra', putri: 'Putri', campur: 'Campur',
  syariah: 'Syariah', eksklusif: 'Eksklusif', murah: 'Murah',
};
const categoryColors: Record<string, string> = {
  putra: 'bg-blue-100 text-blue-700', putri: 'bg-pink-100 text-pink-700',
  campur: 'bg-purple-100 text-purple-700', syariah: 'bg-green-100 text-green-700',
  eksklusif: 'bg-amber-100 text-amber-700', murah: 'bg-teal-100 text-teal-700',
};

type KostForm = {
  name: string; category: Kost['category']; location: string; distance: string;
  distanceKm: number; price: number; maxPrice: number; address: string; description: string; status: 'active' | 'inactive';
};

const emptyForm: KostForm = {
  name: '', category: 'campur', location: '', distance: '', distanceKm: 0,
  price: 0, maxPrice: 0, address: '', description: '', status: 'active',
};

export default function AdminKosPage() {
  const { kosts, addKost, updateKost, deleteKost } = useApp();
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Kost | null>(null);
  const [form, setForm] = useState<KostForm>(emptyForm);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = kosts.filter(k =>
    k.name.toLowerCase().includes(search.toLowerCase()) ||
    k.location.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => { setEditing(null); setForm(emptyForm); setShowModal(true); };
  const openEdit = (kost: Kost) => {
    setEditing(kost);
    setForm({
      name: kost.name, category: kost.category, location: kost.location,
      distance: kost.distance, distanceKm: kost.distanceKm, price: kost.price,
      maxPrice: kost.maxPrice, address: kost.address, description: kost.description, status: kost.status,
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name.trim()) return;
    if (editing) {
      updateKost(editing.id, form);
    } else {
      addKost({
        ...form,
        rating: 0, reviewCount: 0, facilities: ['WiFi'],
        images: ['https://images.unsplash.com/photo-1720013831162-9a2ee06cf601?w=800&q=80'],
        available: true,
      });
    }
    setShowModal(false);
  };

  const handleDelete = () => {
    if (deleteId) { deleteKost(deleteId); setDeleteId(null); }
  };

  const updateForm = (key: keyof KostForm, value: string | number) =>
    setForm(prev => ({ ...prev, [key]: value }));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins' }}>Kelola Kost</h1>
          <p className="text-gray-500 text-sm mt-1">{kosts.length} kost terdaftar</p>
        </div>
        <Button onClick={openAdd} className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4" /> Tambah Kost
        </Button>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Cari nama atau lokasi kost..."
          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl bg-white text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 max-w-md"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {['Foto & Nama', 'Lokasi', 'Kategori', 'Harga', 'Rating', 'Status', 'Aksi'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(kost => (
                <tr key={kost.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <ImageWithFallback
                        src={kost.images[0]}
                        alt={kost.name}
                        className="w-12 h-10 rounded-lg object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-medium text-gray-900 text-sm truncate max-w-[160px]">{kost.name}</p>
                        <p className="text-xs text-gray-500 truncate max-w-[160px]">{kost.address}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>{kost.location}</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">{kost.distance} dari UINSSC</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${categoryColors[kost.category]}`}>
                      {categoryLabels[kost.category]}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-blue-600 text-sm">{formatCurrency(kost.price)}</p>
                    <p className="text-xs text-gray-400">/bulan</p>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium text-gray-900">{kost.rating}</span>
                      <span className="text-gray-400 text-xs">({kost.reviewCount})</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {kost.status === 'active'
                      ? <span className="flex items-center gap-1 text-xs text-green-700 bg-green-50 px-2 py-1 rounded-full w-fit"><CheckCircle className="w-3 h-3" />Aktif</span>
                      : <span className="flex items-center gap-1 text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-full w-fit"><XCircle className="w-3 h-3" />Nonaktif</span>
                    }
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => openEdit(kost)} className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-blue-50 hover:border-blue-300 transition-colors">
                        <Edit2 className="w-3.5 h-3.5 text-blue-600" />
                      </button>
                      <button onClick={() => setDeleteId(kost.id)} className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-red-50 hover:border-red-300 transition-colors">
                        <Trash2 className="w-3.5 h-3.5 text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-gray-400 text-sm">Tidak ada kost ditemukan</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/40" onClick={() => setShowModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900">{editing ? 'Edit Kost' : 'Tambah Kost Baru'}</h2>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center">
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              {[
                { label: 'Nama Kost', key: 'name', type: 'text', placeholder: 'Contoh: Kost Putri Melati' },
                { label: 'Alamat Lengkap', key: 'address', type: 'text', placeholder: 'Jl. Kesambi No.1, Cirebon' },
                { label: 'Lokasi/Area', key: 'location', type: 'text', placeholder: 'Kesambi' },
                { label: 'Jarak dari UINSSC', key: 'distance', type: 'text', placeholder: '800m' },
                { label: 'Jarak (km)', key: 'distanceKm', type: 'number', placeholder: '0.8' },
                { label: 'Harga Minimum (Rp)', key: 'price', type: 'number', placeholder: '850000' },
                { label: 'Harga Maksimum (Rp)', key: 'maxPrice', type: 'number', placeholder: '1200000' },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
                  <input
                    type={f.type}
                    value={(form as Record<string, string | number>)[f.key] as string | number}
                    onChange={e => updateForm(f.key as keyof KostForm, f.type === 'number' ? Number(e.target.value) : e.target.value)}
                    placeholder={f.placeholder}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              ))}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                <select
                  value={form.category}
                  onChange={e => updateForm('category', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {Object.entries(categoryLabels).map(([v, l]) => (
                    <option key={v} value={v}>{l}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
                <textarea
                  value={form.description}
                  onChange={e => updateForm('description', e.target.value)}
                  rows={3}
                  placeholder="Deskripsikan kost ini..."
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={form.status}
                  onChange={e => updateForm('status', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="active">Aktif</option>
                  <option value="inactive">Nonaktif</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-3 p-5 border-t border-gray-100">
              <Button variant="outline" onClick={() => setShowModal(false)}>Batal</Button>
              <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">{editing ? 'Simpan Perubahan' : 'Tambah Kost'}</Button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/40" onClick={() => setDeleteId(null)} />
          <div className="relative bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full">
            <div className="text-center mb-5">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Trash2 className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Hapus Kost?</h3>
              <p className="text-gray-500 text-sm mt-1">Tindakan ini tidak dapat dibatalkan.</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setDeleteId(null)}>Batal</Button>
              <Button className="flex-1 bg-red-600 hover:bg-red-700" onClick={handleDelete}>Hapus</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
