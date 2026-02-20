
import React, { useState } from 'react';
import { Dog, Plus, Search, Filter } from 'lucide-react';
import { Pet, Owner, Species } from '../types';
import Modal from '../components/Modal';

interface PetsProps {
  pets: Pet[];
  owners: Owner[];
  onAdd: (pet: Pet) => void;
}

const Pets: React.FC<PetsProps> = ({ pets, owners, onAdd }) => {
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    species: 'Dog' as Species,
    breed: '',
    age: '',
    weight: '',
    gender: 'Male' as 'Male' | 'Female',
    ownerId: ''
  });

  const filtered = pets.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.breed.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      id: 'p' + Date.now(),
      name: formData.name,
      species: formData.species,
      breed: formData.breed,
      age: Number(formData.age),
      weight: Number(formData.weight),
      gender: formData.gender,
      ownerId: formData.ownerId,
      allergies: [],
      lastVaccination: new Date().toISOString().split('T')[0]
    });
    setIsModalOpen(false);
    setFormData({ name: '', species: 'Dog', breed: '', age: '', weight: '', gender: 'Male', ownerId: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Patient Registry</h1>
          <p className="text-slate-500">Comprehensive list of all registered animals</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 flex items-center gap-2 text-sm font-medium shadow-sm"
        >
          <Plus size={18} /> Add Patient
        </button>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by name, breed or ID..." 
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 flex items-center gap-2 text-sm text-slate-600">
          <Filter size={16} /> Filters
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-semibold">
            <tr>
              <th className="px-6 py-4">Patient</th>
              <th className="px-6 py-4">Species/Breed</th>
              <th className="px-6 py-4">Owner</th>
              <th className="px-6 py-4">Last Visit</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map(pet => {
              const owner = owners.find(o => o.id === pet.ownerId);
              return (
                <tr key={pet.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden">
                        <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${pet.id}`} alt="" />
                      </div>
                      <span className="font-bold">{pet.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">{pet.species} • {pet.breed}</td>
                  <td className="px-6 py-4 text-emerald-600 font-medium">{owner?.name || 'Unknown'}</td>
                  <td className="px-6 py-4 text-slate-500">{pet.lastVaccination || 'N/A'}</td>
                  <td className="px-6 py-4">
                    <button className="text-emerald-600 hover:underline">View File</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Patient">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Pet Name</label>
              <input required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Species</label>
              <select className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                value={formData.species} onChange={e => setFormData({...formData, species: e.target.value as Species})}>
                <option value="Dog">Dog</option>
                <option value="Cat">Cat</option>
                <option value="Bird">Bird</option>
                <option value="Rabbit">Rabbit</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Breed</label>
              <input required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                value={formData.breed} onChange={e => setFormData({...formData, breed: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Gender</label>
              <select className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value as 'Male' | 'Female'})}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Age (Years)</label>
              <input type="number" required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Weight (kg)</label>
              <input type="number" step="0.1" required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                value={formData.weight} onChange={e => setFormData({...formData, weight: e.target.value})} />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Owner (Client)</label>
            <select required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
              value={formData.ownerId} onChange={e => setFormData({...formData, ownerId: e.target.value})}>
              <option value="">Select an owner...</option>
              {owners.map(o => (
                <option key={o.id} value={o.id}>{o.name}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="w-full py-2 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 transition-colors">
            Register Patient
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default Pets;
