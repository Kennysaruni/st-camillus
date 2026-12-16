import React from 'react';
import {
  CheckCircle2,
  Landmark,
  ShieldAlert,
  Target,
  TrendingUp,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { motion } from 'motion/react';
import { GlassCard } from '../components/GlassCard';
import { SectionHeader } from '../components/SectionHeader';
import { useLiturgicalTheme } from '../context/LiturgicalContext';

type ProjectStatus = 'completed' | 'ongoing' | 'upcoming';

interface KeyResultArea {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  desc: string;
}

interface PriorityProject {
  title: string;
  status: ProjectStatus;
}

const KRA_LIST: KeyResultArea[] = [
  {
    id: 'KRA 1',
    title: 'Evangelization & Service',
    subtitle: 'Faith, Sacraments & Care',
    icon: Target,
    desc: 'Deepening spiritual life, enhancing sacramental participation, and extending service to the sick and vulnerable in the spirit of St. Camillus de Lellis.',
  },
  {
    id: 'KRA 2',
    title: 'Land & Development',
    subtitle: 'Sanctuary Construction',
    icon: Landmark,
    desc: 'Acquiring at least 1.25 additional acres of adjacent land, constructing a permanent cathedral, perimeter wall, drainage, and completing the PMC Hall.',
  },
  {
    id: 'KRA 3',
    title: 'Good Governance',
    subtitle: 'Ecclesial Governance & Unity',
    icon: CheckCircle2,
    desc: 'Strengthening the Local Pastoral Council and Executive structures, building community coexistence, and fostering link with the Archdiocese of Nairobi.',
  },
  {
    id: 'KRA 4',
    title: 'Financial Sustainability',
    subtitle: 'Diversification & Tech',
    icon: TrendingUp,
    desc: 'Diversifying parish revenues, establishing a digital presence (this website), and integrating management software into church administration.',
  },
  {
    id: 'KRA 5',
    title: 'Asset Safeguarding',
    subtitle: 'Security & Documentation',
    icon: ShieldAlert,
    desc: 'Securing land titles, protecting parish equipment, liturgical vestments, and digitizing files for future outstation generations.',
  },
];

const PRIORITY_PROJECTS: PriorityProject[] = [
  { title: 'Launch of Parish Website (This Project)', status: 'completed' },
  { title: 'PMC Hall Completion & Interior Fitout', status: 'completed' },
  { title: 'Strategic Plan 2026–2031 Launch & Dissemination', status: 'ongoing' },
  { title: 'Compound Drainage System (Water protection)', status: 'ongoing' },
  { title: 'Perimeter Wall Construction (Security boundaries)', status: 'ongoing' },
  { title: 'Church Floor Tiling & Interior Painting', status: 'upcoming' },
  { title: 'Adjacent Land Purchase (1.25 acres target)', status: 'upcoming' },
  { title: 'Archdiocese Obligations Settlement (KShs 2.3M balance)', status: 'upcoming' },
  { title: 'CCTV Installation & Compound Cameras', status: 'upcoming' },
  { title: 'Priest Toilet Facilities & Additional Pews', status: 'upcoming' },
];

const PROJECT_STATUS_META: Record<
  ProjectStatus,
  { badge: string; badgeClass: string; dotClass: string }
> = {
  completed: {
    badge: 'Done',
    badgeClass: 'bg-emerald-50 text-emerald-600 border border-emerald-100',
    dotClass: 'bg-emerald-500',
  },
  ongoing: {
    badge: 'In Progress',
    badgeClass: 'bg-blue-50 text-blue-600 border border-blue-100',
    dotClass: 'bg-blue-500',
  },
  upcoming: {
    badge: 'Upcoming',
    badgeClass: 'bg-slate-100 text-slate-400',
    dotClass: 'bg-slate-400',
  },
};

export const StrategicPlanPage: React.FC = () => {
  const { colors } = useLiturgicalTheme();

  return (
    <section id="strategic" className="py-24 px-6 relative overflow-hidden bg-white">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Strategic Plan 2026–2031"
          subtitle="Approved on 27th July 2025, our five-year blueprint charts our pastoral directions, numerical growth, and structural milestones."
          marginBottomClass="mb-20"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-20 items-stretch">
          {KRA_LIST.map((kra, index) => {
            const Icon = kra.icon;
            return (
              <motion.div
                key={kra.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex flex-col"
              >
                <GlassCard className="p-5 h-full border-slate-200/50 bg-slate-50/50 hover:bg-white shadow-sm flex flex-col justify-between">
                  <div>
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-white mb-4"
                      style={{ backgroundColor: colors.primary }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">
                      {kra.id}
                    </span>
                    <h4 className="font-serif font-bold text-base text-slate-800 leading-snug mb-1">
                      {kra.title}
                    </h4>
                    <p className="text-[9px] uppercase tracking-wider font-bold text-amber-600 mb-4">
                      {kra.subtitle}
                    </p>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">
                    {kra.desc}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7">
            <GlassCard className="p-6 md:p-8 border-slate-200/60 bg-white shadow-md">
              <h3 className="text-2xl font-serif font-bold text-slate-800 mb-2 flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-500" /> Immediate Priority Projects
              </h3>
              <p className="text-slate-500 text-xs font-semibold mb-6">
                Active and upcoming development projects championed by Moderator Augustus Kiteme and
                the LPC ExCo.
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                {PRIORITY_PROJECTS.map((project) => {
                  const statusMeta = PROJECT_STATUS_META[project.status];
                  return (
                    <div
                      key={project.title}
                      className="p-3 rounded-xl border border-slate-100 bg-slate-50/50 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full shrink-0 ${statusMeta.dotClass}`} />
                        <span className="font-semibold text-slate-700 leading-tight">
                          {project.title}
                        </span>
                      </div>
                      <span
                        className={`text-[8px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full shrink-0 ${statusMeta.badgeClass}`}
                      >
                        {statusMeta.badge}
                      </span>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="p-8 md:p-10 rounded-3xl bg-slate-800 text-white shadow-xl flex flex-col justify-between h-full relative overflow-hidden">
              <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/5 rounded-full translate-x-12 translate-y-12" />
              <div className="relative">
                <Landmark className="w-8 h-8 text-amber-400 mb-6" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Long-Term Aspiration
                </h4>
                <h3 className="text-3xl font-serif font-bold mb-4 leading-tight">
                  A Cathedral for Karuguru
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed font-medium mb-6">
                  "Our ultimate physical dream is the construction of a permanent, full-scale
                  cathedral—a house of God worthy of Karuguru. We also work toward the natural
                  progression of St. Camillus from a parish outstation of Kwihota to a fully
                  independent Parish under the Archdiocese of Nairobi."
                </p>
              </div>

              <div className="border-t border-slate-700/60 pt-6">
                <p className="text-xs italic text-slate-400 leading-relaxed font-semibold">
                  "Every family that contributes, every catechism student, every choir member, is a
                  living brick in this cathedral."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
