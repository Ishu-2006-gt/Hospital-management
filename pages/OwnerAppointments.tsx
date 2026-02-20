import React, { useMemo, useState } from 'react';
import { Calendar, Plus, Clock, MapPin, UserCheck } from 'lucide-react';
import { Appointment, Pet, User } from '../types';

interface OwnerAppointmentsProps {
  appointments: Appointment[];
  pets: Pet[];
  user: User;
  onBook: (appt: Appointment) => void;
}

const DOCTORS = [
  { id: 'd1', name: 'Dr. Aris Vets', specialty: 'General Medicine' },
  { id: 'd2', name: 'Dr. Nila Rao', specialty: 'Dermatology' },
  { id: 'd3', name: 'Dr. Karan Mehta', specialty: 'Surgery' }
];

const OwnerAppointments: React.FC<OwnerAppointmentsProps> = ({ appointments, pets, user, onBook }) => {
  const myPets = pets.filter(p => p.ownerId === user.ownerId);
  const myAppointments = appointments.filter(a => a.ownerId === user.ownerId);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [formData, setFormData] = useState({
    petId: '',
    doctorId: '',
    reason: '',
    date: '',
    time: ''
  });

  const doctorsWithAvailability = useMemo(() => {
    return DOCTORS.map((doctor) => {
      const todaysCount = appointments.filter(
        (appt) =>
          appt.doctorId === doctor.id &&
          appt.status !== 'Cancelled' &&
          appt.dateTime.slice(0, 10) === new Date().toISOString().slice(0, 10)
      ).length;

      return {
        ...doctor,
        todaysCount,
        isAvailable: todaysCount < 6
      };
    });
  }, [appointments]);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.date || !formData.time || !formData.petId || !formData.doctorId) return;

    const dateTime = new Date(`${formData.date}T${formData.time}:00`).toISOString();

    onBook({
      id: 'a' + Date.now(),
      petId: formData.petId,
      ownerId: user.ownerId!,
      doctorId: formData.doctorId,
      dateTime,
      reason: formData.reason || 'Regular Checkup',
      status: 'Scheduled'
    });

    setFormData({ petId: '', doctorId: '', reason: '', date: '', time: '' });
    setIsBookingOpen(false);
    window.alert('Appointment booked successfully. Invoice created under Invoices & Payments.');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Bookings</h1>
        <button
          onClick={() => setIsBookingOpen(prev => !prev)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-bold"
        >
          <Plus size={18} /> Book Visit
        </button>
      </div>

      <div className="bg-white p-5 rounded-2xl border shadow-sm">
        <h3 className="text-sm font-bold uppercase text-slate-500 mb-3">Available Doctors</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {doctorsWithAvailability.map(doc => (
            <div key={doc.id} className="border rounded-xl p-3 bg-slate-50">
              <p className="font-bold text-slate-900 flex items-center gap-2">
                <UserCheck size={14} className="text-blue-600" />
                {doc.name}
              </p>
              <p className="text-xs text-slate-500 mt-1">{doc.specialty}</p>
              <p className={`text-xs mt-2 font-semibold ${doc.isAvailable ? 'text-emerald-600' : 'text-red-600'}`}>
                {doc.isAvailable ? 'Available Today' : 'Fully Booked Today'}
              </p>
            </div>
          ))}
        </div>
      </div>

      {isBookingOpen && (
        <form onSubmit={handleBook} className="bg-white p-5 rounded-2xl border shadow-sm space-y-4">
          <h3 className="font-bold text-slate-900">Book Doctor Appointment</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Select Pet</label>
              <select
                required
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.petId}
                onChange={e => setFormData({ ...formData, petId: e.target.value })}
              >
                <option value="">Choose pet...</option>
                {myPets.map(pet => (
                  <option key={pet.id} value={pet.id}>{pet.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Select Doctor</label>
              <select
                required
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.doctorId}
                onChange={e => setFormData({ ...formData, doctorId: e.target.value })}
              >
                <option value="">Choose doctor...</option>
                {doctorsWithAvailability
                  .filter(doc => doc.isAvailable)
                  .map(doc => (
                    <option key={doc.id} value={doc.id}>
                      {doc.name} - {doc.specialty}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Date</label>
              <input
                required
                type="date"
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.date}
                onChange={e => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Time</label>
              <input
                required
                type="time"
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.time}
                onChange={e => setFormData({ ...formData, time: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Reason for Visit</label>
            <input
              className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Vaccination, fever, skin issue..."
              value={formData.reason}
              onChange={e => setFormData({ ...formData, reason: e.target.value })}
            />
          </div>

          <button type="submit" className="bg-blue-600 text-white px-5 py-2 rounded-lg font-bold hover:bg-blue-700">
            Confirm Booking
          </button>
        </form>
      )}

      <div className="grid gap-4">
        {myAppointments.map(appt => {
          const pet = pets.find(p => p.id === appt.petId);
          const doctor = DOCTORS.find(d => d.id === appt.doctorId);
          const dt = new Date(appt.dateTime);
          const day = dt.toLocaleDateString('en-US', { day: '2-digit' });
          const month = dt.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
          const timeLabel = dt.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

          return (
            <div key={appt.id} className="bg-white p-5 rounded-2xl border shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex flex-col items-center justify-center font-bold">
                  <span className="text-[10px] opacity-60">{month}</span>
                  <span>{day}</span>
                </div>
                <div>
                  <h4 className="font-bold">{pet?.name}</h4>
                  <p className="text-xs text-slate-500 flex items-center gap-1"><Clock size={12} /> {timeLabel} - {appt.reason}</p>
                  <p className="text-xs text-slate-400 flex items-center gap-1"><MapPin size={12} /> {doctor?.name || 'Assigned Doctor'}, Main Clinic</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-[10px] font-bold uppercase">{appt.status}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OwnerAppointments;
