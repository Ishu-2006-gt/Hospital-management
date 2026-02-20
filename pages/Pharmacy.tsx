
import React, { useState } from 'react';
import { Pill, Search, Plus, Trash2, AlertTriangle } from 'lucide-react';
import { Medicine } from '../types';
import Modal from '../components/Modal';
import { formatINR } from '../utils/currency';

interface PharmacyProps {
  medicines: Medicine[];
  onAdd: (med: Medicine) => void;
  onDelete: (id: string) => void;
}

const Pharmacy: React.FC<PharmacyProps> = ({ medicines, onAdd, onDelete }) => {
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    stock: '',
    unit: 'Tablets',
    expiryDate: '',
    price: '',
    minThreshold: '10'
  });

  const filteredStock = medicines.filter(m => 
    m.name.toLowerCase().includes(search.toLowerCase()) || 
    m.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      id: 'm' + Date.now(),
      name: formData.name,
      category: formData.category,
      stock: Number(formData.stock),
      unit: formData.unit,
      expiryDate: formData.expiryDate,
      price: Number(formData.price),
      minThreshold: Number(formData.minThreshold)
    });
    setIsModalOpen(false);
    setFormData({ name: '', category: '', stock: '', unit: 'Tablets', expiryDate: '', price: '', minThreshold: '10' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Pharmacy & Inventory</h1>
          <p className="text-slate-500">Manage medicines, supplies, and equipment stock</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 flex items-center gap-2 text-sm font-medium shadow-sm"
        >
          <Plus size={18} /> Add Item
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder="Search medicine by name or category..." 
          className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-semibold">
            <tr>
              <th className="px-6 py-4">Medicine Name</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Current Stock</th>
              <th className="px-6 py-4">Expiry Date</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredStock.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-emerald-50 rounded flex items-center justify-center">
                      <Pill size={16} className="text-emerald-600" />
                    </div>
                    <span className="font-medium text-slate-900">{item.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600">{item.category}</td>
                <td className="px-6 py-4 font-semibold text-slate-900">{item.stock} {item.unit}</td>
                <td className="px-6 py-4 text-slate-600">{item.expiryDate}</td>
                <td className="px-6 py-4 text-slate-600">{formatINR(item.price)}</td>
                <td className="px-6 py-4">
                  {item.stock <= item.minThreshold ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 animate-pulse">
                      <AlertTriangle size={12} /> Low Stock
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                      In Stock
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-slate-400 hover:text-red-600 transition-colors cursor-pointer">
                  <button onClick={() => onDelete(item.id)}><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Inventory Item">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Item Name</label>
              <input required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Category</label>
              <input required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="Antibiotic, Vaccine..." value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Stock Qty</label>
              <input type="number" required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Unit</label>
              <select className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                value={formData.unit} onChange={e => setFormData({...formData, unit: e.target.value})}>
                <option value="Tablets">Tablets</option>
                <option value="Vials">Vials</option>
                <option value="Chews">Chews</option>
                <option value="Bottles">Bottles</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Price (INR)</label>
              <input type="number" step="0.01" required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Expiry Date</label>
              <input type="date" required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                value={formData.expiryDate} onChange={e => setFormData({...formData, expiryDate: e.target.value})} />
            </div>
          </div>
          <button type="submit" className="w-full py-2 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 transition-colors">
            Add to Inventory
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default Pharmacy;
