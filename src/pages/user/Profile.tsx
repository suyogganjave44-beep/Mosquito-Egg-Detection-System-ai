import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { User, Settings, Shield, LogOut, ShieldPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <User className="w-6 h-6 text-green-600" />
          Profile & Settings
        </h1>
      </header>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-6">
        <div className="w-20 h-20 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-3xl font-bold">
          {user?.name.charAt(0)}
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900">{user?.name}</h2>
          <p className="text-slate-500">{user?.email}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-md font-bold uppercase">{user?.role}</span>
            <span className="text-xs text-slate-500">{user?.location}</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <button onClick={() => navigate('/settings')} className="w-full bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between hover:bg-slate-50 transition-colors">
          <div className="flex items-center gap-3">
            <Settings className="w-5 h-5 text-slate-400" />
            <span className="font-medium text-slate-700">App Settings</span>
          </div>
        </button>
        <button onClick={() => navigate('/prevention')} className="w-full bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between hover:bg-slate-50 transition-colors">
          <div className="flex items-center gap-3">
            <ShieldPlus className="w-5 h-5 text-green-500" />
            <span className="font-medium text-slate-700">Prevention</span>
          </div>
        </button>
        
        <button className="w-full bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between hover:bg-slate-50 transition-colors">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-slate-400" />
            <span className="font-medium text-slate-700">Privacy Policy</span>
          </div>
        </button>
        
        <button onClick={handleLogout} className="w-full bg-red-50 p-4 rounded-xl border border-red-100 flex items-center justify-between hover:bg-red-100 transition-colors">
          <div className="flex items-center gap-3">
            <LogOut className="w-5 h-5 text-red-500" />
            <span className="font-medium text-red-600">Logout</span>
          </div>
        </button>
      </div>
    </div>
  );
}
