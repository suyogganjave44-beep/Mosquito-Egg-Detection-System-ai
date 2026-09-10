import React, { useState, useEffect } from 'react';
import { Search, Map as MapIcon, Loader2, AlertCircle, ShieldAlert, Thermometer, Droplets, CloudRain, Crosshair } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMap, Circle } from "react-leaflet";
import L from 'leaflet';
import { fetchRiskAreas, fetchReports } from '../../services/firebaseService';
import { RiskArea } from '../../types';
import { DEMO_RISK_AREAS } from '../../data/demo';
import { cn } from '../../utils';
import { useLocation } from '../../context/LocationContext';

function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 1.5 });
  }, [center, zoom, map]);
  return null;
}

const createCustomIcon = (riskLevel: string, isSelected: boolean) => {
  const bgColor = riskLevel === 'HIGH' ? '#ef4444' : riskLevel === 'MEDIUM' ? '#f59e0b' : '#22c55e';
  const borderColor = riskLevel === 'HIGH' ? '#b91c1c' : riskLevel === 'MEDIUM' ? '#d97706' : '#15803d';
  const scale = isSelected ? 'scale(1.3)' : 'scale(1)';
  const zIndex = isSelected ? 1000 : 1;
  
  const html = `
    <div style="
      background-color: ${bgColor};
      border: 3px solid ${borderColor};
      width: 24px;
      height: 24px;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg) ${scale};
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      position: relative;
      transform-origin: center;
      transition: transform 0.2s;
    ">
      <div style="
        content: '';
        width: 8px;
        height: 8px;
        background-color: white;
        border-radius: 50%;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
      "></div>
    </div>
  `;

  return L.divIcon({
    html,
    className: 'custom-leaflet-marker',
    iconSize: [24, 24],
    iconAnchor: [12, 24],
  });
};

const createUserIcon = () => {
  const html = `
    <div style="
      background-color: #3b82f6;
      border: 3px solid #ffffff;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      box-shadow: 0 0 10px rgba(59, 130, 246, 0.8);
      animation: pulse 2s infinite;
    "></div>
  `;
  return L.divIcon({
    html,
    className: 'user-leaflet-marker',
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  });
};


const getRiskAreaColor = (level: string) => {
  if (level === 'HIGH') return { color: '#ef4444', fillColor: '#ef4444' };
  if (level === 'MEDIUM') return { color: '#f59e0b', fillColor: '#f59e0b' };
  return { color: '#22c55e', fillColor: '#22c55e' };
};

export function MapView() {
  const [areas, setAreas] = useState<RiskArea[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedArea, setSelectedArea] = useState<RiskArea | null>(null);
  const { location } = useLocation();

  useEffect(() => {
    const loadAreas = async () => {
      setIsLoading(true);
      try {
        const [areasData, reportsData] = await Promise.all([
          fetchRiskAreas(),
          fetchReports()
        ]);
        
        let merged = [...(areasData.length > 0 ? areasData : DEMO_RISK_AREAS)];
        
        // Map reports to risk areas to show them on the map
        const reportAreas = reportsData.map(r => ({
          id: r.id,
          name: r.locationName || 'User Report',
          state: 'User Submitted',
          district: r.problemType,
          riskScore: r.riskScore,
          riskLevel: r.riskScore >= 70 ? 'HIGH' : r.riskScore >= 40 ? 'MEDIUM' : 'LOW',
          mainFactor: r.description || r.problemType,
          verifiedReports: 1,
          lastUpdated: r.date,
          latitude: r.latitude,
          longitude: r.longitude,
          photoUrl: r.photoUrl
        }));

        setAreas([...reportAreas, ...merged]);
      } catch (error) {
        console.error(error);
        setAreas(DEMO_RISK_AREAS);
      } finally {
        setIsLoading(false);
      }
    };
    loadAreas();
  }, []);

  const filteredAreas = areas.filter(area => 
    area.name.toLowerCase().includes(search.toLowerCase()) || 
    area.district.toLowerCase().includes(search.toLowerCase())
  );

  const indiaCenter: [number, number] = [20.5937, 78.9629];
  
  const currentCenter: [number, number] = selectedArea 
    ? [selectedArea.latitude, selectedArea.longitude]
    : indiaCenter;
    
  const currentZoom = selectedArea ? 13 : 5;

  return (
    <div className="flex flex-col h-[calc(100vh-theme(spacing.16))] md:h-screen">
      <header className="p-4 md:p-6 bg-white border-b border-slate-200 shrink-0">
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <MapIcon className="w-6 h-6 text-green-600" />
          Risky Locations Map
        </h1>
        <p className="text-slate-500 text-sm mt-1">Interactive map of mosquito breeding risks across India.</p>
      </header>

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
        
        {/* Map Container */}
        <div className="flex-1 bg-slate-100 relative min-h-[300px] z-0">
          <MapContainer 
            center={indiaCenter} 
            zoom={5} 
            style={{ width: '100%', height: '100%' }}
            zoomControl={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MapController center={currentCenter} zoom={currentZoom} />
            
            {filteredAreas.map((area) => (
              <React.Fragment key={area.id}>
                <Circle 
                  center={[area.latitude, area.longitude]}
                  radius={30000}
                  pathOptions={{
                    ...getRiskAreaColor(area.riskLevel),
                    fillOpacity: 0.25,
                    weight: 2
                  }}
                  eventHandlers={{
                    click: () => setSelectedArea(area),
                  }}
                />
                <Marker
                  position={[area.latitude, area.longitude]}
                  icon={createCustomIcon(area.riskLevel, selectedArea?.id === area.id)}
                  eventHandlers={{
                    click: () => setSelectedArea(area),
                  }}
                />
              </React.Fragment>
            ))}

            {location.latitude && location.longitude && (
              <Marker 
                position={[location.latitude, location.longitude]} 
                icon={createUserIcon()} 
              />
            )}
          </MapContainer>

          {/* Map Legend */}
          <div className="absolute bottom-6 left-4 z-[400] bg-white p-3 rounded-xl shadow-lg border border-slate-100 hidden sm:block">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Risk Levels</h4>
            <div className="space-y-2 text-sm font-medium">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500 border border-red-700" /> High
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-amber-500 border border-amber-700" /> Medium
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-green-500 border border-green-700" /> Low
              </div>
              {location.latitude && (
                <div className="flex items-center gap-2 pt-2 border-t border-slate-100 mt-2">
                  <span className="w-3 h-3 rounded-full bg-blue-500 border border-white shadow-[0_0_4px_rgba(59,130,246,0.8)]" /> Your Location
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar / Bottom Sheet */}
        <div className="w-full md:w-80 lg:w-96 bg-white border-t md:border-t-0 md:border-l border-slate-200 shrink-0 flex flex-col h-1/2 md:h-full z-20 shadow-[0_-10px_15px_-3px_rgb(0,0,0,0.1)] md:shadow-none">
          <div className="p-4 border-b border-slate-100 shrink-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:bg-white transition-colors"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {isLoading ? (
              <div className="flex justify-center items-center py-12">
                <Loader2 className="w-8 h-8 text-green-600 animate-spin" />
              </div>
            ) : selectedArea ? (
              <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                <div className={cn(
                  "p-4 rounded-xl text-white",
                  selectedArea.riskLevel === 'HIGH' ? "bg-red-500" :
                  selectedArea.riskLevel === 'MEDIUM' ? "bg-amber-500" : "bg-green-500"
                )}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h2 className="text-xl font-bold">{selectedArea.name}</h2>
                      <p className="text-sm opacity-90">{selectedArea.district}, {selectedArea.state}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-black">{selectedArea.riskScore}</p>
                      <p className="text-[10px] opacity-90 font-bold uppercase tracking-wider">{selectedArea.riskLevel} RISK</p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                  <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">Analysis</h3>
                  
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-500 flex items-center gap-1"><AlertCircle className="w-4 h-4" /> Main Factor</span>
                    <span className="font-medium text-slate-900">{selectedArea.mainFactor}</span>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-500 flex items-center gap-1"><ShieldAlert className="w-4 h-4" /> Reports</span>
                    <span className="font-medium text-slate-900">{selectedArea.verifiedReports} verified</span>
                  </div>
                  
                  {selectedArea.dengueCases !== undefined && (
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-500 flex items-center gap-1"><Crosshair className="w-4 h-4" /> Dengue Cases</span>
                      <span className="font-medium text-red-600">{selectedArea.dengueCases} reported</span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white border border-slate-100 p-2 rounded-lg text-center">
                    <Thermometer className="w-4 h-4 mx-auto text-slate-400 mb-1" />
                    <p className="text-xs text-slate-500">Temp</p>
                    <p className="font-semibold text-slate-900 text-sm">{selectedArea.temperature || 28}°C</p>
                  </div>
                  <div className="bg-white border border-slate-100 p-2 rounded-lg text-center">
                    <Droplets className="w-4 h-4 mx-auto text-blue-400 mb-1" />
                    <p className="text-xs text-slate-500">Humidity</p>
                    <p className="font-semibold text-slate-900 text-sm">{selectedArea.humidity || 81}%</p>
                  </div>
                  <div className="bg-white border border-slate-100 p-2 rounded-lg text-center">
                    <CloudRain className="w-4 h-4 mx-auto text-indigo-400 mb-1" />
                    <p className="text-xs text-slate-500">Rain</p>
                    <p className="font-semibold text-slate-900 text-sm">{selectedArea.rainfall || 36}mm</p>
                  </div>
                </div>

                {/* @ts-ignore */}
                {selectedArea.photoUrl && (
                  <div className="rounded-xl overflow-hidden shadow-sm border border-slate-200 mt-2">
                    {/* @ts-ignore */}
                    <img src={selectedArea.photoUrl} alt="Report" className="w-full h-40 object-cover" />
                  </div>
                )}
                {selectedArea.precautions && (
                  <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mt-2">
                    <h3 className="text-xs font-bold text-blue-800 uppercase tracking-wider mb-2">Recommended Precautions</h3>
                    <p className="text-sm text-blue-900">{selectedArea.precautions}</p>
                  </div>
                )}

                <p className="text-xs text-slate-400 text-center">
                  Reported Date: {new Date(selectedArea.lastUpdated).toLocaleDateString()}
                </p>
              </div>
            ) : (
              <div className="text-center py-12">
                <MapIcon className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                <p className="text-sm text-slate-500">Select a location on the map to view detailed risk analysis.</p>
              </div>
            )}
            
            <div className="pt-4 border-t border-slate-100">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Major Cities</h3>
              <div className="space-y-2">
                {filteredAreas.filter(a => a.id !== selectedArea?.id).map(area => (
                  <button 
                    key={area.id}
                    onClick={() => setSelectedArea(area)}
                    className="w-full text-left p-3 rounded-lg border border-slate-100 hover:border-slate-300 hover:bg-slate-50 transition-colors flex justify-between items-center group"
                  >
                    <div>
                      <p className="font-medium text-slate-900 text-sm group-hover:text-green-700 transition-colors">{area.name}</p>
                      <p className="text-xs text-slate-500">{area.state}</p>
                    </div>
                    <span className={cn(
                      "w-3 h-3 rounded-full",
                      area.riskLevel === 'HIGH' ? "bg-red-500" :
                      area.riskLevel === 'MEDIUM' ? "bg-amber-500" : "bg-green-500"
                    )} />
                  </button>
                ))}
                {filteredAreas.length === 0 && !isLoading && (
                  <div className="text-center text-slate-500 text-sm py-4">No locations found.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
