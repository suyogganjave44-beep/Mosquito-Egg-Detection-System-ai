const fs = require('fs');
let app = fs.readFileSync('src/App.tsx', 'utf8');

// Add import
app = app.replace(
  "import { AdminRiskAreas } from './pages/admin/AdminRiskAreas';",
  "import { AdminRiskAreas } from './pages/admin/AdminRiskAreas';\nimport { Settings } from './pages/user/Settings';"
);

// Add Route
app = app.replace(
  '<Route path="/profile" element={<Profile />} />',
  '<Route path="/profile" element={<Profile />} />\n          <Route path="/settings" element={<Settings />} />'
);

fs.writeFileSync('src/App.tsx', app);
