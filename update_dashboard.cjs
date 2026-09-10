const fs = require('fs');

let content = fs.readFileSync('src/pages/user/Dashboard.tsx', 'utf8');

// 1. Add imports
if (!content.includes('AreaChart')) {
  content = content.replace(
    "import { EnvironmentalData } from '../../types';",
    "import { EnvironmentalData } from '../../types';\nimport { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';\nimport { Shield, ShieldAlert, Droplets, Trash2, CheckCircle } from 'lucide-react';"
  );
}

if (!content.includes('DEMO_FORECAST')) {
  content = content.replace(
    "import { DEMO_ENV_DATA } from '../../data/demo';",
    "import { DEMO_ENV_DATA, DEMO_FORECAST } from '../../data/demo';"
  );
}

const formatDateCode = `
  const formatChartDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };
`;

if (!content.includes('formatChartDate')) {
  content = content.replace("return (", formatDateCode + "\n  return (");
}

const trendGraphAndTips = `
      {/* 7-Day Risk Forecast */}
      <div className="mb-8 bg-white p-5 rounded-3xl shadow-sm border border-slate-100">
        <h2 className="text-sm font-bold text-slate-800 mb-4">7-Day Risk Trend</h2>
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
      <div className="mb-8">
        <h2 className="text-sm font-bold text-slate-800 mb-3 ml-1">Prevention Tips</h2>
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
`;

// Insert before the "Scan Area Button"
if (!content.includes('7-Day Risk Trend')) {
  content = content.replace("{/* Scan Area Button */}", trendGraphAndTips + "\n      {/* Scan Area Button */}");
}

fs.writeFileSync('src/pages/user/Dashboard.tsx', content);

