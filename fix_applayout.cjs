const fs = require('fs');
let code = fs.readFileSync('src/components/layout/AppLayout.tsx', 'utf8');

if (!code.includes('useLocation')) {
    code = code.replace("import { NavLink, Outlet, Navigate, useNavigate } from 'react-router-dom';", "import { NavLink, Outlet, Navigate, useNavigate, useLocation } from 'react-router-dom';");
}

code = code.replace(
  'export function AppLayout() {\n  const { isAuthenticated, isLoading } = useAuth();',
  `export function AppLayout() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const location = useLocation();`
);

code = code.replace(
  `  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }`,
  `  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Role-based routing enforcement
  if (user?.role === 'ADMIN') {
    const isUserRoute = ['/dashboard', '/env-data', '/map', '/report', '/prevention'].includes(location.pathname);
    if (isUserRoute || location.pathname === '/') {
      return <Navigate to="/admin" replace />;
    }
  } else if (user?.role === 'USER') {
    if (location.pathname.startsWith('/admin')) {
      return <Navigate to="/dashboard" replace />;
    }
  }`
);

fs.writeFileSync('src/components/layout/AppLayout.tsx', code);
