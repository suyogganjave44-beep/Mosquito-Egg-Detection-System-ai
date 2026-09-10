import React from 'react';
import { Bell, AlertTriangle, CloudRain, ShieldAlert } from 'lucide-react';
import { DEMO_ALERTS } from '../../data/demo';
import { cn } from '../../utils';

export function Alerts() {
  const getIcon = (type: string) => {
    switch (type) {
      case 'HIGH_RISK': return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'RAINFALL': return <CloudRain className="w-5 h-5 text-blue-500" />;
      default: return <Bell className="w-5 h-5 text-amber-500" />;
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Bell className="w-6 h-6 text-green-600" />
          Alerts
        </h1>
        <p className="text-slate-500 mt-1">Recent notifications and warnings.</p>
      </header>

      <div className="space-y-4">
        {DEMO_ALERTS.map(alert => (
          <div 
            key={alert.id}
            className={cn(
              "p-4 rounded-xl border flex gap-4 transition-colors",
              alert.read ? "bg-white border-slate-100" : "bg-blue-50/50 border-blue-100 shadow-sm"
            )}
          >
            <div className="shrink-0 mt-1">
              {getIcon(alert.type)}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h3 className={cn("font-medium", alert.read ? "text-slate-700" : "text-slate-900")}>
                  {alert.title}
                </h3>
                <span className="text-xs text-slate-400 whitespace-nowrap ml-4">
                  {new Date(alert.date).toLocaleDateString()}
                </span>
              </div>
              <p className={cn("text-sm", alert.read ? "text-slate-500" : "text-slate-700")}>
                {alert.message}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
