const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');
content = content.replace(
  "const AdminAudit = () => <div className=\"p-8\">Admin Audit</div>;",
  "import { AdminAudit } from './pages/admin/AdminAudit';"
);
fs.writeFileSync('src/App.tsx', content);
