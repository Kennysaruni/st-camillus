import React from 'react';
import { Compass, ArrowLeft, Calendar, BookOpen } from 'lucide-react';
import { useLiturgicalTheme } from '../context/LiturgicalContext';
import { GlassCard } from './GlassCard';

export const NotFound: React.FC = () => {
  const { colors } = useLiturgicalTheme();

  return (
    <section className="py-24 px-6 max-w-xl mx-auto min-h-[75vh] flex items-center justify-center bg-white">
      <GlassCard className="p-8 md:p-12 border-slate-200/60 bg-slate-50/50 shadow-lg text-center relative overflow-hidden w-full">
        {/* Decorative ambient background shape */}
        <div 
          className="absolute top-0 left-0 w-full h-[3px]" 
          style={{ backgroundColor: colors.primary }} 
        />
        <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full translate-x-8 -translate-y-8" />
        
        {/* Lost / Compass Icon */}
        <div 
          className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-inner"
          style={{ backgroundColor: `${colors.primary}12`, color: colors.primary }}
        >
          <Compass className="w-8 h-8 animate-pulse" />
        </div>

        {/* 404 Header */}
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-2">Error 404</span>
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 mb-4 leading-tight">
          Sanctuary Path Not Found
        </h1>
        
        <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-semibold mb-8 max-w-sm mx-auto">
          The page you are looking for has been moved, renamed, or does not exist. Let us guide you back to the sanctuary of our community.
        </p>

        {/* Scripture Quote Box */}
        <div className="p-5 rounded-xl bg-white border border-slate-200/50 mb-8 italic text-slate-600 font-serif text-sm relative shadow-inner">
          <p className="mb-2">"Seek and you will find; knock and the door will be opened to you."</p>
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-sans block">— Matthew 7:7</span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <a 
            href="/"
            className="w-full sm:w-auto px-5 py-3 rounded-lg text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            style={{ backgroundColor: colors.primary }}
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Return Home
          </a>
          
          <a 
            href="/schedule"
            className="w-full sm:w-auto px-5 py-3 rounded-lg text-xs font-bold uppercase tracking-wider text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 hover:text-slate-800 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" /> Mass Schedule
          </a>
        </div>
      </GlassCard>
    </section>
  );
};
