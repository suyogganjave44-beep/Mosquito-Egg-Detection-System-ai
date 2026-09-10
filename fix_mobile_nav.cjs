const fs = require('fs');

// 1. Hide Prevention from mobile bottom bar
let layout = fs.readFileSync('src/components/layout/AppLayout.tsx', 'utf8');
layout = layout.replace(
  '{navItems.map((item) => (',
  '{navItems.filter(item => item.name !== "Prevention").map((item) => ('
);
fs.writeFileSync('src/components/layout/AppLayout.tsx', layout);

// 2. Add Prevention link to Profile page after App Settings
let profile = fs.readFileSync('src/pages/user/Profile.tsx', 'utf8');

if (!profile.includes('Prevention')) {
  profile = profile.replace(
    'import { User, Settings, Shield, LogOut } from \'lucide-react\';',
    'import { User, Settings, Shield, LogOut, ShieldPlus } from \'lucide-react\';'
  );
  
  const settingsBtn = `<button className="w-full bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between hover:bg-slate-50 transition-colors">
          <div className="flex items-center gap-3">
            <Settings className="w-5 h-5 text-slate-400" />
            <span className="font-medium text-slate-700">App Settings</span>
          </div>
        </button>`;

  const preventionBtn = `
        <button onClick={() => navigate('/prevention')} className="md:hidden w-full bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between hover:bg-slate-50 transition-colors">
          <div className="flex items-center gap-3">
            <ShieldPlus className="w-5 h-5 text-green-500" />
            <span className="font-medium text-slate-700">Prevention</span>
          </div>
        </button>`;

  profile = profile.replace(settingsBtn, settingsBtn + preventionBtn);
  fs.writeFileSync('src/pages/user/Profile.tsx', profile);
}

