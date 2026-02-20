
import React, { useState } from 'react';
import { Hotel, Plus, Activity, Heart, Thermometer, Zap } from 'lucide-react';
import { Admission, Pet } from '../types';
import Modal from '../components/Modal';

interface HospitalProps {
  admissions: Admission[];
  pets: Pet[];
  onAdd: (adm: Admission) => void;
  onUpdateStatus: (id: string, status: Admission['status']) => void;
}

const Hospital: React.FC<HospitalProps> = ({ admissions, pets, onAdd, onUpdateStatus }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    petId: '',
    reason: '',
    cageNumber: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      id: 'adm' + Date.now(),
      petId: formData.petId,
      cageNumber: formData.cageNumber || 'C-' + Math.floor(Math.random() * 100),
      admittedAt: new Date().toISOString(),
      reason: formData.reason,
      status: 'Stable',
      telemetry: { heartRate: 85, temp: 38.2 }
    });
    setIsModalOpen(false);
    setFormData({ petId: '', reason: '', cageNumber: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Inpatient Monitoring</h1>
          <p className="text-slate-500">Real-time vital sign tracking</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 flex items-center gap-2 text-sm font-medium shadow-sm transition-transform active:scale-95"
        >
          <Plus size={18} /> Admit Patient
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {admissions.length === 0 ? (
          <div className="col-span-full bg-white p-12 text-center rounded-2xl border border-dashed border-slate-300">
            <Hotel className="mx-auto text-slate-200 mb-4" size={48} />
            <p className="text-slate-500">No patients currently admitted.</p>
          </div>
        ) : (
          admissions.map(adm => {
            const pet = pets.find(p => p.id === adm.petId);
            return (
              <div key={adm.id} className={`bg-white rounded-2xl border ${adm.status === 'Critical' ? 'border-red-200' : 'border-slate-200'} overflow-hidden shadow-sm flex flex-col transition-all hover:shadow-md`}>
                <div className={`p-3 text-center text-xs font-bold uppercase flex items-center justify-center gap-2 ${
                  adm.status === 'Critical' ? 'bg-red-500 text-white animate-pulse' : 
                  adm.status === 'Stable' ? 'bg-emerald-500 text-white' : 'bg-blue-500 text-white'
                }`}>
                  {adm.status === 'Critical' && <Zap size={14} className="fill-white" />}
                  Cage {adm.cageNumber} • {adm.status}
                </div>
                <div className="p-6 flex-1 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-slate-50 rounded-full flex items-center justify-center border-2 border-slate-100 overflow-hidden shadow-inner">
                      <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${pet?.id}`} alt="" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">{pet?.name}</h4>
                      <p className="text-xs text-slate-500">{pet?.species} • {pet?.breed}</p>
                    </div>
                  </div>

                  {/* Telemetry Display */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-2 mb-1">
                        <Heart size={14} className={`${adm.status === 'Critical' ? 'text-red-500 animate-bounce' : 'text-emerald-500'}`} />
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Heart Rate</span>
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl font-black text-slate-800">{adm.telemetry?.heartRate || '--'}</span>
                        <span className="text-[10px] text-slate-400">BPM</span>
                      </div>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-2 mb-1">
                        <Thermometer size={14} className="text-blue-500" />
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Temp</span>
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl font-black text-slate-800">{adm.telemetry?.temp || '--'}</span>
                        <span className="text-[10px] text-slate-400">°C</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400 font-medium">Status Control:</span>
                      <div className="flex gap-1">
                        <button onClick={() => onUpdateStatus(adm.id, 'Critical')} className={`px-2 py-1 rounded border ${adm.status === 'Critical' ? 'bg-red-50 border-red-200 text-red-600 font-bold' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>Crit</button>
                        <button onClick={() => onUpdateStatus(adm.id, 'Stable')} className={`px-2 py-1 rounded border ${adm.status === 'Stable' ? 'bg-emerald-50 border-emerald-200 text-emerald-600 font-bold' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>Stab</button>
                        <button onClick={() => onUpdateStatus(adm.id, 'Recovering')} className={`px-2 py-1 rounded border ${adm.status === 'Recovering' ? 'bg-blue-50 border-blue-200 text-blue-600 font-bold' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>Rec</button>
                      </div>
                    </div>
                    <div className="text-sm bg-slate-900 text-emerald-400 p-3 rounded-lg font-mono text-[10px] border border-slate-800">
                      <p className="opacity-50 tracking-tighter uppercase mb-1">Observation Log</p>
                      <p className="leading-tight truncate">RES: {adm.reason}</p>
                      <p className="leading-tight mt-1 animate-pulse">{'>>'} SYS_MONITOR: ACTIVE</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Admit Patient">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Select Patient</label>
            <select required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
              value={formData.petId} onChange={e => setFormData({...formData, petId: e.target.value})}>
              <option value="">Choose a patient...</option>
              {pets.map(p => (
                <option key={p.id} value={p.id}>{p.name} ({p.breed})</option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Reason for Admission</label>
            <textarea required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none h-24"
              placeholder="Diagnosis, surgery recovery, observations..." value={formData.reason} onChange={e => setFormData({...formData, reason: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Cage Assignment (Optional)</label>
            <input className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="E.g. C-101" value={formData.cageNumber} onChange={e => setFormData({...formData, cageNumber: e.target.value})} />
          </div>
          <button type="submit" className="w-full py-2 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 transition-colors shadow-sm">
            Admit Patient
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default Hospital;
