const fs = require('fs');
let profile = fs.readFileSync('src/pages/user/Profile.tsx', 'utf8');

profile = profile.replace(
  '<button className="w-full bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between hover:bg-slate-50 transition-colors">',
  '<button onClick={() => navigate(\'/settings\')} className="w-full bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between hover:bg-slate-50 transition-colors">'
);

fs.writeFileSync('src/pages/user/Profile.tsx', profile);
