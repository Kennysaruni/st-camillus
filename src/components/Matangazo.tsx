import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from './GlassCard';
import { useLiturgicalTheme } from '../context/LiturgicalContext';
import { Megaphone, Calendar, Users, Building, ShieldCheck } from 'lucide-react';

const announcements = [
  {
    category: 'YOUTH',
    title: 'Missionary Youth Weekend',
    description: 'A spiritual retreat for young leaders in Karuguru.',
    icon: <Users className="w-5 h-5" />,
    size: 'col-span-1 md:col-span-2'
  },
  {
    category: 'PARISH NEWS',
    title: 'Strategic Plan Launch',
    description: 'Unveiling our vision for 2026-2031.',
    icon: <Calendar className="w-5 h-5" />,
    size: 'col-span-1'
  },
  {
    category: 'DEVELOPMENT',
    title: 'PMC Hall Completion',
    description: 'We are in the final stages of the fit-out process.',
    icon: <Building className="w-5 h-5" />,
    size: 'col-span-1'
  },
  {
    category: 'SAFEGUARDING',
    title: 'Land Title Update',
    description: 'Transparency and security of our church assets.',
    icon: <ShieldCheck className="w-5 h-5" />,
    size: 'col-span-1 md:col-span-2'
  }
];

export const Matangazo: React.FC = () => {
  const { colors } = useLiturgicalTheme();

  return (
    <section id="matangazo" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-12">
        <Megaphone className="w-8 h-8" style={{ color: colors.primary }} />
        <h2 className="text-4xl font-serif font-bold tracking-tight">Matangazo <span className="text-xl font-sans opacity-50 font-normal">/ Parish News</span></h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {announcements.map((item, index) => (
          <GlassCard 
            key={index} 
            className={item.size}
            hoverEffect
            glowOnHover
          >
            <div className="flex flex-col h-full justify-between gap-6">
              <div className="flex items-start justify-between">
                <span className="text-[10px] font-bold px-3 py-1 rounded-full border border-white/10 bg-white/5 uppercase tracking-widest">
                  {item.category}
                </span>
                <div className="p-2 rounded-xl glass-card bg-white/5">
                  {item.icon}
                </div>
              </div>
              <div>
                <h4 className="text-2xl font-serif font-bold mb-2">{item.title}</h4>
                <p className="text-sm opacity-60 leading-relaxed">{item.description}</p>
              </div>
              <button className="text-xs font-bold flex items-center gap-2 group-hover:gap-3 transition-all" style={{ color: colors.primary }}>
                Read More <span>→</span>
              </button>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
};
