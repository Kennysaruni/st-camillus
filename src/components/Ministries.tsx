import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLiturgicalTheme } from '../context/LiturgicalContext';
import { GlassCard } from './GlassCard';
import { Users, Music, Heart, Sparkles, Smile, ShieldCheck, Home } from 'lucide-react';

import choirImg from '../assets/Choir.jpeg';
import cwaImg from '../assets/CWA.jpeg';
import cmaImg from '../assets/CMA1.jpeg';
import pmcImg from '../assets/PMC.jpeg';
import serversImg from '../assets/Alter Servers.jpeg';
import welfareImg from '../assets/Welfare.jpeg';
import mymImg from '../assets/MYM Current Group.jpeg';
import singlesImg from '../assets/Singles for Christ.jpeg';

interface MinistryGroup {
  id: string;
  name: string;
  count: string;
  icon: React.ReactNode;
  image: string;
  desc: string;
}

export const Ministries: React.FC = () => {
  const { colors } = useLiturgicalTheme();
  const [activeTab, setActiveTab] = useState('choir');

  const groups: MinistryGroup[] = [
    {
      id: 'choir',
      name: 'St. Michael the Archangel Choir',
      count: '35 Members',
      icon: <Music className="w-4 h-4" />,
      image: choirImg,
      desc: 'The musical heart of St. Camillus Catholic Church. The choir leads the congregation in worship through a vibrant blend of Swahili hymns, traditional Catholic music, and contemporary praise—bringing joy, reverence, and deep spiritual engagement to every Sunday Mass and parish celebration.'
    },
    {
      id: 'cwa',
      name: 'Catholic Women Association (CWA)',
      count: '66 Members',
      icon: <Heart className="w-4 h-4" />,
      image: cwaImg,
      desc: 'A pillar of faith, fellowship, and charity. The CWA unites women in prayer, mutual accompaniment, and active service. They play a primary role in nurturing family values, supporting parish projects, and advancing the spiritual formation of women in the community.'
    },
    {
      id: 'cma',
      name: 'Catholic Men Association (CMA)',
      count: '67 Members',
      icon: <ShieldCheck className="w-4 h-4" />,
      image: cmaImg,
      desc: 'Brings together the men of St. Camillus in a brotherhood of faith, accountability, and service. The CMA model Christian values in families and community life, actively contributing to church projects, land development, and mobilization of building resources.'
    },
    {
      id: 'pmc',
      name: 'Pontifical Missionary Children (PMC)',
      count: '120 Children',
      icon: <Smile className="w-4 h-4" />,
      image: pmcImg,
      desc: 'One of our largest and most vibrant groups. PMC forms children in the Catholic faith through Saturday catechism, mission awareness, joyful assemblies, and charity. A dedicated PMC Hall was built on the church grounds to serve this crucial ministry.'
    },
    {
      id: 'servers',
      name: 'Altar Servers',
      count: 'Active Ministry (26 Albs)',
      icon: <Sparkles className="w-4 h-4" />,
      image: serversImg,
      desc: 'Visible ministers at every Sunday liturgy, assisting the priest at the altar with reverence, focus, and devotion. Formed in the meaning of the sacraments, they represent youthful dedication to sacred worship.'
    },
    {
      id: 'welfare',
      name: 'Social Welfare Program',
      count: '100+ Members',
      icon: <Users className="w-4 h-4" />,
      image: welfareImg,
      desc: 'Living out the spirit of St. Camillus by bringing practical care and compassion to those in need. Drawn from all Jumuiyas, the welfare program provides financial, emotional, and social support to families during bereavement, illness, and periods of hardship.'
    },
    {
      id: 'mym',
      name: 'Missionary Youth Movement (MYM)',
      count: '35 Members',
      icon: <Users className="w-4 h-4" />,
      image: mymImg,
      desc: 'Empowers young people (including Youth Serving Christ / YSC - 23 members) to be active witnesses of the Gospel in schools, workplaces, and neighborhoods. Channels youth energy into mission outreaches, retreat weekends, and leadership development.'
    },
    {
      id: 'singles',
      name: 'Singles & Couples for Christ',
      count: '15 Singles / 20 Couples',
      icon: <Heart className="w-4 h-4" />,
      image: singlesImg,
      desc: 'Provides structured faith communities for unmarried parishioners and married couples. Focuses on vocational discernment, strengthening Christian marriages, shared scripture reflection, and mutual fellowship to build resilient Catholic families.'
    }
  ];

  const jumuiyas = [
    'St. Vincent De Paul', 'St. Augustine of Hippo', 'St. Ignatius of Loyola',
    'St. Leo the Great', 'St. John Vianney', 'St. Faustina (Kowalska)',
    'St. Jane Frances (de Chantal)', 'St. Rose of Lima', 'St. Ann & Joachim',
    'St. Ambrose of Milan', 'St. Bonaventure'
  ];

  const activeGroup = groups.find(g => g.id === activeTab) || groups[0];

  return (
    <section id="ministries" className="py-24 px-6 relative overflow-hidden bg-slate-50/50">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-4">Ministries &amp; Ecclesial Groups</h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 mx-auto my-4 rounded-full"
            style={{ backgroundColor: colors.primary }}
          />
          <p className="text-slate-500 font-medium text-sm md:text-base">
            Participate in the dynamic communal life of St. Camillus. Discover a group that aligns with your stage of life, talents, and vocational journey.
          </p>
        </div>

        {/* Interactive Group Showcase */}
        <div className="grid lg:grid-cols-12 gap-8 items-start mb-24">
          
          {/* Group Navigation Tabs */}
          <div className="lg:col-span-4 space-y-2 max-h-[500px] overflow-y-auto pr-2">
            {groups.map((group) => {
              const isSelected = activeTab === group.id;
              return (
                <button
                  key={group.id}
                  onClick={() => setActiveTab(group.id)}
                  className={`w-full text-left px-5 py-4 rounded-lg transition-all flex items-center justify-between border cursor-pointer ${
                    isSelected 
                      ? 'bg-white border-slate-200 shadow-md scale-[1.02]' 
                      : 'bg-transparent border-transparent hover:bg-white/50 text-slate-600'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div 
                      className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 border ${
                        isSelected ? 'text-white' : 'text-slate-400 bg-white border-slate-200'
                      }`}
                      style={isSelected ? { backgroundColor: colors.primary, borderColor: colors.primary } : {}}
                    >
                      {group.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-800">{group.name}</h4>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">{group.count}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Group Detail Card */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGroup.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-12 gap-6 p-6 rounded-lg bg-white border border-slate-200/60 shadow-lg"
              >
                {/* Info */}
                <div className="md:col-span-7 flex flex-col justify-between py-2">
                  <div>
                    <span 
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider text-white mb-4"
                      style={{ backgroundColor: colors.primary }}
                    >
                      {activeGroup.icon} Parish Ministry
                    </span>
                    <h3 className="text-2xl md:text-3xl font-serif font-bold text-slate-800 mb-2 leading-snug">
                      {activeGroup.name}
                    </h3>
                    <p className="text-xs text-amber-600 font-bold uppercase tracking-wider mb-6">
                      Membership: {activeGroup.count}
                    </p>
                    <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium">
                      {activeGroup.desc}
                    </p>
                  </div>
                  
                  <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">St. Camillus de Lellis</span>
                    <a href="/schedule" className="text-xs font-bold hover:underline" style={{ color: colors.primary }}>
                      Inquire / Join Ministry →
                    </a>
                  </div>
                </div>

                {/* Photo */}
                <div className="md:col-span-5 aspect-[4/5] rounded-lg overflow-hidden border border-slate-100 shadow-inner">
                  <img 
                    src={activeGroup.image} 
                    alt={activeGroup.name} 
                    className="w-full h-full object-cover" 
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Small Christian Communities (Jumuiyas) */}
        <div className="border-t border-slate-200/80 pt-16">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2 mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                <Home className="w-4 h-4" style={{ color: colors.primary }} /> Grassroots Cells of Faith
              </div>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-slate-800 mb-4">
                Small Christian Communities (Jumuiyas)
              </h3>
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-medium mb-6">
                Small Christian Communities are the foundational unit of Catholic life in Kenya. Neighbours gather weekly in homes to pray, read the Scriptures, support each other, and drive local evangelization. 
                <span className="block mt-3 text-slate-500 italic">At St. Camillus, our Jumuiyas grew from five founding communities to eleven active groups today. Meeting times can be confirmed with the LPC Secretary.</span>
              </p>
            </div>
            
            <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-3">
              {jumuiyas.map((jumuiya, idx) => (
                <div 
                  key={idx}
                  className="p-4 rounded-lg bg-white border border-slate-200/60 shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex items-center gap-3"
                >
                  <div 
                    className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-white font-bold text-xs"
                    style={{ backgroundColor: `${colors.primary}dd` }}
                  >
                    {idx + 1}
                  </div>
                  <span className="font-semibold text-slate-700 text-xs md:text-sm leading-tight">
                    {jumuiya}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
