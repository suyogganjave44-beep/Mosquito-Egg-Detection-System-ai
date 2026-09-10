import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Thermometer, Droplets, CloudRain, Activity, Camera } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { calculateRisk } from '../../utils';
import { DEMO_ENV_DATA, DEMO_FORECAST } from '../../data/demo';
import { EnvironmentalData } from '../../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Shield, ShieldAlert, Trash2, CheckCircle } from "lucide-react";
import { cn } from '../../utils';


  const formatChartDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

export function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [envData, setEnvData] = useState<EnvironmentalData | null>(null);
  const [currentRisk, setCurrentRisk] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching data
    setTimeout(() => {
      const data = DEMO_ENV_DATA;
      setEnvData(data);
      const risk = calculateRisk(data.temperature, data.humidity, data.rainfall, data.caseData);
      setCurrentRisk(risk);
      setIsLoading(false);
    }, 500);
  }, []);

  if (isLoading || !envData || !currentRisk) {
    
  return (
      <div className="flex justify-center items-center h-full min-h-[60vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
      </div>
    );
  }

  // Calculate SVG stroke array for the circular progress
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (currentRisk.score / 100) * circumference;

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'HIGH': return 'text-red-500';
      case 'MEDIUM': return 'text-amber-500';
      case 'LOW': return 'text-green-500';
      default: return 'text-slate-500';
    }
  };

  const getRiskStrokeColor = (level: string) => {
    switch (level) {
      case 'HIGH': return '#ef4444'; // text-red-500
      case 'MEDIUM': return '#f59e0b'; // text-amber-500
      case 'LOW': return '#22c55e'; // text-green-500
      default: return '#cbd5e1';
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-md mx-auto min-h-screen bg-slate-50 pb-24">
      {/* Top Header */}
      <header className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2 text-slate-800">
          <MapPin className="w-5 h-5 text-green-600" />
          <h1 className="font-semibold text-lg">{user?.location || envData.location || "Pune, Maharashtra"}</h1>
        </div>
        <span className="text-[10px] bg-green-600 text-white px-2 py-1 rounded-full font-bold uppercase tracking-wider">
          Demo Mode
        </span>
      </header>

      {/* Mini Stats Row */}
      <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-1 text-slate-800 font-bold">
            <Thermometer className="w-4 h-4 text-amber-500" />
            <span>{envData.temperature}°C</span>
          </div>
          <span className="text-[10px] text-slate-500 uppercase font-medium">Temperature</span>
        </div>
        
        <div className="flex flex-col items-center border-l border-r border-slate-100 px-4">
          <div className="flex items-center gap-1 text-slate-800 font-bold">
            <Droplets className="w-4 h-4 text-blue-500" />
            <span>{envData.humidity}%</span>
          </div>
          <span className="text-[10px] text-slate-500 uppercase font-medium">Humidity</span>
        </div>

        <div className="flex flex-col items-center">
          <div className="flex items-center gap-1 text-slate-800 font-bold">
            <CloudRain className="w-4 h-4 text-indigo-500" />
            <span>{envData.rainfall} mm</span>
          </div>
          <span className="text-[10px] text-slate-500 uppercase font-medium">Rainfall</span>
        </div>
      </div>

      {/* Main Risk Score Circular Gauge */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 mb-8 flex flex-col items-center">
        <div className="flex w-full items-center justify-center gap-6">
          <div className="relative w-36 h-36 flex items-center justify-center">
            {/* Background Circle */}
            <svg className="w-full h-full transform -rotate-90 absolute" viewBox="0 0 140 140">
              <circle
                cx="70"
                cy="70"
                r={radius}
                stroke="#f1f5f9"
                strokeWidth="12"
                fill="none"
              />
              {/* Progress Circle */}
              <circle
                cx="70"
                cy="70"
                r={radius}
                stroke={getRiskStrokeColor(currentRisk.level)}
                strokeWidth="12"
                fill="none"
                strokeLinecap="round"
                style={{
                  strokeDasharray: circumference,
                  strokeDashoffset: strokeDashoffset,
                  transition: 'stroke-dashoffset 1s ease-in-out',
                }}
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="text-xs text-slate-500 font-medium">Risk Score</span>
              <div className="flex items-baseline text-slate-800">
                <span className="text-3xl font-black">{currentRisk.score}</span>
                <span className="text-sm font-bold text-slate-400">/100</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col max-w-[120px]">
            <span className="text-xs text-slate-500 font-medium uppercase">Risk Level</span>
            <span className={cn("text-xl font-black mb-1", getRiskColor(currentRisk.level))}>
              {currentRisk.level}
            </span>
            <p className="text-[10px] text-slate-500 leading-tight">
              {currentRisk.level === 'HIGH' ? "High risk of mosquito breeding in your area." :
               currentRisk.level === 'MEDIUM' ? "Moderate risk of mosquito breeding in your area." :
               "Low risk of mosquito breeding currently."}
            </p>
          </div>
        </div>
      </div>

      {/* Environmental Data Grid */}
      <div className="mb-8">
        <h2 className="text-sm font-bold text-slate-800 mb-3 ml-1">Environmental Data</h2>
        <div className="grid grid-cols-4 gap-2">
          <div className="bg-white flex flex-col items-center justify-center p-3 rounded-2xl border border-slate-100 shadow-sm">
            <Thermometer className="w-6 h-6 text-amber-500 mb-1" />
            <span className="text-sm font-bold text-slate-800">{envData.temperature}°C</span>
            <span className="text-[9px] text-slate-500 uppercase text-center">Temp</span>
          </div>
          <div className="bg-white flex flex-col items-center justify-center p-3 rounded-2xl border border-slate-100 shadow-sm">
            <Droplets className="w-6 h-6 text-blue-500 mb-1" />
            <span className="text-sm font-bold text-slate-800">{envData.humidity}%</span>
            <span className="text-[9px] text-slate-500 uppercase text-center">Humidity</span>
          </div>
          <div className="bg-white flex flex-col items-center justify-center p-3 rounded-2xl border border-slate-100 shadow-sm">
            <CloudRain className="w-6 h-6 text-indigo-500 mb-1" />
            <span className="text-sm font-bold text-slate-800">{envData.rainfall}</span>
            <span className="text-[9px] text-slate-500 uppercase text-center">Rainfall</span>
          </div>
          <div className="bg-white flex flex-col items-center justify-center p-3 rounded-2xl border border-slate-100 shadow-sm relative">
            <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <Activity className="w-6 h-6 text-rose-500 mb-1" />
            <span className="text-sm font-bold text-slate-800">{envData.caseData}</span>
            <span className="text-[9px] text-slate-500 uppercase text-center">Dengue Cases</span>
          </div>
        </div>
      </div>

      
      {/* 7-Day Risk Forecast */}
      <div className="mb-8 bg-white p-5 rounded-3xl shadow-sm border border-slate-100 relative">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-sm font-bold text-slate-800">7-Day Risk Trend</h2>
          <button onClick={() => navigate('/env-data')} className="text-xs text-green-600 font-bold bg-green-50 px-3 py-1 rounded-full hover:bg-green-100">View Data Store</button>
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={DEMO_FORECAST} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="date" tickFormatter={formatChartDate} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                labelFormatter={formatChartDate}
              />
              <Area type="monotone" dataKey="riskScore" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorRisk)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Prevention Tips */}
      <div className="mb-8 relative">
        <div className="flex justify-between items-center mb-3 ml-1">
          <h2 className="text-sm font-bold text-slate-800">Prevention Tips</h2>
          <button onClick={() => navigate('/prevention')} className="text-xs text-blue-600 font-bold px-2 py-1 hover:bg-blue-50 rounded-lg">See All</button>
        </div>
        <div className="space-y-3">
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
            <div className="bg-blue-100 p-2 rounded-xl text-blue-600 shrink-0">
              <Droplets className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-800">Remove stagnant water</h3>
              <p className="text-xs text-slate-500 mt-0.5">Empty containers, coolers, and old tires regularly.</p>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
            <div className="bg-green-100 p-2 rounded-xl text-green-600 shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-800">Cover water containers</h3>
              <p className="text-xs text-slate-500 mt-0.5">Keep lids tightly closed on all water storage tanks.</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
            <div className="bg-amber-100 p-2 rounded-xl text-amber-600 shrink-0">
              <Trash2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-800">Clean drains regularly</h3>
              <p className="text-xs text-slate-500 mt-0.5">Remove debris and waste to ensure smooth water flow.</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
            <div className="bg-purple-100 p-2 rounded-xl text-purple-600 shrink-0">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-800">Empty unused containers</h3>
              <p className="text-xs text-slate-500 mt-0.5">Dispose of or turn over anything that collects water.</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
            <div className="bg-rose-100 p-2 rounded-xl text-rose-600 shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-800">Report breeding sites</h3>
              <p className="text-xs text-slate-500 mt-0.5">Use the scan feature below to report risky areas.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scan Area Button */}
      <button 
        onClick={() => navigate('/scan')}
        className="w-full bg-green-700 hover:bg-green-800 text-white rounded-2xl p-4 flex items-center justify-center gap-3 shadow-lg shadow-green-700/20 transition-all active:scale-95"
      >
        <Camera className="w-6 h-6" />
        <span className="font-bold text-lg">Scan Area</span>
      </button>

    </div>
  );
}
