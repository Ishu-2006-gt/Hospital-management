import React, { useState } from 'react';
import { Dog, ShieldCheck, User as UserIcon } from 'lucide-react';
import { Owner, User } from '../types';

interface LoginProps {
  owners: Owner[];
  onLogin: (user: User) => void;
  onRegisterOwner: (owner: Owner) => void;
}

type LoginMode = 'Doctor' | 'Owner';

const Login: React.FC<LoginProps> = ({ owners, onLogin, onRegisterOwner }) => {
  const [mode, setMode] = useState<LoginMode>('Owner');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [signupData, setSignupData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    address: ''
  });
  const [signupError, setSignupError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'Doctor') {
      const doctorEmail = 'doctor@vetcare.com';
      const doctorPassword = 'doctor123';

      if (email.toLowerCase() === doctorEmail && password === doctorPassword) {
        onLogin({ id: 'u1', name: 'Dr. Aris Vets', email: doctorEmail, role: 'Doctor', doctorId: 'd1' });
        return;
      }

      setError('Invalid doctor email or password.');
      return;
    }

    const owner = owners.find(o => o.email.toLowerCase() === email.toLowerCase() && o.password === password);
    if (!owner) {
      setError('Invalid owner email or password.');
      return;
    }

    onLogin({
      id: `u_${owner.id}`,
      name: owner.name,
      email: owner.email,
      role: 'Owner',
      ownerId: owner.id
    });
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setSignupError('');

    const exists = owners.some(o => o.email.toLowerCase() === signupData.email.toLowerCase());
    if (exists) {
      setSignupError('This email already exists. Please login.');
      return;
    }

    const newOwner: Owner = {
      id: 'o' + Date.now(),
      name: signupData.name,
      phone: signupData.phone,
      email: signupData.email,
      password: signupData.password,
      address: signupData.address,
      registeredAt: new Date().toISOString().split('T')[0]
    };

    onRegisterOwner(newOwner);
    onLogin({
      id: `u_${newOwner.id}`,
      name: newOwner.name,
      email: newOwner.email,
      role: 'Owner',
      ownerId: newOwner.id
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
        <div className="bg-emerald-600 p-12 text-white flex flex-col justify-between">
          <div>
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
              <Dog size={40} className="text-white" />
            </div>
            <h1 className="text-4xl font-bold mb-4">VetCare Pro</h1>
            <p className="text-emerald-50 text-lg">Secure login for doctors and pet owners.</p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm">
              <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                <ShieldCheck size={12} />
              </div>
              Owner login requires registered email and password.
            </div>
            <p className="text-xs text-emerald-100">Doctor demo credentials: doctor@vetcare.com / doctor123</p>
          </div>
        </div>

        <div className="p-8 md:p-10 space-y-8 overflow-y-auto">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Login</h2>
            <p className="text-slate-500 mt-1">Use your corresponding portal credentials.</p>
          </div>

          <div className="grid grid-cols-2 bg-slate-100 rounded-xl p-1">
            <button
              onClick={() => setMode('Owner')}
              className={`py-2 rounded-lg text-sm font-semibold ${mode === 'Owner' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'}`}
            >
              Owner Login
            </button>
            <button
              onClick={() => setMode('Doctor')}
              className={`py-2 rounded-lg text-sm font-semibold ${mode === 'Doctor' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600'}`}
            >
              Doctor Login
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Email</label>
              <input
                type="email"
                required
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Password</label>
              <input
                type="password"
                required
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
            {error && <p className="text-sm text-red-600 font-medium">{error}</p>}
            <button
              type="submit"
              className="w-full py-2.5 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
            >
              {mode === 'Doctor' ? <ShieldCheck size={18} /> : <UserIcon size={18} />}
              Continue
            </button>
          </form>

          <div className="border-t border-slate-200 pt-6">
            <h3 className="text-lg font-bold text-slate-900">New Customer Signup</h3>
            <p className="text-sm text-slate-500 mb-4">Create a pet owner account to login with email and password.</p>
            <form onSubmit={handleSignup} className="space-y-3">
              <input
                required
                placeholder="Full Name"
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                value={signupData.name}
                onChange={e => setSignupData({ ...signupData, name: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  placeholder="Phone"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                  value={signupData.phone}
                  onChange={e => setSignupData({ ...signupData, phone: e.target.value })}
                />
                <input
                  type="email"
                  required
                  placeholder="Email"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                  value={signupData.email}
                  onChange={e => setSignupData({ ...signupData, email: e.target.value })}
                />
              </div>
              <input
                required
                minLength={6}
                type="password"
                placeholder="Password (min 6 chars)"
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                value={signupData.password}
                onChange={e => setSignupData({ ...signupData, password: e.target.value })}
              />
              <input
                required
                placeholder="Address"
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                value={signupData.address}
                onChange={e => setSignupData({ ...signupData, address: e.target.value })}
              />
              {signupError && <p className="text-sm text-red-600 font-medium">{signupError}</p>}
              <button type="submit" className="w-full py-2.5 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors">
                Register New Customer
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
