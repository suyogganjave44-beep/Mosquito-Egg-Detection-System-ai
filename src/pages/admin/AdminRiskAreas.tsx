import React, { useState, useEffect } from 'react';
import { ShieldAlert, Plus, MapPin, Loader2, Save } from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { fetchRiskAreas } from '../../services/firebaseService';
import { RiskArea } from '../../types';
import { useAuth } from '../../hooks/useAuth';

export function AdminRiskAreas() {
  const [areas, setAreas] = useState<RiskArea[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    state: '',
    district: '',
    latitude: 18.5204,
    longitude: 73.8567,
    riskScore: 50,
    riskLevel: 'MEDIUM',
    mainFactor: ''
  });
  const { user } = useAuth();

  useEffect(() => {
    loadAreas();
  }, []);

  const loadAreas = async () => {
    setIsLoading(true);
    try {
      const data = await fetchRiskAreas();
      setAreas(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

    const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || user.role !== 'ADMIN') return;
    setIsAdding(true);
    try {
      const docRef = await addDoc(collection(db, 'riskAreas'), {
        ...formData,
        verifiedReports: 0,
        lastUpdated: new Date().toISOString()
      });
      await loadAreas();
      
      // Log audit
      logAdminAction({
        adminId: user.uid,
        adminName: user.name,
        adminEmail: user.email,
        actionType: 'Risk area added',
        module: 'Risk Areas',
        recordId: docRef.id,
        description: `Added new risk area: ${formData.name}`,
        newValue: JSON.stringify(formData),
        location: formData.name
      });
      
      setFormData({
        name: '', state: '', district: '', riskScore: 50, riskLevel: 'MEDIUM', mainFactor: '', latitude: 0, longitude: 0
      });
    } catch (err: any) {
      console.warn(err.code || err.message);
    } finally {
      setIsAdding(false);
    }
  };

  const seedDemoData = async () => {
    const demoData = [
      {
        name: "Kothrud", state: "Maharashtra", district: "Pune",
        riskScore: 85, riskLevel: "HIGH", mainFactor: "Recent Rainfall & High Case Data",
        verifiedReports: 12, latitude: 18.5362, longitude: 73.8055
      },
      {
        name: "Baner", state: "Maharashtra", district: "Pune",
        riskScore: 65, riskLevel: "HIGH", mainFactor: "Stagnant Water Reports",
        verifiedReports: 8, latitude: 18.5590, longitude: 73.7868
      },
      {
        name: "Wakad", state: "Maharashtra", district: "Pune",
        riskScore: 45, riskLevel: "MEDIUM", mainFactor: "Humidity",
        verifiedReports: 2, latitude: 18.5987, longitude: 73.7688
      },
      {
        name: "Shivajinagar", state: "Maharashtra", district: "Pune",
        riskScore: 25, riskLevel: "LOW", mainFactor: "Temperature",
        verifiedReports: 0, latitude: 18.5314, longitude: 73.8446
      }
    ];

    if (!user || user.role !== 'ADMIN') return;
    setIsAdding(true);
    try {
      for (const area of demoData) {
        await addDoc(collection(db, 'riskAreas'), {
          ...area,
          lastUpdated: new Date().toISOString()
        });
      }
      await loadAreas();
    } catch (err) {
      console.warn(err.code || err.message);
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <MapPin className="w-6 h-6 text-green-600" />
            Risk Areas Management
          </h1>
          <p className="text-slate-500 mt-1">Manage and track monitored regions.</p>
        </div>
        <button 
          onClick={seedDemoData}
          className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          Seed Demo Areas
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5 text-green-600" /> Add Risk Area
            </h2>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Name / Locality</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:ring-2 focus:ring-green-500 outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">District</label>
                  <input required type="text" value={formData.district} onChange={e => setFormData({...formData, district: e.target.value})} className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:ring-2 focus:ring-green-500 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">State</label>
                  <input required type="text" value={formData.state} onChange={e => setFormData({...formData, state: e.target.value})} className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:ring-2 focus:ring-green-500 outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Latitude</label>
                  <input required type="number" step="any" value={formData.latitude} onChange={e => setFormData({...formData, latitude: parseFloat(e.target.value)})} className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:ring-2 focus:ring-green-500 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Longitude</label>
                  <input required type="number" step="any" value={formData.longitude} onChange={e => setFormData({...formData, longitude: parseFloat(e.target.value)})} className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:ring-2 focus:ring-green-500 outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Risk Score</label>
                  <input required type="number" value={formData.riskScore} onChange={e => setFormData({...formData, riskScore: parseInt(e.target.value)})} className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:ring-2 focus:ring-green-500 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Risk Level</label>
                  <select value={formData.riskLevel} onChange={e => setFormData({...formData, riskLevel: e.target.value})} className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:ring-2 focus:ring-green-500 outline-none">
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Main Factor</label>
                <input required type="text" value={formData.mainFactor} onChange={e => setFormData({...formData, mainFactor: e.target.value})} className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:ring-2 focus:ring-green-500 outline-none" />
              </div>
              <button disabled={isAdding} type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 rounded-lg transition-colors flex justify-center items-center gap-2">
                {isAdding ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Save className="w-4 h-4" /> Save Area</>}
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2">
          {isLoading ? (
            <div className="flex items-center justify-center py-20 bg-white rounded-2xl border border-slate-100">
              <Loader2 className="w-8 h-8 text-green-600 animate-spin" />
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-xs uppercase tracking-wider text-slate-500">
                    <th className="p-4 font-medium">Area</th>
                    <th className="p-4 font-medium">Risk</th>
                    <th className="p-4 font-medium">Factor</th>
                    <th className="p-4 font-medium text-right">Reports</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {areas.length === 0 ? (
                    <tr><td colSpan={4} className="p-8 text-center text-slate-500">No risk areas defined yet.</td></tr>
                  ) : (
                    areas.map(area => (
                      <tr key={area.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="p-4">
                          <p className="font-bold text-slate-900">{area.name}</p>
                          <p className="text-xs text-slate-500">{area.district}, {area.state}</p>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${
                            area.riskLevel === 'HIGH' ? 'bg-red-100 text-red-700' :
                            area.riskLevel === 'MEDIUM' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                          }`}>
                            {area.riskLevel} ({area.riskScore})
                          </span>
                        </td>
                        <td className="p-4 text-sm text-slate-600">{area.mainFactor}</td>
                        <td className="p-4 text-right font-medium text-slate-900">{area.verifiedReports}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
