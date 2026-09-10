const fs = require('fs');

// 1. Update AppLayout navItems
let layout = fs.readFileSync('src/components/layout/AppLayout.tsx', 'utf8');
if (!layout.includes('ShieldPlus')) {
  layout = layout.replace(
    'import { Home, CloudRain, Camera, Map, Bell, User as UserIcon, ShieldAlert, BarChart3, Settings, Loader2, LogOut, Edit } from "lucide-react";',
    'import { Home, CloudRain, Camera, Map, Bell, User as UserIcon, ShieldAlert, BarChart3, Settings, Loader2, LogOut, Edit, LineChart, ShieldPlus } from "lucide-react";'
  );
}

layout = layout.replace(
  `{ name: 'Home', path: '/dashboard', icon: Home },
    { name: 'Map', path: '/map', icon: Map },
    { name: 'Report', path: '/report', icon: Edit },
    { name: 'Alerts', path: '/alerts', icon: Bell },
    { name: 'Profile', path: '/profile', icon: UserIcon },`,
  `{ name: 'Home', path: '/dashboard', icon: Home },
    { name: 'Data Store', path: '/env-data', icon: LineChart },
    { name: 'Prevention', path: '/prevention', icon: ShieldPlus },
    { name: 'Map', path: '/map', icon: Map },
    { name: 'Report', path: '/report', icon: Edit },
    { name: 'Profile', path: '/profile', icon: UserIcon },`
);

// Optional: for mobile nav, it might be too many items, let's overflow auto it:
layout = layout.replace(
  'className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around p-2 pb-safe z-50 shadow-[0_-4px_6px_-1px_rgb(0,0,0,0.05)]"',
  'className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex overflow-x-auto justify-start p-2 pb-safe z-50 shadow-[0_-4px_6px_-1px_rgb(0,0,0,0.05)] hide-scrollbar"'
);
fs.writeFileSync('src/components/layout/AppLayout.tsx', layout);

// 2. Update App.tsx Routes
let app = fs.readFileSync('src/App.tsx', 'utf8');
if (!app.includes('Prevention')) {
  app = app.replace("import { Alerts } from './pages/user/Alerts';", "import { Alerts } from './pages/user/Alerts';\nimport { Prevention } from './pages/user/Prevention';");
  app = app.replace('<Route path="/alerts" element={<Alerts />} />', '<Route path="/alerts" element={<Alerts />} />\n          <Route path="/prevention" element={<Prevention />} />');
}
fs.writeFileSync('src/App.tsx', app);

// 3. Add 'hide-scrollbar' utility to global css if not exists
let css = fs.readFileSync('src/index.css', 'utf8');
if (!css.includes('hide-scrollbar')) {
  css += `\n\n@layer utilities {\n  .hide-scrollbar::-webkit-scrollbar {\n    display: none;\n  }\n  .hide-scrollbar {\n    -ms-overflow-style: none;\n    scrollbar-width: none;\n  }\n}\n`;
  fs.writeFileSync('src/index.css', css);
}

