
import React, { useState } from 'react';
import { Calendar, Plus, Search, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Appointment, Pet, Owner } from '../types';
import Modal from '../components/Modal';

interface AppointmentsProps {
  appointments: Appointment[];
  pets: Pet[];
  owners: Owner[];
  onAdd: (appt: Appointment) => void;
  onUpdateStatus: (id: string, status: Appointment['status']) => void;
}

const Appointments: React.FC<AppointmentsProps> = ({ appointments, pets, owners, onAdd, onUpdateStatus }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    petId: '',
    reason: '',
    dateTime: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pet = pets.find(p => p.id === formData.petId);
    if (!pet) return;

    onAdd({
      id: 'a' + Date.now(),
      petId: formData.petId,
      ownerId: pet.ownerId,
      doctorId: 'd1', // Mock doctor
      dateTime: formData.dateTime,
      reason: formData.reason,
      status: 'Scheduled'
    });
    setIsModalOpen(false);
    setFormData({ petId: '', reason: '', dateTime: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Scheduler</h1>
          <p className="text-slate-500">Manage daily bookings and doctor availability</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 flex items-center gap-2 text-sm font-medium shadow-sm"
        >
          <Plus size={18} /> New Appointment
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {appointments.length === 0 ? (
            <div className="bg-white p-12 text-center rounded-xl border border-dashed border-slate-300">
              <Calendar className="mx-auto text-slate-200 mb-4" size={48} />
              <p className="text-slate-500">No appointments scheduled for today.</p>
            </div>
          ) : (
            appointments.map(appt => {
              const pet = pets.find(p => p.id === appt.petId);
              const owner = owners.find(o => o.id === appt.ownerId);
              return (
                <div key={appt.id} className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between shadow-sm hover:border-emerald-200 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-50 rounded-lg flex flex-col items-center justify-center border border-slate-100">
                      <span className="text-[10px] uppercase text-slate-400 font-bold">Time</span>
                      <span className="text-sm font-bold text-slate-700">{new Date(appt.dateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{pet?.name} <span className="text-slate-400 text-sm font-normal">({pet?.species})</span></h4>
                      <p className="text-xs text-slate-500">Reason: {appt.reason}</p>
                      <p className="text-xs text-emerald-600 font-medium">Owner: {owner?.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                      appt.status === 'Scheduled' ? 'bg-blue-100 text-blue-700' :
                      appt.status === 'Confirmed' ? 'bg-purple-100 text-purple-700' :
                      appt.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {appt.status}
                    </span>
                    <div className="flex">
                      {appt.status === 'Scheduled' && (
                        <button onClick={() => onUpdateStatus(appt.id, 'Confirmed')} className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg" title="Confirm"><CheckCircle size={18} /></button>
                      )}
                      {appt.status !== 'Cancelled' && appt.status !== 'Completed' && (
                        <button onClick={() => onUpdateStatus(appt.id, 'Cancelled')} className="p-2 text-red-600 hover:bg-red-50 rounded-lg" title="Cancel"><XCircle size={18} /></button>
                      )}
                      {appt.status === 'Confirmed' && (
                         <button onClick={() => onUpdateStatus(appt.id, 'Completed')} className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg" title="Complete"><CheckCircle size={18} /></button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="bg-emerald-900 text-white p-6 rounded-2xl shadow-lg h-fit">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Clock size={20} /> Today's Queue</h3>
          <div className="space-y-4">
            <div className="p-3 bg-white/10 rounded-xl border border-white/10 backdrop-blur-sm">
              <p className="text-xs text-emerald-200 font-bold">NEXT PATIENT</p>
              <p className="font-bold text-lg">{pets[0]?.name || 'N/A'}</p>
              <p className="text-xs text-emerald-200/60">Room 204 • Observation</p>
            </div>
          </div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Schedule Appointment">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Patient</label>
            <select required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
              value={formData.petId} onChange={e => setFormData({...formData, petId: e.target.value})}>
              <option value="">Select patient...</option>
              {pets.map(p => (
                <option key={p.id} value={p.id}>{p.name} ({p.breed})</option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Reason for Visit</label>
            <input required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="E.g. Vaccination, Surgery, Skin check..." value={formData.reason} onChange={e => setFormData({...formData, reason: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Date & Time</label>
            <input type="datetime-local" required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
              value={formData.dateTime} onChange={e => setFormData({...formData, dateTime: e.target.value})} />
          </div>
          <button type="submit" className="w-full py-2 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 transition-colors shadow-sm">
            Book Appointment
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default Appointments;
