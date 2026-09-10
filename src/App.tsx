import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { SplashScreen } from './pages/SplashScreen';
import { Dashboard } from './pages/user/Dashboard';
import { Camera } from './pages/user/Camera';
import { Report } from './pages/user/Report';
import { MapView } from './pages/user/MapView';
import { EnvData } from './pages/user/EnvData';
import { Alerts } from './pages/user/Alerts';
import { Prevention } from './pages/user/Prevention';
import { AdminDashboard } from './pages/admin/AdminDashboard';

import { Profile } from './pages/user/Profile';

import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import { AdminReports } from './pages/admin/AdminReports';

import { AdminRiskAreas } from './pages/admin/AdminRiskAreas';
import { Settings } from './pages/user/Settings';

// Remaining Placeholders
const AdminAudit = () => <div className="p-8">Admin Audit</div>;

import { LocationProvider } from "./context/LocationContext";

export default function App() {
  return (
    <LocationProvider>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route element={<AppLayout />}>
          {/* User Routes */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/env-data" element={<EnvData />} />
          <Route path="/scan" element={<Camera />} />
          <Route path="/report" element={<Report />} />
          <Route path="/map" element={<MapView />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/prevention" element={<Prevention />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/reports" element={<AdminReports />} />
          <Route path="/admin/risk-areas" element={<AdminRiskAreas />} />
          <Route path="/admin/audit" element={<AdminAudit />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
    </LocationProvider>
  );
}
