import React from 'react';
import { Church, ShieldCheck, Heart, Mail, Phone, MapPin } from 'lucide-react';
import { useLiturgicalTheme } from '../context/LiturgicalContext';

export const Footer: React.FC = () => {
  const { colors } = useLiturgicalTheme();

  return (
    <footer className="pt-24 pb-12 px-6 border-t border-white/5 relative bg-black/50 backdrop-blur-3xl">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <Church className="w-8 h-8" style={{ color: colors.primary }} />
            <h2 className="text-2xl font-serif font-bold">St. Camillus <span className="text-sm font-sans opacity-50 block font-normal">Karuguru, Ruiru</span></h2>
          </div>
          
          <div className="glass-card p-6 border-white/10 mb-8 max-w-md">
            <h4 className="text-sm font-bold uppercase mb-4 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500" /> Institutional Transparency
            </h4>
            <p className="text-xs opacity-60 leading-relaxed mb-4">
              Our land (Ruiru Kiu Block 2/4512 & 2/4513) is officially registered and secured. We operate under the pastoral care of the Camillian Fathers.
            </p>
            <div className="flex items-center gap-4">
               <div className="text-center">
                 <p className="text-[10px] font-bold opacity-40">FAMILIES</p>
                 <p className="text-xl font-serif">200+</p>
               </div>
               <div className="text-center">
                 <p className="text-[10px] font-bold opacity-40">MEMBERS</p>
                 <p className="text-xl font-serif">600+</p>
               </div>
               <div className="text-center">
                 <p className="text-[10px] font-bold opacity-40">JUMUIYAS</p>
                 <p className="text-xl font-serif">11</p>
               </div>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase mb-6 tracking-widest text-white/50 italic">The Camillian Family</h4>
          <ul className="space-y-4">
            <li>
              <div className="flex gap-3">
                <Heart className="w-4 h-4 mt-1 shrink-0" style={{ color: colors.primary }} />
                <p className="text-xs opacity-60">Order of Ministers of the Infirm (MI).</p>
              </div>
            </li>
            <li>
              <div className="flex gap-3">
                <Heart className="w-4 h-4 mt-1 shrink-0" style={{ color: colors.primary }} />
                <p className="text-xs opacity-60">Founded by St. Camillus de Lellis in 1582.</p>
              </div>
            </li>
            <li>
              <div className="flex gap-3 text-sm font-bold">
                <span className="opacity-50">Lead:</span>
                <span>Rev. Fr. Dominic Mwanzia (MI)</span>
              </div>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase mb-6 tracking-widest text-white/50 italic">Contact Info</h4>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 text-sm opacity-60 hover:opacity-100 transition-opacity">
              <Mail className="w-4 h-4" /> stcamilluskaruguru@gmail.com
            </li>
            <li className="flex items-center gap-3 text-sm opacity-60 hover:opacity-100 transition-opacity">
              <Phone className="w-4 h-4" /> +254 708 200 111
            </li>
            <li className="flex items-start gap-3 text-sm opacity-60 hover:opacity-100 transition-opacity">
              <MapPin className="w-4 h-4 mt-1" /> Next to Royal Brain School, Karuguru, Ruiru.
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase font-bold tracking-widest text-white/30">
        <p>© 2026 St. Camillus Catholic Church, Karuguru.</p>
        <div className="flex gap-8">
           <a href="#" className="hover:text-white transition-colors">Privacy</a>
           <a href="#" className="hover:text-white transition-colors">Safeguarding</a>
           <a href="#" className="hover:text-white transition-colors">Diocese of Nairobi</a>
        </div>
      </div>
    </footer>
  );
};
