import React, { createContext, useContext, useState } from 'react';

interface Location {
  id: string;
  label: string;
  address: string;
  lat: number;
  lng: number;
  type: 'home' | 'work' | 'other';
}

interface LocationContextType {
  currentLocation: Location | null;
  savedLocations: Location[];
  setCurrentLocation: (location: Location) => void;
  addSavedLocation: (location: Location) => void;
  removeSavedLocation: (id: string) => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const LocationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentLocation, setCurrentLocation] = useState<Location | null>({
    id: '1',
    label: 'Home',
    address: '123 Main Street, Downtown, City 12345',
    lat: 40.7128,
    lng: -74.0060,
    type: 'home',
  });

  const [savedLocations, setSavedLocations] = useState<Location[]>([
    {
      id: '1',
      label: 'Home',
      address: '123 Main Street, Downtown, City 12345',
      lat: 40.7128,
      lng: -74.0060,
      type: 'home',
    },
    {
      id: '2',
      label: 'Work',
      address: '456 Business Ave, Corporate District, City 12346',
      lat: 40.7580,
      lng: -73.9855,
      type: 'work',
    },
  ]);

  const addSavedLocation = (location: Location) => {
    setSavedLocations((prev) => [...prev, location]);
  };

  const removeSavedLocation = (id: string) => {
    setSavedLocations((prev) => prev.filter((loc) => loc.id !== id));
  };

  return (
    <LocationContext.Provider
      value={{
        currentLocation,
        savedLocations,
        setCurrentLocation,
        addSavedLocation,
        removeSavedLocation,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
};
