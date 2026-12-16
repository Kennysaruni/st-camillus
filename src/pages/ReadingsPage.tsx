import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Globe,
  Heart,
  Quote,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GlassCard } from '../components/GlassCard';
import { useLiturgicalTheme } from '../context/LiturgicalContext';
import { FALLBACK_READINGS, LOCAL_READINGS } from '../data/readings';
import { getLiturgicalSeason, SEASON_META, type LiturgicalSeason } from '../lib/liturgy';
import {
  fetchEvangelizoReadings,
  formatDateKey,
  translateReadingToSwahili,
  type DailyReadings,
  type ReadingLanguage,
  type ReadingTab,
  type ScriptureReading,
  type TranslatedReading,
} from '../lib/readingsApi';

function resolveDailyReadings(
  selectedDate: Date,
  dateKey: string,
  season: LiturgicalSeason,
  liveReadings: DailyReadings | null,
): DailyReadings {
  if (liveReadings) return liveReadings;
  if (LOCAL_READINGS[dateKey]) return LOCAL_READINGS[dateKey];

  const seasonTemplate = FALLBACK_READINGS[season] ?? FALLBACK_READINGS.ORDINARY_TIME;
  const dateStr = selectedDate.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const weekday = selectedDate.toLocaleDateString('en-US', { weekday: 'long' });

  return {
    ...seasonTemplate,
    dateStr,
    seasonName: SEASON_META[season].label,
    liturgicalDay: `${weekday} of the Liturgical Year`,
  };
}

function getReadingByTab(readings: DailyReadings, tab: ReadingTab): ScriptureReading {
  switch (tab) {
    case 'second':
      return readings.secondReading ?? readings.firstReading;
    case 'psalm':
      return readings.psalm;
    case 'gospel':
      return readings.gospel;
    case 'first':
    default:
      return readings.firstReading;
  }
}

export const ReadingsPage: React.FC = () => {
  const { colors } = useLiturgicalTheme();

  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());
  const [activeReadingTab, setActiveReadingTab] = useState<ReadingTab>('first');
  const [liveReadings, setLiveReadings] = useState<DailyReadings | null>(null);
  const [isLoadingLive, setIsLoadingLive] = useState(false);

  const [language, setLanguage] = useState<ReadingLanguage>('en');
  const [translatedCache, setTranslatedCache] = useState<Record<string, TranslatedReading>>({});
  const [isTranslating, setIsTranslating] = useState(false);

  const dateKey = formatDateKey(selectedDate);
  const calculatedSeason = getLiturgicalSeason(selectedDate);
  const seasonMeta = SEASON_META[calculatedSeason];

  const handleDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.value) return;
    const [year, month, day] = event.target.value.split('-').map(Number);
    // Construct local date directly to avoid UTC midnight shifting the day
    setSelectedDate(new Date(year, month - 1, day));
    setActiveReadingTab('first');
    setLanguage('en');
  };

  const stepDay = (days: number) => {
    const next = new Date(selectedDate);
    next.setDate(selectedDate.getDate() + days);
    setSelectedDate(next);
    setActiveReadingTab('first');
    setLanguage('en');
  };

  useEffect(() => {
    let active = true;
    const diffDays = Math.ceil(
      Math.abs(selectedDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24),
    );

    if (diffDays > 30) {
      setLiveReadings(null);
      setIsLoadingLive(false);
      return;
    }

    setIsLoadingLive(true);

    fetchEvangelizoReadings(selectedDate, calculatedSeason, LOCAL_READINGS[dateKey]?.reflection)
      .then((readings) => {
        if (active) setLiveReadings(readings);
      })
      .catch((err) => {
        console.error('Failed to fetch live daily readings:', err);
        if (active) setLiveReadings(null);
      })
      .finally(() => {
        if (active) setIsLoadingLive(false);
      });

    return () => {
      active = false;
    };
  }, [selectedDate, dateKey, calculatedSeason]);

  useEffect(() => {
    setLanguage('en');
  }, [activeReadingTab]);

  const dayReadings = resolveDailyReadings(
    selectedDate,
    dateKey,
    calculatedSeason,
    liveReadings,
  );

  const toggleLanguage = async () => {
    if (language === 'sw') {
      setLanguage('en');
      return;
    }

    const cacheKey = `${dateKey}_${activeReadingTab}`;
    if (translatedCache[cacheKey]) {
      setLanguage('sw');
      return;
    }

    setIsTranslating(true);
    try {
      const sourceReading = getReadingByTab(dayReadings, activeReadingTab);
      const translated = await translateReadingToSwahili(sourceReading, activeReadingTab);
      setTranslatedCache((prev) => ({ ...prev, [cacheKey]: translated }));
      setLanguage('sw');
    } catch (err) {
      console.error('Failed to translate reading:', err);
      alert('Imeshindwa kutafsiri kwa Kiswahili. Tafadhali jaribu tena baadaye.');
    } finally {
      setIsTranslating(false);
    }
  };

  const cacheKey = `${dateKey}_${activeReadingTab}`;
  const currentReading: ScriptureReading =
    language === 'sw' && translatedCache[cacheKey]
      ? { ...translatedCache[cacheKey], isHtml: true }
      : getReadingByTab(dayReadings, activeReadingTab);

  const readingTabs: { id: ReadingTab; label: string; visible: boolean }[] = [
    { id: 'first', label: '1st Reading', visible: true },
    { id: 'second', label: '2nd Reading', visible: Boolean(dayReadings.secondReading) },
    { id: 'psalm', label: 'Psalm', visible: true },
    { id: 'gospel', label: 'Gospel', visible: true },
  ];

  return (
    <section className="py-16 px-6 max-w-5xl mx-auto bg-white min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 border-b border-slate-200 pb-10">
        <div>
          <div className="flex items-center gap-3 mb-3 text-slate-500 font-bold uppercase tracking-wider text-xs md:text-sm">
            <BookOpen className="w-5 h-5" style={{ color: colors.primary }} /> Sacred Liturgy
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-800">
            Daily Readings
          </h1>
          <p className="text-slate-500 text-sm md:text-base mt-2 font-medium">
            Feed on the Word of God daily, aligned with the universal Catholic liturgical calendar.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 bg-slate-50 border border-slate-200 p-2.5 rounded-lg">
          <button
            onClick={() => stepDay(-1)}
            aria-label="Previous day"
            className="p-1.5 hover:bg-slate-200/60 rounded-md text-slate-600 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="relative flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-400 absolute left-2 pointer-events-none" />
            <input
              type="date"
              value={dateKey}
              onChange={handleDateChange}
              className="pl-8 pr-2 py-1 bg-white border border-slate-200 rounded text-xs font-bold text-slate-700 focus:outline-none focus:border-slate-400 cursor-pointer"
            />
          </div>

          <button
            onClick={() => stepDay(1)}
            aria-label="Next day"
            className="p-1.5 hover:bg-slate-200/60 rounded-md text-slate-600 transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-stretch mb-12">
        <div className="md:col-span-8 p-6 bg-slate-50 border border-slate-200/60 rounded-lg flex flex-col justify-between shadow-sm">
          <div>
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Liturgical Calendar Day
            </span>
            <h3 className="text-lg md:text-xl font-bold text-slate-800 mb-2 leading-tight">
              {dayReadings.liturgicalDay}
            </h3>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
              Season:{' '}
              <span className="font-bold" style={{ color: colors.primary }}>
                {dayReadings.seasonName}
              </span>
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200/60 mt-4 flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            <span>St. Camillus Karuguru</span>
            <span>{dayReadings.dateStr}</span>
          </div>
        </div>

        <div className="md:col-span-4 p-6 bg-white border border-slate-200/60 rounded-lg shadow-sm flex flex-col justify-between">
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-6 h-6 rounded-full border border-slate-200 flex items-center justify-center shrink-0"
              style={{ backgroundColor: seasonMeta.colors.primary }}
            />
            <div>
              <span className="text-[9px] text-slate-400 font-bold uppercase block">
                Liturgical Color
              </span>
              <h4 className="font-bold text-sm text-slate-800 uppercase tracking-wide">
                {seasonMeta.colorName}
              </h4>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">
            {seasonMeta.colorDesc}. The colors of our website automatically update to match this
            vestment color.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start mb-16">
        <div className="lg:col-span-8">
          <div className="flex border-b border-slate-200 mb-6 bg-slate-50/50 p-1 rounded-lg border">
            {readingTabs
              .filter((tab) => tab.visible)
              .map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveReadingTab(tab.id)}
                  className={`flex-1 py-2 text-center text-xs font-bold uppercase tracking-wider rounded-md transition-all cursor-pointer ${
                    activeReadingTab === tab.id
                      ? 'bg-white text-slate-800 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeReadingTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <GlassCard className="p-8 border-slate-200 bg-white shadow-md">
                <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4 flex-wrap gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-500 uppercase tracking-widest">
                      {currentReading.title}
                    </span>
                    <button
                      onClick={toggleLanguage}
                      disabled={isTranslating || isLoadingLive}
                      className={`text-[10px] font-bold px-2.5 py-1 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-slate-800 transition-colors flex items-center gap-1 cursor-pointer select-none ${
                        isTranslating || isLoadingLive ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                    >
                      <Globe className="w-3.5 h-3.5" />
                      {isTranslating
                        ? 'Inatafsiri...'
                        : language === 'sw'
                          ? 'Translate to English'
                          : 'Tafsiri kwa Kiswahili'}
                    </button>
                  </div>
                  <span className="text-sm font-bold font-serif" style={{ color: colors.primary }}>
                    {currentReading.citation}
                  </span>
                </div>

                <div className="text-slate-700 leading-relaxed text-sm md:text-base font-medium space-y-4 max-h-[450px] overflow-y-auto pr-3">
                  {isLoadingLive || isTranslating ? (
                    <div className="space-y-4 animate-pulse py-2">
                      <div className="h-4 bg-slate-200 rounded w-3/4" />
                      <div className="h-4 bg-slate-200 rounded w-5/6" />
                      <div className="h-4 bg-slate-200 rounded w-2/3" />
                      <div className="h-4 bg-slate-200 rounded w-1/2" />
                      <div className="h-4 bg-slate-200 rounded w-4/5" />
                    </div>
                  ) : currentReading.isHtml ? (
                    <div
                      className="space-y-4 readings-html-content"
                      dangerouslySetInnerHTML={{ __html: currentReading.text }}
                    />
                  ) : (
                    <div className="whitespace-pre-line">{currentReading.text}</div>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="lg:col-span-4">
          <GlassCard className="p-6 md:p-8 border-slate-200 bg-slate-50/50 shadow-sm relative overflow-hidden h-full flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full translate-x-8 -translate-y-8" />
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 mb-6 shrink-0">
                <Quote className="w-5 h-5" />
              </div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2">
                Homily Reflection
              </p>
              <h4 className="font-serif font-bold text-lg text-slate-800 mb-4 leading-snug">
                {dayReadings.reflection.title}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed font-semibold italic">
                "{dayReadings.reflection.text}"
              </p>
            </div>

            <div className="pt-6 border-t border-slate-200 mt-6 flex items-center gap-2">
              <Heart className="w-3.5 h-3.5 text-red-500" />
              <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">
                St. Camillus Welfare &amp; Liturgy
              </span>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};
