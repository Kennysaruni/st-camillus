import React from 'react';
import { Award, Heart, MessageSquare, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import priestImg from '../assets/Rev Fr Reuben.jpeg';
import { GlassCard } from '../components/GlassCard';
import { SectionHeader } from '../components/SectionHeader';
import { useLiturgicalTheme } from '../context/LiturgicalContext';

interface CommitteeMember {
  name: string;
  role: string;
  desc: string;
}

const EXECUTIVE_COMMITTEE: CommitteeMember[] = [
  {
    name: 'Mr. Augustus Kiteme',
    role: 'Moderator',
    desc: 'Overall strategic lay leadership, LPC Moderator, Parish Priest interface',
  },
  {
    name: 'Mr. Francis Mutugi',
    role: 'Vice-Moderator',
    desc: 'Assists and deputizes, project oversight, program coordination',
  },
  {
    name: 'Ms. Sarah Kamaru',
    role: 'Secretary',
    desc: 'Official documentation, meeting minutes, member registers',
  },
  {
    name: 'Mr. Raphael Muchiri',
    role: 'Vice-Secretary',
    desc: 'Assists and deputizes in record keeping, Jumuiya correspondence',
  },
  {
    name: 'Mr. Eutychus Muthinji',
    role: 'Treasurer',
    desc: 'Financial administration, contributions tracking, budgeting',
  },
];

export const LeadershipPage: React.FC = () => {
  const { colors } = useLiturgicalTheme();

  return (
    <section id="leadership" className="py-24 px-6 relative overflow-hidden bg-slate-50/50">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Shepherds & Lay Leadership"
          subtitle="Guided by the pastoral charism of the Camillian Fathers and led in action by our elected Local Pastoral Council Executive."
          animateTitle
          marginBottomClass="mb-20"
        />

        <div className="grid lg:grid-cols-12 gap-12 items-start mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative group w-full max-w-sm aspect-[3/4] rounded-lg overflow-hidden shadow-xl border-4 border-white mb-6">
              <img
                src={priestImg}
                alt="Rev. Fr. Reuben Njagi (MI)"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                <p className="text-xs uppercase tracking-widest text-amber-400 font-bold mb-1">
                  Outstation Priest
                </p>
                <h3 className="text-2xl font-serif font-bold">Rev. Fr. Reuben Njagi</h3>
                <p className="text-xs opacity-75 font-semibold">
                  Order of Clerks Regular, Ministers to the Sick (MI)
                </p>
              </div>
            </div>

            <GlassCard className="w-full max-w-sm p-5 border-slate-200/50 bg-white/80">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-red-600" /> The Camillian Charism
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                St. Camillus de Lellis established the Camillians in 1582, adopting the{' '}
                <strong className="text-red-600">Red Cross</strong> as a badge of radical service.
                Today, Fr. Reuben carries this legacy of pastoral care and sacraments to Karuguru.
              </p>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-wider">
              <MessageSquare className="w-4 h-4" style={{ color: colors.primary }} /> Message from
              the Parish Priest
            </div>

            <h3 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 leading-tight">
              "Welcome to St. Camillus, a family of faith, hope, and service."
            </h3>

            <div className="space-y-4 text-slate-600 leading-relaxed font-medium text-sm md:text-base">
              <p>
                "It is a joy to welcome you here—whether you are a long-standing member of our
                community, a newcomer finding your way, or simply a visitor seeking a moment of
                grace. Our doors are always open."
              </p>
              <p>
                "Our Church takes its name and its spirit from St. Camillus de Lellis, a man who
                found God not in grand gestures but in the quiet act of caring for those who
                suffered. He calls us, too, to see the face of Christ in every person we meet
                especially the sick, the poor, and the lonely."
              </p>
              <p>
                "We are a young Church, but we are a Church full of life and full of hope. We have
                celebrated over 100 Masses, baptised new Christians, welcomed couples into the
                sacrament of Marriage, and watched our Jumuiyas grow in number and in faith. We have
                built a place of worship from the ground up—and we are not finished yet."
              </p>
              <p>
                "As we move into the years ahead, guided by our Strategic Plan 2026–2031, I invite
                you to join us in this journey. Come and pray with us. Come and be nourished by the
                sacraments. Come and be part of a family. May St. Camillus intercede for you and
                for all those you love. God bless you."
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 border border-slate-200">
                <span className="font-bold text-sm" style={{ color: colors.primary }}>
                  MI
                </span>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm">Rev. Fr. Reuben Njagi (MI)</p>
                <p className="text-xs text-slate-400 font-semibold">
                  Parish Priest, St. Peter's Kwihota Parish &amp; St. Camillus Karuguru
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mt-16 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between p-8 md:p-10 rounded-3xl bg-slate-800 text-white shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-8 translate-x-8" />
            <div className="relative">
              <Award className="w-8 h-8 text-amber-400 mb-6" />
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Message from the LPC Moderator
              </p>
              <h3 className="text-2xl font-serif font-bold italic mb-6 leading-relaxed">
                "Our achievements are the fruits of your prayers, your generosity, and your
                commitment to this Church family."
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-6 font-medium">
                "Since our consecration in 2023, we have walked together. We went from 40 families to
                over 200, constructed our building, bought land, and established our roadmap through
                2031. I call upon every family, Jumuiya, and group to walk together in unity,
                prayer, and action. Our best chapters are still ahead."
              </p>
            </div>

            <div className="flex items-center gap-3 border-t border-slate-700/60 pt-6">
              <div>
                <p className="font-bold text-slate-100 text-sm">Mr. Augustus Kiteme</p>
                <p className="text-xs text-slate-400 font-semibold">
                  Moderator, St. Camillus Catholic Church
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-col justify-between"
          >
            <GlassCard className="p-8 md:p-10 border-slate-200/50 bg-white/80 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-serif font-bold text-slate-800 mb-2 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5" style={{ color: colors.primary }} /> Church
                  Executive Committee (ExCo)
                </h3>
                <p className="text-slate-500 text-xs font-medium mb-6">
                  Elected on 22nd March 2026 for a three-year term, working in transparency to serve
                  the parish administration.
                </p>

                <div className="space-y-4">
                  {EXECUTIVE_COMMITTEE.map((member, index) => (
                    <div
                      key={member.name}
                      className="flex gap-4 items-start border-b border-slate-100 pb-3 last:border-0 last:pb-0"
                    >
                      <div
                        className="w-7 h-7 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 text-[10px] font-bold"
                        style={{ color: colors.primary }}
                      >
                        {index + 1}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-baseline gap-1.5">
                          <h4 className="font-bold text-slate-800 text-sm">{member.name}</h4>
                          <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-500">
                            {member.role}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5 leading-relaxed font-semibold">
                          {member.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
