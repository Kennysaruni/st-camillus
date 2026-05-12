import React from 'react';
import { motion } from 'framer-motion';
import { useLiturgicalTheme } from '../context/LiturgicalContext';
import { GlassCard } from './GlassCard';
import { Clock, Users, ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const { colors } = useLiturgicalTheme();

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 px-6 overflow-hidden">
      {/* Hero Image / Video Container (Simulated with blurred color block for context) */}
      <div className="absolute inset-0 -z-20 opacity-20 bg-[url('https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&q=80')] bg-cover bg-center" />
      
      <div className="text-center max-w-4xl mb-12">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm font-bold uppercase tracking-[0.3em] mb-4"
          style={{ color: colors.primary }}
        >
          Welcome to St. Camillus de Lellis
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-6xl md:text-8xl font-serif font-bold mb-8 leading-tight tracking-tight"
        >
          Faith <span className="italic font-normal">in the heart</span> of Ruiru
        </motion.h1>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
        className="w-full max-w-3xl animate-float"
      >
        <GlassCard className="p-8 md:p-12 border-white/20 !bg-white/[0.07] backdrop-blur-3xl shadow-glow">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 mb-6 pulse-glow">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Next Sunday Mass</span>
              </div>
              
              <h3 className="text-3xl font-serif font-bold mb-4">You are invited to join our community.</h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl glass-card flex items-center justify-center" style={{ borderColor: `${colors.primary}33` }}>
                    <Clock className="w-5 h-5" style={{ color: colors.primary }} />
                  </div>
                  <div>
                    <p className="text-xs opacity-50 font-bold uppercase">Mass Times</p>
                    <p className="font-medium">07:30 AM & 09:30 AM</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl glass-card flex items-center justify-center" style={{ borderColor: `${colors.primary}33` }}>
                    <Users className="w-5 h-5" style={{ color: colors.primary }} />
                  </div>
                  <div>
                    <p className="text-xs opacity-50 font-bold uppercase">Animated By</p>
                    <p className="font-medium text-lg" style={{ color: colors.primary }}>St. Cecilia Choir</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button className="w-full py-4 glass-card bg-white text-black font-bold text-lg hover:scale-[1.02] active:scale-95 transition-all">
                Plan Your Visit
              </button>
              <button className="w-full py-4 glass-card text-white font-bold text-lg border-white/10 hover:bg-white/5 transition-colors">
                View Bulletin
              </button>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
      >
        <span className="text-[10px] font-bold uppercase tracking-widest">Discover our journey</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </motion.div>
    </section>
  );
};
