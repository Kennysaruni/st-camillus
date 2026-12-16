export type LiturgicalSeason =
  | 'ORDINARY_TIME'
  | 'LENT_ADVENT'
  | 'EASTER_CHRISTMAS'
  | 'FEAST_DAYS';

export interface ThemeColors {
  primary: string;
  glow: string;
  accent: string;
}

export interface SeasonMeta {
  label: string;
  colorName: string;
  colorDesc: string;
  colors: ThemeColors;
}

export const SEASON_META: Record<LiturgicalSeason, SeasonMeta> = {
  ORDINARY_TIME: {
    label: 'Ordinary Time',
    colorName: 'Green',
    colorDesc: 'Symbol of hope, growth, and weekly life',
    colors: {
      primary: '#1E5E2F',
      glow: 'rgba(30, 94, 47, 0.1)',
      accent: '#2E7D32',
    },
  },
  LENT_ADVENT: {
    label: 'Lent / Advent Season',
    colorName: 'Violet',
    colorDesc: 'Symbol of penance, preparation, and waiting',
    colors: {
      primary: '#5A1A8F',
      glow: 'rgba(90, 26, 143, 0.1)',
      accent: '#7B1FA2',
    },
  },
  EASTER_CHRISTMAS: {
    label: 'Easter / Christmas Season',
    colorName: 'White & Gold',
    colorDesc: 'Symbol of light, joy, purity, and resurrection',
    colors: {
      primary: '#B88E10',
      glow: 'rgba(184, 142, 16, 0.1)',
      accent: '#D4AF37',
    },
  },
  FEAST_DAYS: {
    label: 'Feast / Solemnity',
    colorName: 'Red',
    colorDesc: 'Symbol of fire, charity, blood, and martyrdom',
    colors: {
      primary: '#B71C1C',
      glow: 'rgba(183, 28, 28, 0.1)',
      accent: '#C62828',
    },
  },
};

// Meeus/Jones/Butcher Gregorian Easter algorithm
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

export function getLiturgicalSeason(date: Date): LiturgicalSeason {
  const year = date.getFullYear();
  const time = date.getTime();

  // Patron Saint Feast Day: July 14 (St. Camillus de Lellis)
  if (date.getMonth() === 6 && date.getDate() === 14) {
    return 'FEAST_DAYS';
  }

  const easter = getEasterDate(year);

  const lentStart = new Date(easter);
  lentStart.setDate(easter.getDate() - 46); // Ash Wednesday

  const lentEnd = new Date(easter);
  lentEnd.setDate(easter.getDate() - 3); // Holy Thursday

  const pentecost = new Date(easter);
  pentecost.setDate(easter.getDate() + 49);

  const dec25 = new Date(year, 11, 25);
  const adventStart = new Date(dec25);
  adventStart.setDate(25 - (dec25.getDay() || 7) - 21); // 4 Sundays before Dec 25

  const jan6 = new Date(year, 0, 6);
  const epiphanySunday = new Date(jan6);
  epiphanySunday.setDate(6 + (7 - jan6.getDay()));

  if (time >= dec25.getTime() || time <= epiphanySunday.getTime()) {
    return 'EASTER_CHRISTMAS';
  }

  if (time >= adventStart.getTime() && time < dec25.getTime()) {
    return 'LENT_ADVENT';
  }

  if (time >= lentStart.getTime() && time <= lentEnd.getTime()) {
    return 'LENT_ADVENT';
  }

  if (time > lentEnd.getTime() && time <= pentecost.getTime()) {
    return 'EASTER_CHRISTMAS';
  }

  return 'ORDINARY_TIME';
}
