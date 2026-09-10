import React, { useState, useEffect } from 'react';
import { useSettings, AppSettings } from '../../hooks/useSettings';
import { 
  Globe, MapPin, Bell, AlertTriangle, RefreshCw, 
  Moon, Volume2, Shield, Accessibility, Info, 
  Lock, Save, CheckCircle2, RotateCcw, XCircle, Eye, EyeOff
} from 'lucide-react';
import { auth } from '../../firebase/config';
import { 
  EmailAuthProvider, 
  reauthenticateWithCredential, 
  updatePassword,
  sendPasswordResetEmail
} from 'firebase/auth';

export function Settings() {
  const { settings, updateSettings, resetSettings } = useSettings();
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [pwdError, setPwdError] = useState('');
  const [pwdSuccess, setPwdSuccess] = useState('');
  const [isChangingPwd, setIsChangingPwd] = useState(false);

  const displayToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateSettings({ language: e.target.value as AppSettings['language'] });
    displayToast('Language updated');
  };

  const handleLocationModeChange = (mode: AppSettings['locationMode']) => {
    if (mode === 'current') {
      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            updateSettings({ locationMode: mode });
            displayToast('Location permission granted');
          },
          (err) => {
            displayToast('Location access denied. Using manual mode.');
            updateSettings({ locationMode: 'manual' });
          }
        );
      } else {
        displayToast('Geolocation not supported by browser.');
      }
    } else {
      updateSettings({ locationMode: mode });
    }
  };

  const playTestSound = () => {
    if (!settings.alertSound) return;
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.value = 800;
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 0.5);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.5);
  };

  const handlePwdChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwdError('');
    setPwdSuccess('');

    if (!currentPassword) return setPwdError('Current password is required');
    if (newPassword.length < 8) return setPwdError('Password must be at least 8 characters');
    if (newPassword !== confirmPassword) return setPwdError('New passwords do not match');

    const user = auth.currentUser;
    if (!user || !user.email) return setPwdError('User not logged in properly');

    setIsChangingPwd(true);
    try {
      const credential = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, newPassword);
      setPwdSuccess('Password changed successfully');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      console.warn(err);
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password') {
        setPwdError('Current password is incorrect');
      } else if (err.code === 'auth/requires-recent-login') {
        setPwdError('Please log in again to change your password');
      } else {
        setPwdError(err.message || 'Failed to change password');
      }
    } finally {
      setIsChangingPwd(false);
    }
  };

  const handleForgotPassword = async () => {
    const user = auth.currentUser;
    if (user?.email) {
      try {
        await sendPasswordResetEmail(auth, user.email);
        setPwdSuccess('Password reset email sent to ' + user.email);
        setPwdError('');
      } catch (e: any) {
        setPwdError(e.message || 'Failed to send reset email');
      }
    }
  };

  const getPwdStrength = () => {
    if (!newPassword) return 0;
    let score = 0;
    if (newPassword.length >= 8) score++;
    if (/[A-Z]/.test(newPassword)) score++;
    if (/[0-9]/.test(newPassword)) score++;
    if (/[^A-Za-z0-9]/.test(newPassword)) score++;
    return score;
  };
  const pwdStrength = getPwdStrength();

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-8 pb-24">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-4 py-2 rounded-full shadow-xl flex items-center gap-2 z-50 animate-in fade-in slide-in-from-top-4">
          <CheckCircle2 className="w-4 h-4 text-green-400" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      <header>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">App Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your preferences, notifications, and security</p>
      </header>

      <div className="space-y-6">
        {/* Language */}
        <section className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 mb-4">
            <Globe className="w-5 h-5 text-blue-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Language</h2>
          </div>
          <select 
            value={settings.language} 
            onChange={handleLanguageChange}
            className="w-full md:w-64 border border-slate-200 dark:border-slate-700 rounded-xl p-3 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="English">English</option>
            <option value="Hindi">Hindi (हिंदी)</option>
            <option value="Marathi">Marathi (मराठी)</option>
          </select>
        </section>

        {/* Location */}
        <section className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="w-5 h-5 text-red-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Location</h2>
          </div>
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="radio" 
                  name="locationMode" 
                  checked={settings.locationMode === 'current'}
                  onChange={() => handleLocationModeChange('current')}
                  className="w-4 h-4 text-green-600 focus:ring-green-500"
                />
                <span className="text-slate-700 dark:text-slate-300">Use my current location</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="radio" 
                  name="locationMode" 
                  checked={settings.locationMode === 'manual'}
                  onChange={() => handleLocationModeChange('manual')}
                  className="w-4 h-4 text-green-600 focus:ring-green-500"
                />
                <span className="text-slate-700 dark:text-slate-300">Select location manually</span>
              </label>
            </div>
            {settings.locationMode === 'manual' && (
              <input 
                type="text" 
                placeholder="Enter city or area..." 
                value={settings.manualLocation}
                onChange={(e) => updateSettings({ manualLocation: e.target.value })}
                onBlur={() => displayToast('Manual location saved')}
                className="w-full md:w-96 border border-slate-200 dark:border-slate-700 rounded-xl p-3 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-green-500"
              />
            )}
            <p className="text-xs text-slate-500 dark:text-slate-400">
              * Location is only used to fetch accurate environmental and weather data for mosquito risk calculation. We do not track your location continuously.
            </p>
          </div>
        </section>

        {/* Notifications */}
        <section className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-amber-500" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Notifications</h2>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${settings.notifications.enabled ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
              {settings.notifications.enabled ? 'Enabled' : 'Disabled'}
            </span>
          </div>
          
          <div className="space-y-4">
            <label className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <span className="font-medium text-slate-900 dark:text-white">Master Toggle</span>
              <input 
                type="checkbox" 
                checked={settings.notifications.enabled}
                onChange={(e) => {
                  updateSettings({ notifications: { ...settings.notifications, enabled: e.target.checked } });
                  displayToast(e.target.checked ? 'Notifications enabled' : 'Notifications disabled');
                }}
                className="w-5 h-5 text-green-600 rounded focus:ring-green-500"
              />
            </label>
            
            <div className={`space-y-3 pl-2 transition-opacity ${!settings.notifications.enabled ? 'opacity-50 pointer-events-none' : ''}`}>
              {[
                { key: 'highRisk', label: 'High-risk mosquito alerts' },
                { key: 'criticalRisk', label: 'Critical-risk alerts' },
                { key: 'eggDetection', label: 'Egg detection alerts' },
                { key: 'dailySummary', label: 'Daily risk summary' },
                { key: 'envAlert', label: 'Environmental condition alerts' }
              ].map(notif => (
                <label key={notif.key} className="flex items-center justify-between">
                  <span className="text-sm text-slate-700 dark:text-slate-300">{notif.label}</span>
                  <input 
                    type="checkbox" 
                    checked={settings.notifications[notif.key as keyof typeof settings.notifications] as boolean}
                    onChange={(e) => updateSettings({ 
                      notifications: { ...settings.notifications, [notif.key]: e.target.checked } 
                    })}
                    className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
                  />
                </label>
              ))}
            </div>
          </div>
        </section>

        {/* Risk Alert Level */}
        <section className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-5 h-5 text-orange-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Risk Alert Level</h2>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
            Choose the minimum risk level required to trigger a push notification. Lowering this will result in more frequent alerts.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'] as const).map(level => (
              <button
                key={level}
                onClick={() => {
                  updateSettings({ riskAlertLevel: level });
                  displayToast(`Alert level set to ${level}`);
                }}
                className={`py-2 rounded-xl text-sm font-bold border transition-colors ${
                  settings.riskAlertLevel === level 
                    ? 'bg-green-100 border-green-500 text-green-800 dark:bg-green-900/30 dark:border-green-500 dark:text-green-400' 
                    : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </section>

        {/* Env Data Auto-Refresh */}
        <section className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 mb-4">
            <RefreshCw className="w-5 h-5 text-teal-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Environmental Data Auto-Refresh</h2>
          </div>
          <select 
            value={settings.envRefreshRate} 
            onChange={(e) => {
              updateSettings({ envRefreshRate: e.target.value as AppSettings['envRefreshRate'] });
              displayToast('Refresh rate updated');
            }}
            className="w-full md:w-64 border border-slate-200 dark:border-slate-700 rounded-xl p-3 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-green-500 mb-2"
          >
            <option value="15m">Every 15 minutes</option>
            <option value="30m">Every 30 minutes</option>
            <option value="1h">Every 1 hour</option>
            <option value="manual">Manual refresh only</option>
          </select>
          <p className="text-xs text-slate-500 dark:text-slate-400">Last updated: {new Date().toLocaleTimeString()}</p>
        </section>

        {/* Appearance & Sound */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3 mb-4">
              <Moon className="w-5 h-5 text-indigo-500" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Appearance</h2>
            </div>
            <select 
              value={settings.appearance} 
              onChange={(e) => updateSettings({ appearance: e.target.value as AppSettings['appearance'] })}
              className="w-full border border-slate-200 dark:border-slate-700 rounded-xl p-3 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="light">Light Mode</option>
              <option value="dark">Dark Mode</option>
              <option value="system">System Default</option>
            </select>
          </section>

          <section className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3 mb-4">
              <Volume2 className="w-5 h-5 text-pink-500" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Alert Sound</h2>
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={settings.alertSound}
                  onChange={(e) => updateSettings({ alertSound: e.target.checked })}
                  className="w-5 h-5 text-green-600 rounded focus:ring-green-500"
                />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Enable Alert Sounds</span>
              </label>
              <button 
                onClick={playTestSound}
                disabled={!settings.alertSound}
                className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-3 py-2 rounded-lg font-medium hover:bg-slate-200 disabled:opacity-50"
              >
                Test Sound
              </button>
            </div>
          </section>
        </div>

        {/* Change Password */}
        <section className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 mb-4">
            <Lock className="w-5 h-5 text-slate-600 dark:text-slate-400" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Change Password</h2>
          </div>
          
          <form onSubmit={handlePwdChange} className="space-y-4">
            {pwdError && (
              <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm border border-red-200 flex justify-between items-center">
                <span>{pwdError}</span>
                {pwdError.includes('log in again') && (
                  <button type="button" onClick={() => window.location.href='/login'} className="underline font-bold ml-2">Login</button>
                )}
              </div>
            )}
            {pwdSuccess && (
              <div className="bg-green-50 text-green-700 p-3 rounded-xl text-sm border border-green-200">
                {pwdSuccess}
              </div>
            )}
            
            <div className="space-y-3">
              <div className="relative">
                <input 
                  type={showPasswords ? "text" : "password"}
                  placeholder="Current Password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full border border-slate-200 dark:border-slate-700 rounded-xl p-3 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-green-500 pr-10"
                />
                <button type="button" onClick={() => setShowPasswords(!showPasswords)} className="absolute right-3 top-3.5 text-slate-400">
                  {showPasswords ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <input 
                type={showPasswords ? "text" : "password"}
                placeholder="New Password (min 8 chars)"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full border border-slate-200 dark:border-slate-700 rounded-xl p-3 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-green-500"
              />
              {newPassword && (
                <div className="flex gap-1 h-1">
                  {[1,2,3,4].map(i => (
                    <div key={i} className={`flex-1 rounded-full ${i <= pwdStrength ? (pwdStrength < 3 ? 'bg-amber-400' : 'bg-green-500') : 'bg-slate-200 dark:bg-slate-700'}`} />
                  ))}
                </div>
              )}
              <input 
                type={showPasswords ? "text" : "password"}
                placeholder="Confirm New Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full border border-slate-200 dark:border-slate-700 rounded-xl p-3 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <button 
                type="button"
                onClick={handleForgotPassword}
                className="text-sm font-medium text-green-600 hover:text-green-700"
              >
                Forgot Password?
              </button>
              <button 
                type="submit"
                disabled={isChangingPwd || !currentPassword || !newPassword || !confirmPassword}
                className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl font-bold disabled:opacity-50 transition-colors"
              >
                {isChangingPwd ? 'Updating...' : 'Update Password'}
              </button>
            </div>
          </form>
        </section>

        {/* Privacy & Accessibility */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-5 h-5 text-purple-500" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Privacy & Data</h2>
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
              <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                <span>Location Permission</span>
                <span className={settings.locationMode === 'current' ? 'text-green-600' : 'text-slate-400'}>
                  {settings.locationMode === 'current' ? 'Granted' : 'Denied/Manual'}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                <span>Notification Permission</span>
                <span className={settings.notifications.enabled ? 'text-green-600' : 'text-slate-400'}>
                  {settings.notifications.enabled ? 'Granted' : 'Denied'}
                </span>
              </div>
            </div>
            
            {showResetConfirm ? (
              <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-xl border border-red-200 dark:border-red-900/50">
                <p className="text-xs text-red-800 dark:text-red-300 mb-3">Are you sure? This will reset all local preferences to default.</p>
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      resetSettings();
                      setShowResetConfirm(false);
                      displayToast('Settings reset to default');
                    }}
                    className="flex-1 bg-red-600 text-white text-xs py-2 rounded-lg font-bold hover:bg-red-700"
                  >
                    Yes, Reset
                  </button>
                  <button 
                    onClick={() => setShowResetConfirm(false)}
                    className="flex-1 bg-white text-slate-700 text-xs py-2 rounded-lg font-bold border border-slate-200 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button 
                onClick={() => setShowResetConfirm(true)}
                className="w-full flex items-center justify-center gap-2 text-sm text-red-600 font-medium py-2 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                <RotateCcw className="w-4 h-4" /> Clear local preferences
              </button>
            )}
          </section>

          <section className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3 mb-4">
              <Accessibility className="w-5 h-5 text-emerald-500" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Accessibility</h2>
            </div>
            <div className="space-y-3">
              {[
                { id: 'largeText', label: 'Larger Text (Coming soon)' },
                { id: 'highContrast', label: 'High Contrast (Coming soon)' },
                { id: 'reducedMotion', label: 'Reduced Motion (Coming soon)' }
              ].map(item => (
                <label key={item.id} className="flex items-center justify-between opacity-50 cursor-not-allowed">
                  <span className="text-sm text-slate-700 dark:text-slate-300">{item.label}</span>
                  <input type="checkbox" disabled className="w-4 h-4 text-green-600 rounded" />
                </label>
              ))}
            </div>
          </section>
        </div>

        {/* About */}
        <section className="bg-slate-900 text-white p-6 rounded-2xl shadow-sm text-center">
          <Info className="w-8 h-8 text-green-400 mx-auto mb-3" />
          <h2 className="text-xl font-bold mb-1">MosquitoGuard AI</h2>
          <p className="text-slate-400 text-sm mb-4">Mosquito Egg Prediction & Early Alert System</p>
          <div className="inline-block bg-slate-800 text-xs px-3 py-1 rounded-full font-medium text-slate-300 mb-6">
            Version 1.2.0 (Stable)
          </div>
          
          <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
            <button className="text-sm font-medium text-green-400 hover:text-green-300">
              How it works
            </button>
            <button className="text-sm font-medium text-green-400 hover:text-green-300">
              About Project
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
