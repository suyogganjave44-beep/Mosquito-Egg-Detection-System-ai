import React, { createContext, useContext, useState, useEffect } from 'react';

type LocationData = {
  latitude: number | null;
  longitude: number | null;
  city: string | null;
  hasPermission: boolean | null;
};

type LocationContextType = {
  location: LocationData;
  requestPermission: () => Promise<void>;
  denyPermission: () => void;
  showPrompt: boolean;
};

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useState<LocationData>({
    latitude: null,
    longitude: null,
    city: null,
    hasPermission: null, // null means unknown/not asked
  });

  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    // Check if we previously asked
    const stored = localStorage.getItem('mosquito_location_perm');
    if (stored === 'denied') {
      setLocation(prev => ({ ...prev, hasPermission: false }));
    } else if (stored === 'granted') {
      // Auto-fetch if previously granted
      requestPermission();
    } else {
      // Need to show prompt on first visit
      setShowPrompt(true);
    }
  }, []);

  const fetchCityName = async (lat: number, lon: number) => {
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
      const data = await res.json();
      const city = data.address?.city || data.address?.town || data.address?.village || data.address?.state_district || "Unknown Location";
      setLocation(prev => ({ ...prev, city }));
    } catch (e) {
      console.error('Failed to reverse geocode', e);
    }
  };

  const requestPermission = async () => {
    setShowPrompt(false);
    if (!navigator.geolocation) {
      denyPermission();
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        localStorage.setItem('mosquito_location_perm', 'granted');
        setLocation({
          latitude,
          longitude,
          city: null,
          hasPermission: true
        });
        fetchCityName(latitude, longitude);
      },
      (err) => {
        console.warn('Location permission denied or error', err);
        denyPermission();
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
    );
  };

  const denyPermission = () => {
    setShowPrompt(false);
    localStorage.setItem('mosquito_location_perm', 'denied');
    setLocation(prev => ({ ...prev, hasPermission: false }));
  };

  return (
    <LocationContext.Provider value={{ location, requestPermission, denyPermission, showPrompt }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
}
