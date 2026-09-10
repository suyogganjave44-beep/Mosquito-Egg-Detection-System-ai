const fs = require('fs');
let content = fs.readFileSync('src/pages/user/Report.tsx', 'utf8');
content = content.replace(/useRef@ts-ignore[\s\S]*?<Webcam>\(null\)/, 'useRef<any>(null)');
fs.writeFileSync('src/pages/user/Report.tsx', content);
