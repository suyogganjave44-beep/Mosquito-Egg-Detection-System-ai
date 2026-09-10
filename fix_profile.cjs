const fs = require('fs');

let profile = fs.readFileSync('src/pages/user/Profile.tsx', 'utf8');

profile = profile.replace('className="md:hidden w-full bg-white', 'className="w-full bg-white');

fs.writeFileSync('src/pages/user/Profile.tsx', profile);
