import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLiturgicalTheme } from '../context/LiturgicalContext';
import { GlassCard } from './GlassCard';
import { Clock, Users, ArrowDown, ChevronRight } from 'lucide-react';

import hero1 from '../assets/Church Beginning.jpeg';
import hero2 from '../assets/Church beginning 1.jpeg';
import hero3 from '../assets/Church beginning 2.jpeg';

const HERO_IMAGES = [hero1, hero2, hero3];

export const Hero: React.FC = () => {
  const { colors } = useLiturgicalTheme();
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImgIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-16 px-6 overflow-hidden">
      {/* Background Image Carousel with elegant fade transition */}
      <div className="absolute inset-0 -z-20 bg-slate-100">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImgIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.25, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${HERO_IMAGES[currentImgIndex]})` }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF9F6]/80 via-[#FAF9F6]/20 to-[#FAF9F6]" />
      </div>
      
      <div className="text-center max-w-4xl mb-8 mt-8">
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs md:text-sm font-bold uppercase tracking-[0.25em] mb-4"
          style={{ color: colors.primary }}
        >
          Welcome to St. Camillus de Lellis Outstation, Karuguru
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 leading-tight tracking-tight text-slate-800"
        >
          Faith <span className="italic font-normal text-slate-600">in the heart</span> of Ruiru
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-sm md:text-base max-w-xl mx-auto text-slate-600 leading-relaxed font-medium"
        >
          "Commit your work to the Lord and your plans will be established." 
          <span className="block mt-1 font-serif italic text-slate-500 font-bold">— Proverbs 16:3</span>
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 90 }}
        className="w-full max-w-3xl animate-float z-10"
      >
        <GlassCard className="p-6 md:p-10 border-slate-200/50 !bg-white/80 backdrop-blur-3xl shadow-xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center border border-slate-200/80 rounded-md overflow-hidden mb-6 shadow-sm bg-white">
                <div className="px-3.5 py-1.5 text-[9px] font-bold uppercase tracking-widest text-white flex items-center gap-2" style={{ backgroundColor: colors.primary }}>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                  </span>
                  Liturgy
                </div>
                <div className="px-4 py-1.5 text-[9px] font-bold uppercase tracking-widest text-slate-500 bg-slate-50/50 border-l border-slate-200/60">
                  Next Mass: Sunday 09:30 AM
                </div>
              </div>
              
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-slate-800 mb-4 leading-tight">
                You are warmly invited to join our community.
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center">
                    <Clock className="w-4 h-4" style={{ color: colors.primary }} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Mass Time</p>
                    <p className="font-semibold text-slate-700">09:30 AM (Sundays)</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center">
                    <Users className="w-4 h-4" style={{ color: colors.primary }} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Animated By</p>
                    <p className="font-semibold text-slate-700">St. Michael the Archangel Choir</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <a 
                href="/schedule"
                className="w-full py-3.5 rounded-xl font-bold text-sm text-center tracking-wide text-white transition-all shadow-md hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-1"
                style={{ backgroundColor: colors.primary }}
              >
                Plan Your Visit <ChevronRight className="w-4 h-4" />
              </a>
              <a 
                href="/giving"
                className="w-full py-3.5 rounded-xl font-bold text-sm text-center tracking-wide text-slate-700 bg-white border border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center gap-1"
              >
                Support Our Sanctuary
              </a>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer"
        onClick={() => document.getElementById('leadership')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Discover our journey</span>
        <ArrowDown className="w-3.5 h-3.5 text-slate-400 animate-bounce" />
      </motion.div>
    </section>
  );
};
