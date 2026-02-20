
import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Dog, 
  Calendar, 
  Stethoscope, 
  Pill, 
  Hotel, 
  ReceiptIndianRupee, 
  Bot,
  LogOut,
  HeartPulse,
  ClipboardList
} from 'lucide-react';
import { ViewState, Role, User } from '../types';

interface SidebarProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  user: User;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate, user, onLogout }) => {
  const doctorItems = [
    { id: 'Dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'Owners', icon: Users, label: 'Owners & Clients' },
    { id: 'Pets', icon: Dog, label: 'Pet Registry' },
    { id: 'Appointments', icon: Calendar, label: 'Appointments' },
    { id: 'Medical', icon: Stethoscope, label: 'Clinical Notes' },
    { id: 'Pharmacy', icon: Pill, label: 'Pharmacy/Store' },
    { id: 'Hospital', icon: Hotel, label: 'Inpatient Care' },
    { id: 'Billing', icon: ReceiptIndianRupee, label: 'Billing & Accounts' },
    { id: 'AI_Assistant', icon: Bot, label: 'AI Health Hub' },
  ];

  const ownerItems = [
    { id: 'Owner_Dashboard', icon: HeartPulse, label: 'My Pet Stats' },
    { id: 'Owner_Pets', icon: Dog, label: 'My Pets' },
    { id: 'Owner_Appointments', icon: Calendar, label: 'Bookings' },
    { id: 'Owner_Records', icon: ClipboardList, label: 'Medical History' },
    { id: 'Owner_Billing', icon: ReceiptIndianRupee, label: 'Invoices & Payments' },
    { id: 'AI_Assistant', icon: Bot, label: 'AI Vet Advice' },
  ];

  const menuItems = user.role === 'Doctor' ? doctorItems : ownerItems;

  return (
    <div className="w-64 bg-slate-900 h-screen fixed left-0 top-0 text-white flex flex-col border-r border-slate-800 z-50">
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${user.role === 'Doctor' ? 'bg-emerald-500' : 'bg-blue-500'}`}>
          <Dog className="text-white" size={24} />
        </div>
        <div>
          <h1 className="font-bold text-lg leading-tight">VetCare Pro</h1>
          <p className="text-xs text-slate-400">{user.role} Portal</p>
        </div>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id as ViewState)}
            className={`w-full flex items-center gap-3 px-6 py-3.5 transition-all text-sm font-medium ${
              currentView === item.id 
                ? `${user.role === 'Doctor' ? 'bg-emerald-600/10 text-emerald-400 border-r-4 border-emerald-500' : 'bg-blue-600/10 text-blue-400 border-r-4 border-blue-500'}` 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={20} />
            {item.label}
          </button>
        ))}
      </nav>
      
      <div className="p-4 border-t border-slate-800 space-y-4">
        <div className="bg-slate-800 rounded-lg p-3 flex items-center gap-3">
          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}`} className="w-10 h-10 rounded-full bg-slate-700" alt="User" />
          <div className="overflow-hidden">
            <p className="text-sm font-semibold truncate">{user.name}</p>
            <p className="text-xs text-slate-500 truncate">{user.email}</p>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all text-sm font-medium"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
