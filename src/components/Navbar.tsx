import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLiturgicalTheme, LiturgicalSeason } from '../context/LiturgicalContext';
import { Church, Menu, X, ChevronRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { season, setSeason, colors } = useLiturgicalTheme();
  const { scrollY } = useScroll();
  
  const navOpacity = useTransform(scrollY, [0, 100], [0.8, 1]);
  const navScale = useTransform(scrollY, [0, 100], [1, 0.95]);

  const seasons: { label: string; value: LiturgicalSeason }[] = [
    { label: 'Ordinary', value: 'ORDINARY_TIME' },
    { label: 'Lent', value: 'LENT_ADVENT' },
    { label: 'Easter', value: 'EASTER_CHRISTMAS' },
    { label: 'Feast', value: 'FEAST_DAYS' },
  ];

  return (
    <motion.nav
      style={{ opacity: navOpacity, scale: navScale }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl"
    >
      <div className="glass-pill px-6 py-3 flex items-center justify-between shadow-2xl">
        <div className="flex items-center gap-2">
          <Church className="w-6 h-6" style={{ color: colors.primary }} />
          <span className="font-serif font-bold text-lg hidden sm:block tracking-tight">
            St. Camillus <span className="text-sm font-sans font-normal opacity-70">Karuguru</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#history" className="text-sm font-medium hover:text-white/70 transition-colors">History</a>
          <a href="#mass" className="text-sm font-medium hover:text-white/70 transition-colors">Mass</a>
          <a href="#matangazo" className="text-sm font-medium hover:text-white/70 transition-colors">Matangazo</a>
          
          <div className="flex items-center bg-black/20 rounded-full p-1 gap-1">
            {seasons.map((s) => (
              <button
                key={s.value}
                onClick={() => setSeason(s.value)}
                className={`text-[10px] px-2 py-1 rounded-full transition-all ${
                  season === s.value 
                    ? 'bg-white text-black shadow-lg scale-105' 
                    : 'text-white/50 hover:text-white'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <button className="bg-white text-black px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-1 hover:scale-105 transition-transform">
          New Here? <ChevronRight className="w-4 h-4" />
        </button>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-20 left-0 w-full glass-card p-6 flex flex-col gap-4 md:hidden"
        >
          <a href="#history" onClick={() => setIsOpen(false)} className="text-lg font-medium">History</a>
          <a href="#mass" onClick={() => setIsOpen(false)} className="text-lg font-medium">Mass</a>
          <a href="#matangazo" onClick={() => setIsOpen(false)} className="text-lg font-medium">Matangazo</a>
          <hr className="border-white/10" />
          <p className="text-xs uppercase tracking-widest opacity-50 font-bold">Liturgical Season</p>
          <div className="flex flex-wrap gap-2">
            {seasons.map((s) => (
              <button
                key={s.value}
                onClick={() => {
                  setSeason(s.value);
                  setIsOpen(false);
                }}
                className={`text-xs px-3 py-2 rounded-full border border-white/20 transition-all ${
                  season === s.value ? 'bg-white text-black' : 'text-white/70 shadow-sm'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};
