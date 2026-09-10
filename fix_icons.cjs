const fs = require('fs');

// Fix Login.tsx
let login = fs.readFileSync('src/pages/auth/Login.tsx', 'utf8');
login = login.replace("import { ShieldAlert", "import { Logo } from '../../components/Logo';\nimport { ShieldAlert");
login = login.replace('<ShieldAlert className="w-8 h-8 text-green-700" />', '<Logo className="w-10 h-10 drop-shadow-md" />');
fs.writeFileSync('src/pages/auth/Login.tsx', login);

// Fix Register.tsx
let register = fs.readFileSync('src/pages/auth/Register.tsx', 'utf8');
register = register.replace("import { ShieldAlert", "import { Logo } from '../../components/Logo';\nimport { ShieldAlert");
register = register.replace('<ShieldAlert className="w-8 h-8 text-green-600" />', '<Logo className="w-10 h-10 drop-shadow-md" />');
fs.writeFileSync('src/pages/auth/Register.tsx', register);

