
import React from 'react';
import { Dog, Calendar, ReceiptIndianRupee, Activity, Heart, ShieldCheck, Sparkles } from 'lucide-react';
import StatCard from '../components/StatCard';
import { Appointment, Billing, Pet, User } from '../types';
import { formatINR } from '../utils/currency';

interface OwnerDashboardProps {
  pets: Pet[];
  appointments: Appointment[];
  billings: Billing[];
  user: User;
}

const OwnerDashboard: React.FC<OwnerDashboardProps> = ({ pets, appointments, billings, user }) => {
  const myPets = pets.filter(p => p.ownerId === user.ownerId);
  const myUpcomingAppointments = appointments.filter(a => a.ownerId === user.ownerId && a.status === 'Scheduled');
  const myUnpaidTotal = billings
    .filter(b => b.ownerId === user.ownerId && b.status !== 'Paid')
    .reduce((sum, bill) => sum + bill.amount, 0);

  const nextApptLabel = myUpcomingAppointments.length > 0
    ? new Date(myUpcomingAppointments[0].dateTime).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
    : 'None';

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back, {user.name}!</h1>
          <p className="text-slate-500">Here's how your furry friends are doing today</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2 text-sm font-medium shadow-sm">
          <Calendar size={18} />
          Book Appointment
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard label="My Registered Pets" value={myPets.length} icon={Dog} color="bg-blue-500" />
        <StatCard label="Next Appointment" value={nextApptLabel} icon={Calendar} color="bg-indigo-500" />
        <StatCard label="Unpaid Invoices" value={formatINR(myUnpaidTotal)} icon={ReceiptIndianRupee} color="bg-emerald-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Heart className="text-red-500" size={20} />
            Active Health Status
          </h3>
          <div className="space-y-4">
            {myPets.map(pet => (
              <div key={pet.id} className="p-4 rounded-xl border border-slate-100 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${pet.id}`} alt={pet.name} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{pet.name}</h4>
                    <p className="text-xs text-slate-500">{pet.breed} • {pet.age} years</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                    Perfectly Stable
                  </span>
                  <p className="text-[10px] text-slate-400 mt-1">Last seen: 10 days ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-600 to-blue-700 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                <Sparkles size={20} />
                AI Health Predictor
              </h3>
              <p className="text-blue-100 text-sm mb-4">
                Based on Buddy's last checkup, he's 95% healthy. Keep up the regular walks!
              </p>
              <button className="bg-white text-blue-700 px-4 py-2 rounded-lg text-xs font-bold hover:bg-blue-50 transition-colors">
                View AI Analysis
              </button>
            </div>
            <Activity className="absolute bottom-[-20px] right-[-20px] text-white/10" size={160} />
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <ShieldCheck className="text-blue-600" size={20} />
              Upcoming Vaccinations
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span className="text-sm font-medium text-slate-700">Buddy: DHPP Booster</span>
                </div>
                <span className="text-xs text-slate-400">Due June 12</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100 opacity-50">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-slate-400"></div>
                  <span className="text-sm font-medium text-slate-700">Milo: Rabies</span>
                </div>
                <span className="text-xs text-slate-400">Done Jan 10</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;
