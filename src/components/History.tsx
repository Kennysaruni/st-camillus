import React from 'react';
import { motion } from 'framer-motion';
import { useLiturgicalTheme } from '../context/LiturgicalContext';
import { GlassCard } from './GlassCard';
import { BookOpen } from 'lucide-react';

import histImg1 from '../assets/Church Beginning.jpeg';
import histImg2 from '../assets/Church beginning 1.jpeg';
import histImg3 from '../assets/Church beginning 2.jpeg';
import histImg4 from '../assets/WhatsApp Image 2026-05-24 at 08.03.47 (1).jpeg';

const milestones = [
  {
    year: '2018',
    title: 'A Vision Born in Karuguru',
    description: 'Members of St. Josephine Bakhita Small Christian Community (SCC) worshipping under St. Mark Outstation recognized that the new Eastern Bypass cut families off from worship. Moved by catechism needs, they envisioned a new community and began laying the groundwork alongside St. Augustine SCC.',
    image: histImg1
  },
  {
    year: '2022',
    title: 'Outstation Approval & Land lease',
    description: 'Parish Priest Rev. Fr. Julius Morara approved the outstation. On 30th December 2022, Rev. Fr. Dr. Raphael Wanjau secured two leased land parcels (Ruiru Kiu Block 2/4512 and 2/4513) to give the community a physical home. Seven founding Jumuiyas were established.',
    image: histImg2
  },
  {
    year: '2023',
    title: 'Consecration & Consecrated Growth',
    description: 'Consecrated on 18th February 2023, the Outstation celebrated its historic first Sunday Mass on 19th February 2023. Elections in March established the first Local Pastoral Council under Moderator Alfred Oseko Nyanchoka. Construction of the altar, sacristy, and PMC Hall began.',
    image: histImg3
  },
  {
    year: '2026',
    title: 'New Leadership & Strategic Horizon',
    description: 'Under Moderator Augustus Kiteme and a newly elected LPC (March 2026), the church launched the Strategic Plan 2026-2031, targeting adjacent land purchase, cathedral building, compound drainage, and digital integration. Today, the congregation includes 200+ families and 11 Jumuiyas.',
    image: histImg4
  }
];

export const History: React.FC = () => {
  const { colors } = useLiturgicalTheme();
  
  return (
    <section id="history" className="py-24 px-6 relative overflow-hidden bg-white">
      {/* Subtle decorative elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      
      <div className="max-w-7xl mx-auto mb-20 text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-slate-800">Our Sacred Story</h2>
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-16 h-1 mx-auto my-4 rounded-full"
          style={{ backgroundColor: colors.primary }}
        />
        <p className="text-slate-500 max-w-xl mx-auto font-medium text-sm md:text-base">
          From a simple act of faith in 2018 to a consecrated outstation beacon of compassion and growth.
        </p>
      </div>

      <div className="relative max-w-5xl mx-auto">
        {/* Center Line */}
        <div 
          className="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 hidden md:block" 
          style={{ 
            background: `linear-gradient(to bottom, ${colors.primary}33 0%, ${colors.primary} 50%, ${colors.primary}33 100%)` 
          }}
        />

        <div className="space-y-16 md:space-y-24">
          {milestones.map((ms, index) => (
            <MilestoneItem key={ms.year} ms={ms} index={index} primaryColor={colors.primary} />
          ))}
        </div>
      </div>
    </section>
  );
};

const MilestoneItem: React.FC<{ ms: any; index: number; primaryColor: string }> = ({ ms, index, primaryColor }) => {
  const isEven = index % 2 === 0;

  return (
    <div className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-16 ${isEven ? 'md:flex-row-reverse' : ''}`}>
      {/* Node indicator */}
      <div className="absolute left-1/2 top-1/2 w-10 h-10 rounded-full bg-[#FAF9F6] border border-slate-200 -translate-y-1/2 -translate-x-1/2 z-20 hidden md:flex items-center justify-center shadow-md">
         <div className="w-5 h-5 rounded-full transition-colors duration-1000 flex items-center justify-center text-white" style={{ backgroundColor: primaryColor }}>
           <BookOpen className="w-2.5 h-2.5" />
         </div>
      </div>

      {/* Text Card */}
      <motion.div 
        initial={{ opacity: 0, x: isEven ? 40 : -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="flex-1 w-full"
      >
        <GlassCard className="p-6 md:p-8 border-slate-200/50 bg-white/90 shadow-md" hoverEffect>
          <span className="text-3xl md:text-4xl font-serif italic mb-2 block font-bold" style={{ color: primaryColor }}>{ms.year}</span>
          <h4 className="text-xl md:text-2xl font-bold text-slate-800 mb-4">{ms.title}</h4>
          <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium">{ms.description}</p>
        </GlassCard>
      </motion.div>

      {/* Image Block */}
      <motion.div 
        initial={{ opacity: 0, x: isEven ? -40 : 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="flex-1 w-full overflow-hidden rounded-lg border border-slate-200/60 shadow-md aspect-video relative group"
      >
        <img 
          src={ms.image} 
          alt={ms.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
      </motion.div>
    </div>
  );
};
