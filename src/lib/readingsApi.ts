import { SEASON_META, type LiturgicalSeason } from './liturgy';

export type ReadingTab = 'first' | 'second' | 'psalm' | 'gospel';
export type ReadingLanguage = 'en' | 'sw';

export interface ScriptureReading {
  citation: string;
  title: string;
  text: string;
  isHtml?: boolean;
}

export interface DailyReflection {
  title: string;
  text: string;
}

export interface DailyReadings {
  dateStr: string;
  seasonName: string;
  liturgicalDay: string;
  firstReading: ScriptureReading;
  psalm: ScriptureReading;
  secondReading?: ScriptureReading;
  gospel: ScriptureReading;
  reflection: DailyReflection;
}

export interface TranslatedReading {
  title: string;
  citation: string;
  text: string;
}

const EVANGELIZO_BASE = 'https://feed.evangelizo.org/v2/reader.php';
const MYMEMORY_BASE = 'https://api.mymemory.translated.net/get';
const EVANGELIZO_MAX_DAY_OFFSET = 30;

const FOOTER_MARKERS = [
  '<br />Copyright',
  'Copyright ©',
  '<br />To receive the Gospel',
  'subscribe here',
  'To receive the Gospel',
];

const SWAHILI_TAB_TITLES: Record<ReadingTab, string> = {
  first: 'Somo la Kwanza',
  second: 'Somo la Pili',
  psalm: 'Zaburi ya Kuitikizana',
  gospel: 'Injili ya Leo',
};

const DEFAULT_FALLBACK_REFLECTION: DailyReflection = {
  title: 'Reflecting on the Word',
  text: 'Let the Word of God fill your heart today. Meditate on the teachings of Christ and carry His peace into your community.',
};

export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function stripHtml(html: string): string {
  return html ? html.replace(/<[^>]*>/g, '').trim() : '';
}

export function cleanReadingHtml(html: string): string {
  if (!html) return '';

  let cleaned = html;
  for (const marker of FOOTER_MARKERS) {
    const index = cleaned.indexOf(marker);
    if (index !== -1) {
      cleaned = cleaned.slice(0, index);
    }
  }

  return cleaned.trim().replace(/(?:<br\s*\/?>)+$/, '').trim();
}

function isFeedError(text: string): boolean {
  return text.includes('Error : wrong') || text.trim() === '';
}

function buildEvangelizoUrl(dateParam: string, type: string, content?: string): string {
  const params = new URLSearchParams({ date: dateParam, lang: 'AM', type });
  if (content) params.set('content', content);
  return `${EVANGELIZO_BASE}?${params.toString()}`;
}

function fetchFeedText(dateParam: string, type: string, content?: string): Promise<string> {
  return fetch(buildEvangelizoUrl(dateParam, type, content)).then((res) => res.text());
}

export async function fetchEvangelizoReadings(
  date: Date,
  season: LiturgicalSeason,
  localReflection?: DailyReflection,
): Promise<DailyReadings | null> {
  // Evangelizo's feed only serves dates within +/-30 days of today
  const diffDays = Math.ceil(Math.abs(date.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  if (diffDays > EVANGELIZO_MAX_DAY_OFFSET) {
    return null;
  }

  const dateParam = formatDateKey(date).replace(/-/g, '');
  const [
    resLiturgy,
    resTitleFR,
    resFR,
    resTitlePS,
    resPS,
    resTitleSR,
    resSR,
    resTitleGSP,
    resGSP,
  ] = await Promise.all([
    fetchFeedText(dateParam, 'liturgic_t'),
    fetchFeedText(dateParam, 'reading_lt', 'FR'),
    fetchFeedText(dateParam, 'reading', 'FR'),
    fetchFeedText(dateParam, 'reading_lt', 'PS'),
    fetchFeedText(dateParam, 'reading', 'PS'),
    fetchFeedText(dateParam, 'reading_lt', 'SR'),
    fetchFeedText(dateParam, 'reading', 'SR'),
    fetchFeedText(dateParam, 'reading_lt', 'GSP'),
    fetchFeedText(dateParam, 'reading', 'GSP'),
  ]);

  if (isFeedError(resFR) || isFeedError(resGSP)) {
    throw new Error('Invalid readings returned from feed');
  }

  const weekday = date.toLocaleDateString('en-US', { weekday: 'long' });
  const dateStr = date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const readings: DailyReadings = {
    dateStr,
    seasonName: SEASON_META[season].label,
    liturgicalDay: resLiturgy.trim() || `${weekday} of the Liturgical Year`,
    firstReading: {
      citation: stripHtml(resTitleFR),
      title: 'First Reading',
      text: cleanReadingHtml(resFR),
      isHtml: true,
    },
    psalm: {
      citation: stripHtml(resTitlePS),
      title: 'Responsorial Psalm',
      text: cleanReadingHtml(resPS),
      isHtml: true,
    },
    gospel: {
      citation: stripHtml(resTitleGSP),
      title: 'Gospel',
      text: cleanReadingHtml(resGSP),
      isHtml: true,
    },
    reflection: localReflection ?? DEFAULT_FALLBACK_REFLECTION,
  };

  if (resTitleSR && !isFeedError(resTitleSR) && resSR && !isFeedError(resSR)) {
    readings.secondReading = {
      citation: stripHtml(resTitleSR),
      title: 'Second Reading',
      text: cleanReadingHtml(resSR),
      isHtml: true,
    };
  }

  return readings;
}

function decodeBasicEntities(text: string): string {
  return text
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&#8217;/g, "'")
    .replace(/&#8211;/g, '–');
}

async function translateSnippet(text: string): Promise<string> {
  const res = await fetch(`${MYMEMORY_BASE}?q=${encodeURIComponent(text)}&langpair=en|sw`);
  const data = await res.json();
  return data.responseData?.translatedText || text;
}

export async function translateReadingToSwahili(
  reading: ScriptureReading,
  tab: ReadingTab,
): Promise<TranslatedReading> {
  // Translate paragraph-by-paragraph to stay under MyMemory's per-request length limit
  const paragraphs = reading.text.split(/(?:<br\s*\/?>)+/i);

  const [translatedParagraphs, translatedCitation] = await Promise.all([
    Promise.all(
      paragraphs.map(async (paragraph) => {
        const trimmed = paragraph.trim();
        if (!trimmed) return '';
        return translateSnippet(decodeBasicEntities(trimmed));
      }),
    ),
    translateSnippet(stripHtml(reading.citation)),
  ]);

  return {
    title: SWAHILI_TAB_TITLES[tab] ?? 'Somo',
    citation: translatedCitation,
    text: translatedParagraphs.join('<br /><br />'),
  };
}
