
import React, { useState } from 'react';
import { Dog, Plus } from 'lucide-react';
import { Pet, User, Species } from '../types';
import Modal from '../components/Modal';

interface OwnerPetsProps {
  pets: Pet[];
  user: User;
  onAdd: (pet: Pet) => void;
}

const OwnerPets: React.FC<OwnerPetsProps> = ({ pets, user, onAdd }) => {
  const myPets = pets.filter(p => p.ownerId === user.ownerId);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    species: 'Dog' as Species,
    breed: '',
    age: '',
    weight: '',
    gender: 'Male' as 'Male' | 'Female'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onAdd({
      id: 'p' + Date.now(),
      ownerId: user.ownerId || '',
      name: formData.name,
      species: formData.species,
      breed: formData.breed,
      age: Number(formData.age),
      weight: Number(formData.weight),
      gender: formData.gender,
      allergies: []
    });

    setFormData({
      name: '',
      species: 'Dog',
      breed: '',
      age: '',
      weight: '',
      gender: 'Male'
    });
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">My Pets</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-bold hover:bg-blue-700"
        >
          <Plus size={16} /> Add My Pet
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {myPets.length === 0 ? (
          <div className="col-span-full bg-white p-10 rounded-2xl border border-dashed text-center text-slate-500">
            No pets added yet. Click "Add My Pet" to register your first pet.
          </div>
        ) : (
          myPets.map(pet => (
            <div key={pet.id} className="bg-white p-6 rounded-2xl border shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${pet.id}`} alt="" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">{pet.name}</h2>
                  <p className="text-slate-500">{pet.breed} • {pet.age} Years Old</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-slate-50 rounded-xl">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Weight</p>
                  <p className="font-bold">{pet.weight} kg</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Vaccination</p>
                  <p className="font-bold text-emerald-600">Up to date</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Pet">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Pet Name</label>
            <input
              required
              className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Species</label>
              <select
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.species}
                onChange={e => setFormData({ ...formData, species: e.target.value as Species })}
              >
                <option value="Dog">Dog</option>
                <option value="Cat">Cat</option>
                <option value="Bird">Bird</option>
                <option value="Rabbit">Rabbit</option>
                <option value="Reptile">Reptile</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Breed</label>
              <input
                required
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.breed}
                onChange={e => setFormData({ ...formData, breed: e.target.value })}
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Age</label>
              <input
                required
                min={0}
                type="number"
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.age}
                onChange={e => setFormData({ ...formData, age: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Weight (kg)</label>
              <input
                required
                min={0}
                step="0.1"
                type="number"
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.weight}
                onChange={e => setFormData({ ...formData, weight: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Gender</label>
              <select
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.gender}
                onChange={e => setFormData({ ...formData, gender: e.target.value as 'Male' | 'Female' })}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700">
            Save Pet
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default OwnerPets;
