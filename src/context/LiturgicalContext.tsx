import React, { createContext, useContext, useState, useEffect } from 'react';

export type LiturgicalSeason = 'ORDINARY_TIME' | 'LENT_ADVENT' | 'EASTER_CHRISTMAS' | 'FEAST_DAYS';

interface ThemeColors {
  primary: string;
  glow: string;
  accent: string;
}

const THEMES: Record<LiturgicalSeason, ThemeColors> = {
  ORDINARY_TIME: {
    primary: '#1B5E20', // Forest Green
    glow: 'rgba(27, 94, 32, 0.4)',
    accent: '#43A047'
  },
  LENT_ADVENT: {
    primary: '#4A148C', // Royal Violet
    glow: 'rgba(74, 20, 140, 0.4)',
    accent: '#7B1FA2'
  },
  EASTER_CHRISTMAS: {
    primary: '#D4AF37', // Warm Gold
    glow: 'rgba(212, 175, 55, 0.4)',
    accent: '#F5F5F5' // Pure White highlights
  },
  FEAST_DAYS: {
    primary: '#B71C1C', // Radiant Crimson
    glow: 'rgba(183, 28, 28, 0.4)',
    accent: '#FF5252'
  }
};

interface LiturgicalContextType {
  season: LiturgicalSeason;
  setSeason: (season: LiturgicalSeason) => void;
  colors: ThemeColors;
}

const LiturgicalContext = createContext<LiturgicalContextType | undefined>(undefined);

export const LiturgicalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [season, setSeason] = useState<LiturgicalSeason>('ORDINARY_TIME');

  const colors = THEMES[season];

  useEffect(() => {
    document.documentElement.style.setProperty('--aura-color', colors.primary);
    document.documentElement.style.setProperty('--glow-color', colors.glow);
    document.documentElement.style.setProperty('--accent-color', colors.accent);
  }, [colors]);

  return (
    <LiturgicalContext.Provider value={{ season, setSeason, colors }}>
      {children}
    </LiturgicalContext.Provider>
  );
};

export const useLiturgicalTheme = () => {
  const context = useContext(LiturgicalContext);
  if (!context) throw new Error('useLiturgicalTheme must be used within LiturgicalProvider');
  return context;
};
