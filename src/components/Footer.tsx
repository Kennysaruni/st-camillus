import React from 'react'
import { ShieldCheck, Heart, Mail, Phone, MapPin } from 'lucide-react';
import { useLiturgicalTheme } from '../context/LiturgicalContext';
import logoImg from '../assets/Church Logo.png';

export const Footer: React.FC = () => {
  const { colors } = useLiturgicalTheme();

  return (
    <footer className="pt-24 pb-12 px-6 border-t border-slate-200 relative bg-[#0B1E36] text-white overflow-hidden">
      {/* Decorative Vatican Gold bottom bar overlay */}
      <div className="absolute top-0 left-0 w-full h-[3px]" style={{ backgroundColor: colors.primary }} />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 relative z-10">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <img src={logoImg} alt="St. Camillus Logo" className="w-10 h-10 object-contain rounded-full bg-white p-0.5" />
            <h2 className="text-2xl font-serif font-bold tracking-tight">
              St. Camillus <span className="text-xs font-sans opacity-60 block font-semibold uppercase tracking-wider">Karuguru, Ruiru</span>
            </h2>
          </div>

          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl mb-8 max-w-md shadow-lg">
            <h4 className="text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2 text-amber-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Institutional Transparency
            </h4>
            <p className="text-xs opacity-70 leading-relaxed mb-5 font-medium">
              Our church parcels (Ruiru Kiu Block 2/4512 &amp; 2/4513) are fully registered and secured. We operate under the pastoral care of the Camillian Fathers.
            </p>

            <div className="flex items-center gap-6">
              <div className="text-left">
                <p className="text-[9px] font-bold opacity-45 tracking-widest">FAMILIES</p>
                <p className="text-xl font-serif font-bold text-amber-400">200+</p>
              </div>
              <div className="text-left border-l border-white/10 pl-6">
                <p className="text-[9px] font-bold opacity-45 tracking-widest">MEMBERS</p>
                <p className="text-xl font-serif font-bold text-amber-400">600+</p>
              </div>
              <div className="text-left border-l border-white/10 pl-6">
                <p className="text-[9px] font-bold opacity-45 tracking-widest">JUMUIYAS</p>
                <p className="text-xl font-serif font-bold text-amber-400">11</p>
              </div>
            </div>
          </div>
        </div>

        {/* Camillian family info */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 font-mono">The Camillian Family</h4>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <Heart className="w-4 h-4 mt-0.5 shrink-0 text-red-500" />
              <p className="text-xs opacity-75 leading-relaxed font-semibold">Order of Clerks Regular, Ministers to the Sick (MI).</p>
            </li>
            <li className="flex gap-3">
              <Heart className="w-4 h-4 mt-0.5 shrink-0 text-red-500" />
              <p className="text-xs opacity-75 leading-relaxed font-semibold">Founded by St. Camillus de Lellis in 1582.</p>
            </li>
            <li className="flex gap-3 text-xs font-bold border-t border-white/5 pt-3">
              <span className="opacity-50">Local Lead:</span>
              <span className="text-amber-400">Rev. Fr. Dominic Mwanzia (MI)</span>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 font-mono">Contact Info</h4>
          <ul className="space-y-4">
            <li>
              <a href="mailto:stcamilluskaruguru@gmail.com" className="flex items-center gap-3 text-xs opacity-75 hover:opacity-100 hover:text-amber-400 transition-all font-semibold">
                <Mail className="w-4 h-4" /> stcamilluskaruguru@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-3 text-xs opacity-75 font-semibold">
              <Phone className="w-4 h-4 text-slate-400" /> +254 708 200 111
            </li>
            <li className="flex items-start gap-3 text-xs opacity-75 font-semibold leading-relaxed">
              <MapPin className="w-4 h-4 mt-0.5 text-slate-400 shrink-0" />
              <span>Next to Royal Brain School, Karuguru, Ruiru, Kenya.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright block */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col lg:flex-row justify-between items-center gap-6 text-[9px] uppercase font-bold tracking-widest text-slate-400">
        <p className="text-center lg:text-left">© 2026 St. Camillus Catholic Church, Karuguru. All rights reserved.</p>
        <p className="text-center text-[10px] normal-case tracking-normal font-semibold text-slate-400">
          Designed &amp; Developed by{' '}
          <a 
            href="https://latimore.vercel.app" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-amber-400 hover:text-amber-300 font-bold transition-colors underline underline-offset-4 decoration-amber-400/30"
          >
            Kenny Latimore
          </a>
        </p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <a href="/strategic" className="hover:text-amber-400 transition-colors">Strategic Plan</a>
          <a href="/giving" className="hover:text-amber-400 transition-colors">Safeguarding</a>
          <a href="https://www.archdioceseofnairobi.org" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">Archdiocese of Nairobi</a>
        </div>
      </div>
    </footer>
  );
};
