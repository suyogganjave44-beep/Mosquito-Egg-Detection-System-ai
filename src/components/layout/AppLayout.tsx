import React from 'react';
import { NavLink, Outlet, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { Home, CloudRain, Camera, Map, Bell, User as UserIcon, ShieldAlert, BarChart3, Settings, Loader2, LogOut, Edit, LineChart, ShieldPlus } from "lucide-react";
import { Logo } from "../Logo";
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase/config';
import { cn } from '../../utils';
import { useAuth } from '../../hooks/useAuth';
import { useSettings } from '../../hooks/useSettings';

export function Navigation() {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const navItems = user?.role === 'ADMIN' ? [
    { name: 'Dashboard', path: '/admin', icon: BarChart3 },
    { name: 'Reports', path: '/admin/reports', icon: ShieldAlert },
    { name: 'Risk Areas', path: '/admin/risk-areas', icon: Map },
    { name: 'Audit', path: '/admin/audit', icon: Settings },
  ] : [
    { name: 'Home', path: '/dashboard', icon: Home },
    { name: 'Data Store', path: '/env-data', icon: LineChart },
    { name: 'Prevention', path: '/prevention', icon: ShieldPlus },
    { name: 'Map', path: '/map', icon: Map },
    { name: 'Report', path: '/report', icon: Edit },
    { name: 'Profile', path: '/profile', icon: UserIcon },
  ];

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-green-900 text-white h-screen fixed">
        <div className="p-6 flex items-center gap-3">
          <Logo className="w-8 h-8 drop-shadow-[0_2px_10px_rgba(74,222,128,0.2)]" />
          <div>
            <h1 className="font-bold text-lg leading-tight">MosquitoGuard AI</h1>
            <p className="text-xs text-green-300">Predict Early. Prevent Early.</p>
          </div>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-colors",
                  isActive 
                    ? "bg-green-800 text-white font-medium shadow-sm" 
                    : "text-green-100 hover:bg-green-800/50 hover:text-white"
                )
              }
            >
              <item.icon className="w-5 h-5" />
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>
        
        <div className="p-4 border-t border-green-800">
          <div className="flex items-center justify-between px-4 py-2">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-8 h-8 rounded-full bg-green-700 flex items-center justify-center shrink-0">
                <UserIcon className="w-4 h-4 text-white" />
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-medium truncate">{user?.name || 'User'}</p>
                <p className="text-xs text-green-300 truncate">{user?.role || 'USER'}</p>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="p-2 hover:bg-green-800 rounded-lg text-green-300 hover:text-white transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around items-center p-2 pb-[max(env(safe-area-inset-bottom),0.5rem)] z-50 shadow-[0_-4px_6px_-1px_rgb(0,0,0,0.05)]">
        {navItems.filter(item => item.name !== "Prevention").map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center justify-center p-1 sm:p-2 rounded-lg transition-colors flex-1",
                isActive 
                  ? "text-green-700 font-medium" 
                  : "text-slate-500 hover:bg-slate-50 hover:text-green-600"
              )
            }
          >
            <item.icon className={cn("w-6 h-6 mb-1", window.location.pathname === item.path ? "text-green-600" : "")} />
            <span className="text-[10px] whitespace-nowrap">{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}

import { LocationPermissionModal } from "../LocationPermissionModal";

export function AppLayout() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const location = useLocation();
  useSettings(); // Initialize settings globally

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-8 h-8 text-green-600 animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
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
  }

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navigation />
      <LocationPermissionModal />
      <main className="flex-1 md:ml-64 pb-20 md:pb-0 overflow-x-hidden">
        <div className="max-w-7xl mx-auto min-h-screen">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
