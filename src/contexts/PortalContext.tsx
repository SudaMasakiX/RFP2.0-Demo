import React, { createContext, useContext, useState, useEffect } from 'react';
import { PortalType } from '@/types/portal';

interface PortalContextValue {
  currentPortal: PortalType;
  setCurrentPortal: (portal: PortalType) => void;
  portalName: string;
  portalColor: string;
}

const portalNames: Record<PortalType, string> = {
  tmc: '差旅公司端',
  hotel: '酒店端',
  enterprise: '企业端',
};

const portalColors: Record<PortalType, string> = {
  tmc: 'indigo',
  hotel: 'rose',
  enterprise: 'blue',
};

const PortalContext = createContext<PortalContextValue | undefined>(undefined);

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [currentPortal, setCurrentPortal] = useState<PortalType>('tmc');

  useEffect(() => {
    document.documentElement.setAttribute('data-portal', currentPortal);
  }, [currentPortal]);

  const value: PortalContextValue = {
    currentPortal,
    setCurrentPortal,
    portalName: portalNames[currentPortal],
    portalColor: portalColors[currentPortal],
  };

  return (
    <PortalContext.Provider value={value}>
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const context = useContext(PortalContext);
  if (!context) {
    throw new Error('usePortal must be used within a PortalProvider');
  }
  return context;
}
