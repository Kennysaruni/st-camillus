import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLiturgicalTheme } from '../context/LiturgicalContext';
import { GlassCard } from './GlassCard';

const milestones = [
  {
    year: '2018',
    title: 'A Vision Born',
    description: 'Members of St. Josephine Bakhita SCC recognized the need for a church as the new Eastern Bypass cut many off from worship centers.',
    image: 'https://images.unsplash.com/photo-1548625341-9c6f2e8251e6?auto=format&fit=crop&q=80&w=400'
  },
  {
    year: '2022',
    title: 'Outstation Approval',
    description: 'Rev. Fr. Julius Morara approved the creation of a new outstation. An interim committee was formed from founding SCCs.',
    image: 'https://images.unsplash.com/photo-1501705388883-4ed8a543392c?auto=format&fit=crop&q=80&w=400'
  },
  {
    year: '2023',
    title: 'Consecration',
    description: 'Officially consecrated and received approval from the Archdiocese of Nairobi. First Sunday Mass was celebrated on Feb 19th.',
    image: 'https://images.unsplash.com/photo-1444021570216-29cc72659178?auto=format&fit=crop&q=80&w=400'
  },
  {
    year: '2026',
    title: 'Strategic Horizon',
    description: 'Launching the Strategic Plan 2026-2031, focusing on faith deepening, land development, and community governance.',
    image: 'https://images.unsplash.com/photo-1529070538603-d2053bd2457c?auto=format&fit=crop&q=80&w=400'
  }
];

export const History: React.FC = () => {
  const { colors } = useLiturgicalTheme();
  
  return (
    <section id="history" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto mb-20 text-center">
        <h2 className="text-5xl font-serif font-bold mb-4 italic">Our Sacred Story</h2>
        <p className="opacity-50 max-w-xl mx-auto">From a humble gathering of neighbors to a consecrated beacon of faith in Karuguru.</p>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Center Line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block" />

        {milestones.map((ms, index) => (
          <MilestoneItem key={ms.year} ms={ms} index={index} primaryColor={colors.primary} />
        ))}
      </div>
    </section>
  );
};

const MilestoneItem = ({ ms, index, primaryColor }: { ms: any; index: number; primaryColor: string }) => {
  const isEven = index % 2 === 0;

  return (
    <div className={`relative flex flex-col md:flex-row items-center gap-8 mb-16 md:mb-32 ${isEven ? 'md:flex-row-reverse' : ''}`}>
      {/* Node */}
      <div className="absolute left-1/2 top-0 w-10 h-10 rounded-full glass-card border-white/20 -translate-x-1/2 z-20 hidden md:flex items-center justify-center p-2">
         <div className="w-full h-full rounded-full transition-colors duration-1000" style={{ backgroundColor: primaryColor }} />
      </div>

      <div className="flex-1 w-full md:w-auto">
        <GlassCard className="p-8 border-white/5" hoverEffect glowOnHover>
          <span className="text-4xl font-serif italic mb-2 block opacity-40">{ms.year}</span>
          <h4 className="text-2xl font-bold mb-4">{ms.title}</h4>
          <p className="text-sm opacity-60 leading-relaxed">{ms.description}</p>
        </GlassCard>
      </div>

      <div className="flex-1 w-full md:w-auto overflow-hidden rounded-2xl glass-card aspect-video relative">
        <img src={ms.image} alt={ms.title} className="w-full h-full object-cover opacity-30 group-hover:scale-110 transition-transform duration-700 grayscale hover:grayscale-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>
    </div>
  );
};
