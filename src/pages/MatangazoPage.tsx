import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Download,
  FileText,
  Megaphone,
  Search,
  Share2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { GlassCard } from '../components/GlassCard';
import { useLiturgicalTheme } from '../context/LiturgicalContext';
import {
  ANNOUNCEMENTS,
  ANNOUNCEMENT_CATEGORIES,
  PAST_BULLETINS,
} from '../data/announcements';

export const MatangazoPage: React.FC = () => {
  const { colors } = useLiturgicalTheme();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredAnnouncements = ANNOUNCEMENTS.filter((announcement) => {
    const matchesCategory =
      selectedCategory === 'ALL' || announcement.category === selectedCategory;
    const matchesSearch =
      !normalizedQuery ||
      announcement.title.toLowerCase().includes(normalizedQuery) ||
      announcement.content.toLowerCase().includes(normalizedQuery) ||
      announcement.category.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto bg-white min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-16 border-b border-slate-200 pb-10">
        <div>
          <div className="flex items-center gap-3 mb-3 text-slate-500 font-bold uppercase tracking-wider text-xs md:text-sm">
            <Megaphone className="w-5 h-5" style={{ color: colors.primary }} /> Announcements Board
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-800">
            Matangazo ya Jumapili
          </h1>
          <p className="text-slate-500 text-sm md:text-base mt-2 font-medium">
            Stay updated with weekly announcements and liturgical events made at St. Camillus
            Karuguru.
          </p>
        </div>

        <div className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-200 rounded-lg shrink-0 max-w-sm">
          <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-600 shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-800 text-xs">Sunday Bulletin PDF</h4>
            <p className="text-[10px] text-slate-400 font-semibold mb-1">June 7, 2026 Edition</p>
            <button className="text-[10px] font-bold uppercase text-amber-700 hover:text-amber-800 flex items-center gap-1 cursor-pointer">
              <Download className="w-3 h-3" /> Download Bulletin
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between mb-10">
        <div className="flex flex-wrap gap-2">
          {ANNOUNCEMENT_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all border cursor-pointer ${
                selectedCategory === category
                  ? 'bg-slate-800 border-slate-800 text-white shadow-sm'
                  : 'bg-transparent border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative max-w-xs w-full">
          <input
            type="text"
            placeholder="Search announcements..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:border-slate-400 bg-slate-50"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          {filteredAnnouncements.length > 0 ? (
            filteredAnnouncements.map((announcement, index) => (
              <motion.div
                key={announcement.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <GlassCard className="p-6 md:p-8 border-slate-200/50 bg-white/95 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
                    <div className="flex items-center gap-3">
                      <span
                        className="text-[9px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider text-white"
                        style={{ backgroundColor: colors.primary }}
                      >
                        {announcement.category}
                      </span>
                      <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> {announcement.date}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <button className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-colors">
                        <Share2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-xl md:text-2xl font-serif font-bold text-slate-800 mb-3 leading-snug">
                    {announcement.title}
                  </h3>

                  <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium mb-6">
                    {announcement.content}
                  </p>

                  {announcement.speaker && (
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      <span>Source: {announcement.speaker}</span>
                      <span style={{ color: colors.primary }}>St. Camillus Outstation</span>
                    </div>
                  )}
                </GlassCard>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-16 border-2 border-dashed border-slate-200 rounded-lg bg-slate-50/50">
              <Megaphone className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h4 className="font-bold text-slate-700 text-base">No announcements found</h4>
              <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                Try refining your search query or selecting a different announcement category
                filter.
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-lg bg-slate-50 border border-slate-200/60 shadow-sm">
            <h4 className="font-serif font-bold text-lg text-slate-800 mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-500" /> Liturgical Calendar
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed font-semibold mb-4">
              Announcements are updated every Sunday morning following the 9:30 AM Eucharist.
              Submissions for announcements must be cleared with the Secretary by Friday evening.
            </p>
            <a
              href="/schedule"
              className="text-xs font-bold flex items-center gap-1 hover:underline cursor-pointer"
              style={{ color: colors.primary }}
            >
              View Liturgical Schedule <ArrowRight className="w-3.5 h-3.5 ml-1 inline" />
            </a>
          </div>

          <div className="p-6 rounded-lg bg-white border border-slate-200/50 shadow-sm">
            <h4 className="font-serif font-bold text-lg text-slate-800 mb-4">Past Bulletins</h4>

            <div className="space-y-3">
              {PAST_BULLETINS.map((bulletin) => (
                <div
                  key={bulletin.date}
                  className="flex items-center justify-between p-3 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors text-xs font-semibold"
                >
                  <div className="flex items-center gap-2 text-slate-600">
                    <FileText className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{bulletin.date}</span>
                  </div>
                  <button className="text-slate-400 hover:text-slate-700 cursor-pointer">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
