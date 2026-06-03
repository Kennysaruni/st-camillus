import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLiturgicalTheme } from '../context/LiturgicalContext';
import { GlassCard } from './GlassCard';
import { Megaphone, Calendar, FileText, ArrowRight, Download, Share2, Search, Filter } from 'lucide-react';

interface Announcement {
  id: string;
  category: 'Liturgy' | 'Development' | 'Jumuiya' | 'Groups' | 'General';
  title: string;
  date: string;
  content: string;
  speaker?: string;
}

export const Matangazo: React.FC = () => {
  const { colors } = useLiturgicalTheme();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const announcements: Announcement[] = [
    {
      id: '1',
      category: 'Development',
      title: 'Perimeter Wall & Compound Drainage Construction',
      date: 'Sunday, June 7, 2026',
      content: 'In line with KRA 2 (Land and Church Development) of our Strategic Plan 2026-2031, construction of the perimeter security wall and compound drainage protection begins this week. Christians are encouraged to continue contributing to the Building & Development Fund to settle recurrent building costs.',
      speaker: 'LPC Development Committee'
    },
    {
      id: '2',
      category: 'Liturgy',
      title: 'Saturday Catechism & Sacramental Classes',
      date: 'Sunday, June 7, 2026',
      content: 'Registration is open for baptismal preparation, First Holy Communion, Confirmation, and wedding catechism classes. Classes take place every Saturday at 9:00 AM at the PMC Hall under the guidance of our Parish Catechist.',
      speaker: 'Parish Catechist'
    },
    {
      id: '3',
      category: 'Groups',
      title: 'Altar Servers Weekly Rehearsals & Recruiting',
      date: 'Sunday, June 7, 2026',
      content: 'The Altar Servers ministry is recruiting new boys and girls who have received First Holy Communion. Rehearsals and training on liturgical assistance take place every Saturday at 10:00 AM. 26 albs are ready in the vestry.',
      speaker: 'Altar Servers Coordinator'
    },
    {
      id: '4',
      category: 'Jumuiya',
      title: 'Jumuiya Mass Animation & Cleaning Rota',
      date: 'Sunday, June 7, 2026',
      content: 'Next Sunday, June 14, Mass will be animated by St. Augustine of Hippo Jumuiya. Members of St. Augustine are requested to lead the readings and offertory. St. Leo the Great Jumuiya will be responsible for sanctuary cleaning on Saturday afternoon.',
      speaker: 'LPC Secretary'
    },
    {
      id: '5',
      category: 'Groups',
      title: 'CMA & CWA Joint Strategic Planning Meeting',
      date: 'Sunday, June 7, 2026',
      content: 'The Catholic Men Association (CMA) and Catholic Women Association (CWA) will hold a joint meeting immediately after Mass in the PMC Hall. The agenda is the mobilization strategy for the KShs 70,000,000 adjacent land acquisition project.',
      speaker: 'Moderator / ExCo'
    },
    {
      id: '6',
      category: 'General',
      title: 'Settlement of Archdiocesan Obligations',
      date: 'Sunday, June 7, 2026',
      content: 'We thank all parishioners for their continued support. We remind our families that we have an outstanding obligation of KShs 2,300,000 to the Archdiocese of Nairobi. Monthly family tokens can be submitted via the Parish Obligations Fund.',
      speaker: 'Church Treasurer'
    }
  ];

  const categories = ['ALL', 'Liturgy', 'Development', 'Jumuiya', 'Groups', 'General'];

  // Filter and search logic
  const filteredAnnouncements = announcements.filter(ann => {
    const matchesCategory = selectedCategory === 'ALL' || ann.category === selectedCategory;
    const matchesSearch = ann.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          ann.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          ann.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto bg-white min-h-screen">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-16 border-b border-slate-200 pb-10">
        <div>
          <div className="flex items-center gap-3 mb-3 text-slate-500 font-bold uppercase tracking-wider text-xs md:text-sm">
            <Megaphone className="w-5 h-5" style={{ color: colors.primary }} /> Announcements Board
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-800">
            Matangazo ya Jumapili
          </h1>
          <p className="text-slate-500 text-sm md:text-base mt-2 font-medium">
            Stay updated with weekly announcements and liturgical events made at St. Camillus Karuguru.
          </p>
        </div>

        {/* Bulletins Download Card */}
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

      {/* Filters and Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between mb-10">
        
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all border cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-slate-800 border-slate-800 text-white shadow-sm'
                  : 'bg-transparent border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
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

      {/* Announcements Content Grid */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* Main List */}
        <div className="lg:col-span-8 space-y-6">
          {filteredAnnouncements.length > 0 ? (
            filteredAnnouncements.map((ann, idx) => (
              <motion.div
                key={ann.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <GlassCard className="p-6 md:p-8 border-slate-200/50 bg-white/95 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
                    <div className="flex items-center gap-3">
                      <span 
                        className="text-[9px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider text-white"
                        style={{ backgroundColor: colors.primary }}
                      >
                        {ann.category}
                      </span>
                      <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> {ann.date}
                      </span>
                    </div>
                    
                    <div className="flex gap-2">
                      <button className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-colors">
                        <Share2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-xl md:text-2xl font-serif font-bold text-slate-800 mb-3 leading-snug">
                    {ann.title}
                  </h3>
                  
                  <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium mb-6">
                    {ann.content}
                  </p>

                  {ann.speaker && (
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      <span>Source: {ann.speaker}</span>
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
              <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">Try refining your search query or selecting a different announcement category filter.</p>
            </div>
          )}
        </div>

        {/* Sidebar Info & Archives */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Liturgical Note */}
          <div className="p-6 rounded-lg bg-slate-50 border border-slate-200/60 shadow-sm">
            <h4 className="font-serif font-bold text-lg text-slate-800 mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-500" /> Liturgical Calendar
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed font-semibold mb-4">
              Announcements are updated every Sunday morning following the 9:30 AM Eucharist. Submissions for announcements must be cleared with the Secretary by Friday evening.
            </p>
            <a 
              href="/schedule" 
              className="text-xs font-bold flex items-center gap-1 hover:underline cursor-pointer"
              style={{ color: colors.primary }}
            >
              View Liturgical Schedule <ArrowRight className="w-3.5 h-3.5 ml-1 inline" />
            </a>
          </div>

          {/* Bulletin Archives */}
          <div className="p-6 rounded-lg bg-white border border-slate-200/50 shadow-sm">
            <h4 className="font-serif font-bold text-lg text-slate-800 mb-4">Past Bulletins</h4>
            
            <div className="space-y-3">
              {[
                { date: 'Sunday, May 31, 2026', size: '1.2 MB' },
                { date: 'Sunday, May 24, 2026', size: '1.1 MB' },
                { date: 'Sunday, May 17, 2026', size: '1.4 MB' },
                { date: 'Sunday, May 10, 2026', size: '1.2 MB' }
              ].map((bulletin, idx) => (
                <div 
                  key={idx} 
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
