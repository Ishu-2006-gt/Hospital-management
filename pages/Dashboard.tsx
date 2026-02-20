import React from 'react';
import { Activity, Hotel, AlertCircle } from 'lucide-react';
import { Admission } from '../types';

interface DashboardProps {
  admissions: Admission[];
}

const Dashboard: React.FC<DashboardProps> = ({ admissions }) => {
  const admittedCount = admissions.length;
  const criticalCount = admissions.filter(a => a.status === 'Critical').length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Doctor Dashboard</h1>
          <p className="text-slate-500">Current admitted patients in the hospital</p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
          <Activity size={16} className="text-emerald-600 animate-pulse" />
          <span className="text-xs font-bold text-emerald-700 uppercase tracking-tighter">Live Bed Count</span>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-500 font-semibold">Admitted Now</p>
            <p className="text-6xl font-black text-slate-900 mt-2">{admittedCount}</p>
            <p className="text-sm text-slate-500 mt-2">patients currently admitted</p>
          </div>
          <div className="w-20 h-20 rounded-2xl bg-emerald-50 flex items-center justify-center border border-emerald-100">
            <Hotel size={34} className="text-emerald-600" />
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="flex items-center gap-2 mb-3">
          <AlertCircle size={16} className={criticalCount > 0 ? 'text-red-500' : 'text-slate-400'} />
          <p className="text-sm font-semibold text-slate-700">Critical admissions</p>
        </div>
        <p className={`text-2xl font-bold ${criticalCount > 0 ? 'text-red-600' : 'text-slate-700'}`}>{criticalCount}</p>
        <p className="text-xs text-slate-500 mt-1">patients needing urgent observation</p>
      </div>
    </div>
  );
};

export default Dashboard;
