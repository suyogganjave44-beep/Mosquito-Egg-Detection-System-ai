const fs = require('fs');
let layout = fs.readFileSync('src/components/layout/AppLayout.tsx', 'utf8');

layout = layout.replace(
  "import { useAuth } from '../../hooks/useAuth';",
  "import { useAuth } from '../../hooks/useAuth';\nimport { useSettings } from '../../hooks/useSettings';"
);

layout = layout.replace(
  'export function AppLayout() {\n  const { isAuthenticated, isLoading } = useAuth();',
  'export function AppLayout() {\n  const { isAuthenticated, isLoading } = useAuth();\n  useSettings(); // Initialize settings globally'
);

fs.writeFileSync('src/components/layout/AppLayout.tsx', layout);
