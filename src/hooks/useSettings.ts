import { useState, useEffect } from 'react';

export type AppSettings = {
  language: 'English' | 'Hindi' | 'Marathi';
  locationMode: 'current' | 'manual';
  manualLocation: string;
  notifications: {
    enabled: boolean;
    highRisk: boolean;
    criticalRisk: boolean;
    eggDetection: boolean;
    dailySummary: boolean;
    envAlert: boolean;
  };
  riskAlertLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  envRefreshRate: '15m' | '30m' | '1h' | 'manual';
  appearance: 'light' | 'dark' | 'system';
  alertSound: boolean;
};

const DEFAULT_SETTINGS: AppSettings = {
  language: 'English',
  locationMode: 'current',
  manualLocation: '',
  notifications: {
    enabled: true,
    highRisk: true,
    criticalRisk: true,
    eggDetection: true,
    dailySummary: false,
    envAlert: true,
  },
  riskAlertLevel: 'MEDIUM',
  envRefreshRate: '30m',
  appearance: 'system',
  alertSound: true,
};

export function useSettings() {
  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
      const saved = localStorage.getItem('mosquitoguard_settings');
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch (e) {
      return DEFAULT_SETTINGS;
    }
  });

  useEffect(() => {
    localStorage.setItem('mosquitoguard_settings', JSON.stringify(settings));
    
    // Apply appearance
    const isDark = 
      settings.appearance === 'dark' || 
      (settings.appearance === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    // Apply language data attribute (can be used for CSS or translations)
    document.documentElement.lang = settings.language === 'English' ? 'en' : settings.language === 'Hindi' ? 'hi' : 'mr';
    
  }, [settings]);

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const resetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
  };

  return { settings, updateSettings, resetSettings };
}
