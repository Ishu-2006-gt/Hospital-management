
import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Pharmacy from './pages/Pharmacy';
import Medical from './pages/Medical';
import Login from './pages/Login';
import OwnerDashboard from './pages/OwnerDashboard';
import Owners from './pages/Owners';
import Pets from './pages/Pets';
import Appointments from './pages/Appointments';
import Hospital from './pages/Hospital';
import BillingPage from './pages/Billing';
import OwnerPets from './pages/OwnerPets';
import OwnerAppointments from './pages/OwnerAppointments';
import OwnerRecords from './pages/OwnerRecords';
import OwnerBilling from './pages/OwnerBilling';
import { ViewState, User, Owner, Pet, Appointment, Medicine, Admission, Billing, MedicalRecord, ActivityEntry } from './types';
import { INITIAL_OWNERS, INITIAL_PETS, INITIAL_APPOINTMENTS, INITIAL_MEDICINES, INITIAL_ADMISSIONS, INITIAL_BILLING } from './mockData';
import { Bell, Search, Settings, HelpCircle } from 'lucide-react';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api').replace(/\/$/, '');

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewState>('Dashboard');
  const [isHydrated, setIsHydrated] = useState(false);

  // Dynamic States
  const [owners, setOwners] = useState<Owner[]>([]);
  const [pets, setPets] = useState<Pet[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [admissions, setAdmissions] = useState<Admission[]>([]);
  const [billings, setBillings] = useState<Billing[]>([]);
  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>([]);
  const [activityLog, setActivityLog] = useState<ActivityEntry[]>([]);

  // 1. Initial Data Loading (MySQL-backed API)
  useEffect(() => {
    const loadData = async () => {
      const normalizeOwners = (incomingOwners: Owner[]): Owner[] =>
        incomingOwners.map(owner => ({ ...owner, password: owner.password || 'owner123' }));

      try {
        const response = await fetch(`${API_BASE_URL}/state`);
        const payload = await response.json();
        const data = payload?.data;

        if (!response.ok || !data) {
          throw new Error('No remote state available');
        }

        setOwners(Array.isArray(data.owners) ? normalizeOwners(data.owners) : []);
        setPets(Array.isArray(data.pets) ? data.pets : []);
        setAppointments(Array.isArray(data.appointments) ? data.appointments : []);
        setMedicines(Array.isArray(data.medicines) ? data.medicines : []);
        setAdmissions(Array.isArray(data.admissions) ? data.admissions : []);
        setBillings(Array.isArray(data.billings) ? data.billings : []);
        setMedicalRecords(Array.isArray(data.medicalRecords) ? data.medicalRecords : []);
        setActivityLog(Array.isArray(data.activityLog) ? data.activityLog : []);
      } catch (error) {
        console.error('Failed to load remote data, using defaults:', error);
        setOwners(normalizeOwners(INITIAL_OWNERS));
        setPets(INITIAL_PETS);
        setAppointments(INITIAL_APPOINTMENTS);
        setMedicines(INITIAL_MEDICINES);
        setAdmissions(INITIAL_ADMISSIONS);
        setBillings(INITIAL_BILLING);
        setMedicalRecords([]);
        setActivityLog([]);
      } finally {
        setIsHydrated(true);
      }
    };

    loadData();
  }, []);

  // 2. Data Persistence Hook
  useEffect(() => {
    if (!isHydrated) return;

    const controller = new AbortController();
    const timer = setTimeout(() => {
      fetch(`${API_BASE_URL}/state`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          owners,
          pets,
          appointments,
          medicines,
          admissions,
          billings,
          medicalRecords,
          activityLog
        }),
        signal: controller.signal
      }).catch((error) => {
        console.error('Failed to sync data to API:', error);
      });
    }, 300);

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [owners, pets, appointments, medicines, admissions, billings, medicalRecords, activityLog, isHydrated]);

  // 3. Real-time Telemetry Simulation (fluctuating vitals)
  useEffect(() => {
    const interval = setInterval(() => {
      setAdmissions(prev => prev.map(adm => ({
        ...adm,
        telemetry: {
          heartRate: Math.floor(Math.random() * (120 - 70) + 70),
          temp: parseFloat((Math.random() * (39.5 - 37.5) + 37.5).toFixed(1))
        }
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const logActivity = useCallback((message: string, type: ActivityEntry['type'] = 'info') => {
    const entry: ActivityEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toLocaleTimeString(),
      message,
      type
    };
    setActivityLog(prev => [entry, ...prev].slice(0, 50));
  }, []);

  // Set default view based on role
  useEffect(() => {
    if (user) {
      setCurrentView(user.role === 'Doctor' ? 'Dashboard' : 'Owner_Dashboard');
      logActivity(`User ${user.name} logged into ${user.role} portal`, 'success');
    }
  }, [user, logActivity]);

  // State Handlers
  const handleAddOwner = (owner: Owner) => {
    setOwners([...owners, owner]);
    logActivity(`Registered new owner: ${owner.name}`, 'success');
  };

  const handleAddPet = (pet: Pet) => {
    setPets([...pets, pet]);
    logActivity(`New patient added: ${pet.name} (${pet.species})`, 'success');
  };

  const handleAddAppointment = (appt: Appointment) => {
    setAppointments([...appointments, appt]);
    logActivity(`Appointment booked for pet ID ${appt.petId}`, 'info');
  };

  const handleOwnerBookAppointment = (appt: Appointment) => {
    setAppointments([...appointments, appt]);
    const consultationFee = 700;
    const newBill: Billing = {
      id: 'b' + Date.now(),
      ownerId: appt.ownerId,
      petId: appt.petId,
      amount: consultationFee,
      status: 'Pending',
      date: appt.dateTime.split('T')[0],
      items: [{ description: `Doctor Consultation (${appt.doctorId})`, price: consultationFee }]
    };
    setBillings([...billings, newBill]);
    logActivity(`Appointment and invoice generated for pet ID ${appt.petId}`, 'success');
  };

  const handleUpdateAppointment = (id: string, status: Appointment['status']) => {
    setAppointments(appointments.map(a => a.id === id ? { ...a, status } : a));
    logActivity(`Appointment ${id} status changed to ${status}`, 'info');
  };

  const handleAddMedicalRecord = (record: MedicalRecord) => {
    setMedicalRecords([...medicalRecords, record]);
    logActivity(`Medical record updated for pet ID ${record.petId}`, 'success');
  };

  const handleUpdateBillingStatus = (id: string, status: Billing['status']) => {
    setBillings(billings.map(b => b.id === id ? { ...b, status } : b));
    logActivity(`Payment received for invoice #${id.slice(-4)}`, 'success');
  };

  const handleUpdateAdmissionStatus = (id: string, status: Admission['status']) => {
    setAdmissions(admissions.map(a => a.id === id ? { ...a, status } : a));
    logActivity(`Inpatient status for ${id} updated to ${status}`, status === 'Critical' ? 'alert' : 'info');
  };

  if (!user) return <Login owners={owners} onLogin={setUser} onRegisterOwner={handleAddOwner} />;

  const commonProps = {
    owners, pets, appointments, medicines, admissions, billings, medicalRecords, activityLog, user
  };

  const renderView = () => {
    switch (currentView) {
      case 'Dashboard': return <Dashboard {...commonProps} />;
      case 'Owners': return <Owners {...commonProps} onAdd={handleAddOwner} />;
      case 'Pets': return <Pets {...commonProps} onAdd={handleAddPet} />;
      case 'Appointments': return <Appointments {...commonProps} onAdd={handleAddAppointment} onUpdateStatus={handleUpdateAppointment} />;
      case 'Pharmacy': return <Pharmacy {...commonProps} onAdd={(m) => setMedicines([...medicines, m])} onDelete={(id) => setMedicines(medicines.filter(m => m.id !== id))} />;
      case 'Medical': return <Medical {...commonProps} onSaveRecord={handleAddMedicalRecord} />;
      case 'Hospital': return <Hospital {...commonProps} onAdd={(a) => setAdmissions([...admissions, a])} onUpdateStatus={handleUpdateAdmissionStatus} />;
      case 'Billing': return <BillingPage {...commonProps} onAdd={(b) => setBillings([...billings, b])} onUpdateStatus={handleUpdateBillingStatus} />;
      case 'Owner_Dashboard': return <OwnerDashboard {...commonProps} />;
      case 'Owner_Pets': return <OwnerPets {...commonProps} onAdd={handleAddPet} />;
      case 'Owner_Appointments': return <OwnerAppointments {...commonProps} onBook={handleOwnerBookAppointment} />;
      case 'Owner_Records': return <OwnerRecords {...commonProps} />;
      case 'Owner_Billing': return <OwnerBilling {...commonProps} onPay={handleUpdateBillingStatus} />;
      default: return <Dashboard {...commonProps} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar 
        currentView={currentView} 
        onNavigate={setCurrentView} 
        user={user} 
        onLogout={() => { setUser(null); logActivity('User logged out', 'info'); }} 
      />
      <main className="flex-1 ml-64 min-h-screen flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-30">
          <div className="flex items-center gap-4 w-1/3">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input type="text" placeholder="Global search..." className="w-full pl-10 pr-4 py-1.5 text-sm border-none bg-slate-50 rounded-full focus:ring-2 focus:ring-emerald-500 outline-none" />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 border-r border-slate-200 pr-6">
              <div className="relative">
                <Bell size={20} className="text-slate-500" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
              </div>
              <HelpCircle size={20} className="text-slate-500" />
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-slate-800">{user.name}</p>
              <div className="flex items-center gap-1 justify-end">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
                <p className="text-[10px] text-slate-400">Live Connection</p>
              </div>
            </div>
          </div>
        </header>
        <div className="p-8 max-w-7xl mx-auto w-full">{renderView()}</div>
      </main>
    </div>
  );
};

export default App;
