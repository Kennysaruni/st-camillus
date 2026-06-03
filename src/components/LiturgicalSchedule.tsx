import React from 'react';
import { motion } from 'framer-motion';
import { useLiturgicalTheme } from '../context/LiturgicalContext';
import { GlassCard } from './GlassCard';
import { Clock, Calendar, Mail, Phone, MapPin, Heart, HelpCircle } from 'lucide-react';

export const LiturgicalSchedule: React.FC = () => {
  const { colors } = useLiturgicalTheme();

  const sacraments = [
    {
      title: 'Sacrament of Reconciliation',
      subtitle: 'Confession & Penance',
      time: 'Sundays from 9:00 AM',
      location: 'St. Camillus Confessional Booth',
      desc: 'Administered every Sunday before the main Mass begins. Penitents are encouraged to arrive early at 9:00 AM to allow ample time.'
    },
    {
      title: 'Holy Baptism',
      subtitle: 'Christian Initiation',
      time: 'Classes every Saturday',
      location: 'PMC Hall / Altar Room',
      desc: 'Preparation classes are held every Saturday under our Catechist. Booking is done directly on Saturdays with required documents.'
    },
    {
      title: 'Holy Matrimony',
      subtitle: 'Catholic Marriage',
      time: 'Preparation classes on Saturdays',
      location: 'Parish Office / Saturday Classes',
      desc: 'Couples are required to give a notice of at least six (6) months. Enrolment is open every Saturday with the Catechist.'
    },
    {
      title: 'Catechism Classes',
      subtitle: 'Sacramental Preparation',
      time: 'Every Saturday',
      location: 'PMC Hall / Church Compound',
      desc: 'Covers preparation for First Holy Communion, Confirmation, Baptism, and Christian doctrine, facilitated by our Parish Catechist.'
    }
  ];

  return (
    <section id="schedule" className="py-24 px-6 relative overflow-hidden bg-white">
      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-4">Worship &amp; Sacraments</h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 mx-auto my-4 rounded-full"
            style={{ backgroundColor: colors.primary }}
          />
          <p className="text-slate-500 font-medium text-sm md:text-base">
            Join us in the celebration of the Eucharist and sacramental milestones of the Catholic faith.
          </p>
        </div>

        {/* Schedule Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Sunday Mass Card & Contact Info */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Mass Timing Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <GlassCard className="p-8 border-slate-200/60 bg-slate-50/50 shadow-md">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-6" style={{ backgroundColor: colors.primary }}>
                  <Clock className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-slate-800 mb-2">Sunday Eucharist</h3>
                <p className="text-xs text-amber-600 font-bold uppercase tracking-wider mb-6">The Heart of our Week</p>
                
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Mass Time</span>
                    <span className="text-lg font-bold text-slate-800">Every Sunday at 9:30 AM</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Liturgical Language</span>
                    <span className="text-sm font-semibold text-slate-700">English and Kiswahili</span>
                  </div>
                  <div className="pt-3 border-t border-slate-200/60">
                    <span className="text-xs font-semibold text-slate-500 block">Children's Liturgy is active during Mass</span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            {/* Contact Details Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <GlassCard className="p-8 border-slate-200/60 bg-white shadow-md">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-6 flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4" style={{ color: colors.primary }} /> Office &amp; Inquiry
                </h4>
                
                <div className="space-y-5">
                  <div className="flex gap-4 items-start">
                    <Phone className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-[10px] text-slate-400 font-bold uppercase">Call/WhatsApp</h5>
                      <p className="text-sm font-semibold text-slate-700">+254 708 200 111</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 items-start">
                    <Mail className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-[10px] text-slate-400 font-bold uppercase">Official Email</h5>
                      <p className="text-sm font-semibold text-slate-700 hover:underline">
                        <a href="mailto:stcamilluskaruguru@gmail.com">stcamilluskaruguru@gmail.com</a>
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-[10px] text-slate-400 font-bold uppercase">Physical Location</h5>
                      <p className="text-sm font-semibold text-slate-700 leading-relaxed">
                        Karuguru, Ruiru, next to Royal Brain School
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start border-t border-slate-100 pt-4">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0 mt-1" />
                    <div>
                      <h5 className="text-[10px] text-slate-400 font-bold uppercase">Canonical Order</h5>
                      <p className="text-xs font-medium text-slate-500 leading-relaxed">
                        Outstation of <strong>St. Peter's Catholic Parish, Kwihota</strong>
                      </p>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

          </div>

          {/* Sacraments list */}
          <div className="lg:col-span-8 grid md:grid-cols-2 gap-6">
            {sacraments.map((sac, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
              >
                <GlassCard className="p-6 h-full border-slate-200/50 bg-white/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-500 uppercase tracking-widest">
                        {sac.subtitle}
                      </span>
                      <Calendar className="w-4 h-4 text-slate-300" />
                    </div>
                    
                    <h4 className="text-xl font-serif font-bold text-slate-800 mb-2">{sac.title}</h4>
                    <p className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: colors.primary }}>
                      {sac.time}
                    </p>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium">
                      {sac.desc}
                    </p>
                  </div>
                  
                  <div className="pt-4 mt-4 border-t border-slate-100 text-[10px] text-slate-400 font-bold uppercase">
                    Location: {sac.location}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
