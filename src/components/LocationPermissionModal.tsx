import React from 'react';
import { useLocation } from '../context/LocationContext';
import { MapPin, X } from 'lucide-react';

export function LocationPermissionModal() {
  const { showPrompt, requestPermission, denyPermission } = useLocation();

  if (!showPrompt) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-sm p-6 shadow-2xl relative overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="absolute top-0 left-0 w-full h-32 bg-green-500/10 rounded-t-3xl" />
        
        <button 
          onClick={denyPermission}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative z-10 flex flex-col items-center text-center mt-4">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 shadow-inner">
            <MapPin className="w-10 h-10" />
          </div>
          
          <h2 className="text-xl font-extrabold text-slate-900 mb-2">Enable Location Services</h2>
          <p className="text-slate-500 text-sm mb-8 leading-relaxed px-2">
            Allow location access to detect your current area and show mosquito-risk information near you.
          </p>

          <div className="w-full space-y-3">
            <button
              onClick={requestPermission}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3.5 px-4 rounded-xl shadow-md transition-all active:scale-95"
            >
              Allow Location
            </button>
            <button
              onClick={denyPermission}
              className="w-full bg-slate-50 hover:bg-slate-100 text-slate-600 font-semibold py-3.5 px-4 rounded-xl border border-slate-200 transition-all active:scale-95"
            >
              Not Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
