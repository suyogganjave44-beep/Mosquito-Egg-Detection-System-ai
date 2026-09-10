const fs = require('fs');

let layout = fs.readFileSync('src/components/layout/AppLayout.tsx', 'utf8');

const oldNav = 'className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex overflow-x-auto justify-start p-2 pb-safe z-50 shadow-[0_-4px_6px_-1px_rgb(0,0,0,0.05)] hide-scrollbar"';
const newNav = 'className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around items-center p-2 pb-[max(env(safe-area-inset-bottom),0.5rem)] z-50 shadow-[0_-4px_6px_-1px_rgb(0,0,0,0.05)]"';

layout = layout.replace(oldNav, newNav);

const oldLinkClass = '"flex flex-col items-center p-2 rounded-lg transition-colors min-w-[64px]"';
const newLinkClass = '"flex flex-col items-center justify-center p-1 sm:p-2 rounded-lg transition-colors flex-1"';

layout = layout.replace(oldLinkClass, newLinkClass);

fs.writeFileSync('src/components/layout/AppLayout.tsx', layout);
