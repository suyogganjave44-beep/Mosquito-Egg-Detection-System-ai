const fs = require('fs');

let layout = fs.readFileSync('src/components/layout/AppLayout.tsx', 'utf8');

// Undo the wrong replacement for Desktop
layout = layout.replace(
  '{navItems.filter(item => item.name !== "Prevention").map((item) => (',
  '{navItems.map((item) => ('
);

// Do the correct replacement for Mobile
const mobileNavStr = '{navItems.map((item) => (\n          <NavLink\n            key={item.path}\n            to={item.path}';
const newMobileNavStr = '{navItems.filter(item => item.name !== "Prevention").map((item) => (\n          <NavLink\n            key={item.path}\n            to={item.path}';

layout = layout.replace(mobileNavStr, newMobileNavStr);

fs.writeFileSync('src/components/layout/AppLayout.tsx', layout);
