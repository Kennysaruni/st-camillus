import React, { useState } from 'react';
import { Home } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SectionHeader } from '../components/SectionHeader';
import { useLiturgicalTheme } from '../context/LiturgicalContext';
import { JUMUIYAS, MINISTRY_GROUPS } from '../data/ministries';

export const MinistriesPage: React.FC = () => {
  const { colors } = useLiturgicalTheme();
  const [activeTab, setActiveTab] = useState(MINISTRY_GROUPS[0].id);

  const activeGroup = MINISTRY_GROUPS.find((group) => group.id === activeTab) ?? MINISTRY_GROUPS[0];
  const ActiveIcon = activeGroup.icon;

  return (
    <section id="ministries" className="py-24 px-6 relative overflow-hidden bg-slate-50/50">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Ministries & Ecclesial Groups"
          subtitle="Participate in the dynamic communal life of St. Camillus. Discover a group that aligns with your stage of life, talents, and vocational journey."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start mb-24">
          <div className="lg:col-span-4 space-y-2 max-h-[500px] overflow-y-auto pr-2">
            {MINISTRY_GROUPS.map((group) => {
              const isSelected = activeTab === group.id;
              const GroupIcon = group.icon;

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
                      style={
                        isSelected
                          ? { backgroundColor: colors.primary, borderColor: colors.primary }
                          : undefined
                      }
                    >
                      <GroupIcon className="w-4 h-4" />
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
                <div className="md:col-span-7 flex flex-col justify-between py-2">
                  <div>
                    <span
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider text-white mb-4"
                      style={{ backgroundColor: colors.primary }}
                    >
                      <ActiveIcon className="w-4 h-4" /> Parish Ministry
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
                    <span className="text-[10px] text-slate-400 font-bold uppercase">
                      St. Camillus de Lellis
                    </span>
                    <a
                      href="/schedule"
                      className="text-xs font-bold hover:underline"
                      style={{ color: colors.primary }}
                    >
                      Inquire / Join Ministry →
                    </a>
                  </div>
                </div>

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

        <div className="border-t border-slate-200/80 pt-16">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2 mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                <Home className="w-4 h-4" style={{ color: colors.primary }} /> Grassroots Cells of
                Faith
              </div>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-slate-800 mb-4">
                Small Christian Communities (Jumuiyas)
              </h3>
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-medium mb-6">
                Small Christian Communities are the foundational unit of Catholic life in Kenya.
                Neighbours gather weekly in homes to pray, read the Scriptures, support each other,
                and drive local evangelization.
                <span className="block mt-3 text-slate-500 italic">
                  At St. Camillus, our Jumuiyas grew from five founding communities to eleven active
                  groups today. Meeting times can be confirmed with the LPC Secretary.
                </span>
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-3">
              {JUMUIYAS.map((jumuiya, index) => (
                <div
                  key={jumuiya}
                  className="p-4 rounded-lg bg-white border border-slate-200/60 shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex items-center gap-3"
                >
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-white font-bold text-xs"
                    style={{ backgroundColor: `${colors.primary}dd` }}
                  >
                    {index + 1}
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
