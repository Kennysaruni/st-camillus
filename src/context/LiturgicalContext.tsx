import React, { createContext, useContext, useState, useEffect } from 'react';

export type LiturgicalSeason = 'ORDINARY_TIME' | 'LENT_ADVENT' | 'EASTER_CHRISTMAS' | 'FEAST_DAYS';

interface ThemeColors {
  primary: string;
  glow: string;
  accent: string;
}

const THEMES: Record<LiturgicalSeason, ThemeColors> = {
  ORDINARY_TIME: {
    primary: '#1E5E2F', // Forest Green
    glow: 'rgba(30, 94, 47, 0.1)',
    accent: '#2E7D32'
  },
  LENT_ADVENT: {
    primary: '#5A1A8F', // Royal Violet
    glow: 'rgba(90, 26, 143, 0.1)',
    accent: '#7B1FA2'
  },
  EASTER_CHRISTMAS: {
    primary: '#B88E10', // Vatican Gold
    glow: 'rgba(184, 142, 16, 0.1)',
    accent: '#D4AF37'
  },
  FEAST_DAYS: {
    primary: '#B71C1C', // Crimson Red
    glow: 'rgba(183, 28, 28, 0.1)',
    accent: '#C62828'
  }
};

interface LiturgicalContextType {
  season: LiturgicalSeason;
  colors: ThemeColors;
}

const LiturgicalContext = createContext<LiturgicalContextType | undefined>(undefined);

// Meeus/Jones/Butcher algorithm to calculate Easter date for any given year
function getEasterDate(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

// Automatically calculate the liturgical season based on the date
export function getLiturgicalSeason(date: Date): LiturgicalSeason {
  const year = date.getFullYear();
  const time = date.getTime();

  // 1. Patron Saint Feast Day: July 14 (St. Camillus de Lellis)
  if (date.getMonth() === 6 && date.getDate() === 14) {
    return 'FEAST_DAYS';
  }

  // 2. Calculate Easter and derived seasons
  const easter = getEasterDate(year);
  
  // Lent start (Ash Wednesday): Easter minus 46 days
  const lentStart = new Date(easter);
  lentStart.setDate(easter.getDate() - 46);
  
  // Holy Thursday (Lent End): Easter minus 3 days
  const lentEnd = new Date(easter);
  lentEnd.setDate(easter.getDate() - 3);

  // Pentecost (Easter End): Easter plus 49 days
  const pentecost = new Date(easter);
  pentecost.setDate(easter.getDate() + 49);

  // 3. Calculate Advent and Christmas seasons
  const dec25 = new Date(year, 11, 25);
  const adventStart = new Date(dec25);
  adventStart.setDate(25 - (dec25.getDay() || 7) - 21); // 4 Sundays before Dec 25

  const jan6 = new Date(year, 0, 6);
  const epiphanySunday = new Date(jan6);
  epiphanySunday.setDate(6 + (7 - jan6.getDay())); // Sunday after Jan 6

  // Check Christmas season at the end of the year
  const xmasStart = new Date(year, 11, 25);

  // Check Christmas season at the beginning of the year (continuation of previous year)
  const prevYearJan6 = new Date(year, 0, 6);
  const prevYearEpiphanySunday = new Date(prevYearJan6);
  prevYearEpiphanySunday.setDate(6 + (7 - prevYearJan6.getDay()));

  // Christmas Season checks
  if (time >= xmasStart.getTime() || time <= prevYearEpiphanySunday.getTime()) {
    return 'EASTER_CHRISTMAS';
  }

  // Advent
  if (time >= adventStart.getTime() && time < xmasStart.getTime()) {
    return 'LENT_ADVENT';
  }

  // Lent
  if (time >= lentStart.getTime() && time <= lentEnd.getTime()) {
    return 'LENT_ADVENT';
  }

  // Easter Season (Holy Thursday evening to Pentecost)
  const holyThursday = new Date(lentEnd);
  if (time > holyThursday.getTime() && time <= pentecost.getTime()) {
    return 'EASTER_CHRISTMAS';
  }

  // Default: Ordinary Time
  return 'ORDINARY_TIME';
}

export const LiturgicalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Automatically determine the initial season based on current date
  const [season, setSeason] = useState<LiturgicalSeason>(() => getLiturgicalSeason(new Date()));

  const colors = THEMES[season];

  useEffect(() => {
    // Keep checking the date on mount in case it transitions
    const checkSeason = () => {
      const currentSeason = getLiturgicalSeason(new Date());
      setSeason(currentSeason);
    };

    checkSeason();
    // Check every hour in case the date changes on a long-running dashboard
    const interval = setInterval(checkSeason, 1000 * 60 * 60);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty('--aura-color', colors.primary);
    document.documentElement.style.setProperty('--glow-color', colors.glow);
    document.documentElement.style.setProperty('--accent-color', colors.accent);
  }, [colors]);

  return (
    <LiturgicalContext.Provider value={{ season, colors }}>
      {children}
    </LiturgicalContext.Provider>
  );
};

export const useLiturgicalTheme = () => {
  const context = useContext(LiturgicalContext);
  if (!context) throw new Error('useLiturgicalTheme must be used within LiturgicalProvider');
  return context;
};
