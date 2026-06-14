import { useState } from 'react';
import { Plus, Edit2, Trash2, Search, X, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '../../ui/button';
import { useApp } from '../../../context/AppContext';
import { Room, formatCurrency } from '../../../data/sampleData';
import { ImageWithFallback } from '../../figma/ImageWithFallback';

type RoomForm = {
  kostId: string; name: string; type: string;
  capacity: number; price: number; available: boolean; description: string;
};

const emptyForm: RoomForm = {
  kostId: '', name: '', type: 'Standard', capacity: 1, price: 0, available: true, description: '',
};

export default function AdminKamarPage() {
  const { rooms, kosts, addRoom, updateRoom, deleteRoom } = useApp();
  const [search, setSearch] = useState('');
  const [filterKost, setFilterKost] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Room | null>(null);
  const [form, setForm] = useState<RoomForm>(emptyForm);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = rooms.filter(r => {
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.type.toLowerCase().includes(search.toLowerCase());
    const matchKost = !filterKost || r.kostId === filterKost;
    return matchSearch && matchKost;
  });

  const openAdd = () => {
    setEditing(null);
    setForm({ ...emptyForm, kostId: kosts[0]?.id || '' });
    setShowModal(true);
  };

  const openEdit = (room: Room) => {
    setEditing(room);
    setForm({
      kostId: room.kostId, name: room.name, type: room.type,
      capacity: room.capacity, price: room.price,
      available: room.available, description: room.description,
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name.trim() || !form.kostId) return;
    const images = ['https://images.unsplash.com/photo-1720013831162-9a2ee06cf601?w=800&q=80'];
    if (editing) {
      updateRoom(editing.id, form);
    } else {
      addRoom({ ...form, images });
    }
    setShowModal(false);
  };

  const handleDelete = () => {
    if (deleteId) { deleteRoom(deleteId); setDeleteId(null); }
  };

  const updateForm = (key: keyof RoomForm, value: string | number | boolean) =>
    setForm(prev => ({ ...prev, [key]: value }));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins' }}>Kelola Kamar</h1>
          <p className="text-gray-500 text-sm mt-1">{rooms.length} kamar terdaftar</p>
        </div>
        <Button onClick={openAdd} className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4" /> Tambah Kamar
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Cari nama atau tipe kamar..."
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl bg-white text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <select
          value={filterKost}
          onChange={e => setFilterKost(e.target.value)}
          className="py-2.5 px-3 border border-gray-200 rounded-xl bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:w-56"
        >
          <option value="">Semua Kost</option>
          {kosts.map(k => (
            <option key={k.id} value={k.id}>{k.name}</option>
          ))}
        </select>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map(room => {
          const kost = kosts.find(k => k.id === room.kostId);
          return (
            <div key={room.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="relative h-36 overflow-hidden">
                <ImageWithFallback
                  src={room.images[0]}
                  alt={room.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2">
                  {room.available
                    ? <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full font-medium">Tersedia</span>
                    : <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full font-medium">Penuh</span>
                  }
                </div>
              </div>
              <div className="p-4">
                <p className="font-semibold text-gray-900 text-sm mb-0.5">{room.name}</p>
                <p className="text-xs text-gray-500 mb-2 truncate">{kost?.name}</p>
                <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                  <span className="bg-gray-100 px-2 py-0.5 rounded">{room.type}</span>
                  <span>{room.capacity} orang</span>
                </div>
                <p className="font-bold text-blue-600 mb-3">{formatCurrency(room.price)}<span className="text-xs text-gray-400">/bln</span></p>
                <p className="text-xs text-gray-500 line-clamp-2 mb-3">{room.description}</p>
                <div className="flex gap-2 pt-2 border-t border-gray-50">
                  <Button variant="outline" size="sm" onClick={() => openEdit(room)} className="flex-1 gap-1.5 h-7 text-xs">
                    <Edit2 className="w-3 h-3" /> Edit
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setDeleteId(room.id)} className="h-7 w-7 p-0 hover:bg-red-50 hover:border-red-300">
                    <Trash2 className="w-3 h-3 text-red-500" />
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="col-span-full py-12 text-center text-gray-400 text-sm bg-white rounded-2xl border border-gray-100">
            Tidak ada kamar ditemukan
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/40" onClick={() => setShowModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900">{editing ? 'Edit Kamar' : 'Tambah Kamar Baru'}</h2>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center">
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Kost</label>
                <select
                  value={form.kostId}
                  onChange={e => updateForm('kostId', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {kosts.map(k => <option key={k.id} value={k.id}>{k.name}</option>)}
                </select>
              </div>

              {[
                { label: 'Nama Kamar', key: 'name', type: 'text', placeholder: 'Kamar Standard A' },
                { label: 'Kapasitas (orang)', key: 'capacity', type: 'number', placeholder: '1' },
                { label: 'Harga/bulan (Rp)', key: 'price', type: 'number', placeholder: '850000' },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
                  <input
                    type={f.type}
                    value={(form as Record<string, string | number | boolean>)[f.key] as string | number}
                    onChange={e => updateForm(f.key as keyof RoomForm, f.type === 'number' ? Number(e.target.value) : e.target.value)}
                    placeholder={f.placeholder}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              ))}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tipe Kamar</label>
                <select
                  value={form.type}
                  onChange={e => updateForm('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {['Ekonomi', 'Standard', 'Deluxe', 'Premium'].map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ketersediaan</label>
                <div className="flex gap-3">
                  {[true, false].map(v => (
                    <label key={String(v)} className={`flex items-center gap-2 px-4 py-2 rounded-xl border cursor-pointer flex-1 justify-center transition-colors ${form.available === v ? (v ? 'border-green-500 bg-green-50' : 'border-red-400 bg-red-50') : 'border-gray-200'}`}>
                      <input
                        type="radio"
                        name="available"
                        value={String(v)}
                        checked={form.available === v}
                        onChange={() => updateForm('available', v)}
                        className="sr-only"
                      />
                      {v ? <CheckCircle className="w-4 h-4 text-green-600" /> : <XCircle className="w-4 h-4 text-red-500" />}
                      <span className="text-sm">{v ? 'Tersedia' : 'Penuh'}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
                <textarea
                  value={form.description}
                  onChange={e => updateForm('description', e.target.value)}
                  rows={3}
                  placeholder="Deskripsi kamar..."
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 p-5 border-t border-gray-100">
              <Button variant="outline" onClick={() => setShowModal(false)}>Batal</Button>
              <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">{editing ? 'Simpan' : 'Tambah'}</Button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/40" onClick={() => setDeleteId(null)} />
          <div className="relative bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full">
            <div className="text-center mb-5">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Trash2 className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Hapus Kamar?</h3>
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
