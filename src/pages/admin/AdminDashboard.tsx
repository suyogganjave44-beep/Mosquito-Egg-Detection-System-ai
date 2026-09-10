import React from 'react';
import { BarChart3, ShieldAlert, FileText, Map, Activity, CheckCircle, Clock, XCircle } from 'lucide-react';

export function AdminDashboard() {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-green-600" />
          Admin Dashboard
        </h1>
        <p className="text-slate-500 mt-1">Overview of system operations and reports.</p>
      </header>

      {/* Summary Cards */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start mb-2">
            <p className="text-sm font-medium text-slate-500">Total Reports</p>
            <FileText className="w-5 h-5 text-slate-400" />
          </div>
          <p className="text-3xl font-bold text-slate-900">142</p>
          <p className="text-xs text-green-500 font-medium mt-2">+12 this week</p>
        </div>
        
        <div className="bg-amber-50 p-5 rounded-2xl shadow-sm border border-amber-100">
          <div className="flex justify-between items-start mb-2">
            <p className="text-sm font-medium text-amber-700">Pending</p>
            <Clock className="w-5 h-5 text-amber-500" />
          </div>
          <p className="text-3xl font-bold text-amber-900">18</p>
          <p className="text-xs text-amber-600 font-medium mt-2">Requires verification</p>
        </div>

        <div className="bg-green-50 p-5 rounded-2xl shadow-sm border border-green-100">
          <div className="flex justify-between items-start mb-2">
            <p className="text-sm font-medium text-green-700">Verified</p>
            <CheckCircle className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-3xl font-bold text-green-900">84</p>
          <p className="text-xs text-green-600 font-medium mt-2">Confirmed by team</p>
        </div>

        <div className="bg-red-50 p-5 rounded-2xl shadow-sm border border-red-100">
          <div className="flex justify-between items-start mb-2">
            <p className="text-sm font-medium text-red-700">High Risk Areas</p>
            <ShieldAlert className="w-5 h-5 text-red-500" />
          </div>
          <p className="text-3xl font-bold text-red-900">3</p>
          <p className="text-xs text-red-600 font-medium mt-2">Critical attention needed</p>
        </div>
      </section>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Pending Reports */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-900">Recent Pending Reports</h2>
            <button className="text-sm font-medium text-green-600 hover:text-green-700">View All</button>
          </div>
          
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-4 p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="w-16 h-16 bg-slate-200 rounded-lg shrink-0 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1587840134446-96b6e4e04918?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover" alt="Report" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-slate-900 truncate">Stagnant Water near Park</h3>
                  <p className="text-sm text-slate-500 truncate">Kothrud, Pune • User Rahul S.</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-amber-100 text-amber-700 rounded-md">AI: HIGH POTENTIAL</span>
                    <span className="text-xs text-slate-400">2 hours ago</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2 shrink-0">
                  <button className="text-xs bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-md font-medium transition-colors">Verify</button>
                  <button className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-md font-medium transition-colors">Reject</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick System Status */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">System Status</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                  <CloudRain className="w-4 h-4 text-blue-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">Weather API</p>
                  <p className="text-xs text-green-600 font-medium">Operational (Demo)</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center">
                  <Activity className="w-4 h-4 text-purple-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">Gemini Vision AI</p>
                  <p className="text-xs text-green-600 font-medium">Operational (Demo)</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center">
                  <Map className="w-4 h-4 text-amber-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">Map Service</p>
                  <p className="text-xs text-amber-600 font-medium">Demo Mode</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// Ensure icon is defined
function CloudRain(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/></svg>
}
