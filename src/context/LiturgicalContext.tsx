import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  SEASON_META,
  getLiturgicalSeason,
  type LiturgicalSeason,
  type ThemeColors,
} from '../lib/liturgy';

export { getLiturgicalSeason, type LiturgicalSeason, type ThemeColors };

interface LiturgicalContextType {
  season: LiturgicalSeason;
  colors: ThemeColors;
}

const LiturgicalContext = createContext<LiturgicalContextType | undefined>(undefined);

export const LiturgicalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [season, setSeason] = useState<LiturgicalSeason>(() => getLiturgicalSeason(new Date()));
  const { colors } = SEASON_META[season];

  useEffect(() => {
    const syncSeason = () => setSeason(getLiturgicalSeason(new Date()));
    syncSeason();

    // Re-check hourly in case the page stays open across midnight
    const interval = setInterval(syncSeason, 1000 * 60 * 60);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty('--aura-color', colors.primary);
    root.setProperty('--glow-color', colors.glow);
    root.setProperty('--accent-color', colors.accent);
  }, [colors]);

  return (
    <LiturgicalContext.Provider value={{ season, colors }}>
      {children}
    </LiturgicalContext.Provider>
  );
};

export const useLiturgicalTheme = (): LiturgicalContextType => {
  const context = useContext(LiturgicalContext);
  if (!context) {
    throw new Error('useLiturgicalTheme must be used within LiturgicalProvider');
  }
  return context;
};
