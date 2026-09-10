const fs = require('fs');
let types = fs.readFileSync('src/types/index.ts', 'utf8');

if (!types.includes('photoUrl?: string;')) {
  types = types.replace(
    'precautions?: string;',
    'precautions?: string;\n  photoUrl?: string;'
  );
  fs.writeFileSync('src/types/index.ts', types);
}
