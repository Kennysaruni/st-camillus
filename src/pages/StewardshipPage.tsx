import React, { useEffect, useRef, useState } from 'react';
import { Check, Clipboard, CreditCard, Gift, Info, ShieldCheck } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { SectionHeader } from '../components/SectionHeader';
import { useLiturgicalTheme } from '../context/LiturgicalContext';

interface DesignatedFund {
  name: string;
  desc: string;
  badge: string;
}

const DESIGNATED_FUNDS: DesignatedFund[] = [
  {
    name: 'General operations Fund',
    desc: 'Covers recurrent operational expenses: security, caretaker, water, electricity, liturgical supplies, and choir director. Monthly cost: ~KShs 66,090.',
    badge: 'Recurrent',
  },
  {
    name: 'Land Acquisition Fund',
    desc: 'Dedicated to acquiring adjacent parcels (minimum 1.25 acres / 3.089 acres target) to support physical expansion. Budget: KShs 70,000,000.',
    badge: 'Expansion',
  },
  {
    name: 'Cathedral Building & Development',
    desc: 'Funds the construction of our permanent cathedral sanctuary, compound perimeter wall, compound drainage, interior tiling, and CCTV security.',
    badge: 'Capital Project',
  },
  {
    name: 'Parish Obligations Fund',
    desc: 'Helps settle outstanding outstation obligations to the Archdiocese of Nairobi (outstanding balance: KShs 2,300,000 as of 2026).',
    badge: 'ADN Obligations',
  },
];

export const StewardshipPage: React.FC = () => {
  const { colors } = useLiturgicalTheme();
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopiedText(null), 2000);
  };

  return (
    <section id="giving" className="py-24 px-6 relative overflow-hidden bg-slate-50/50">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Stewardship & Giving"
          subtitle='"Commit your work to the Lord and your plans will be established." In fewer than 4 years, our community has raised KShs 10,000,000. Help us establish the future.'
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="p-6 rounded-2xl bg-white border border-slate-200/50 shadow-sm text-center">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2">
              Mobilized So Far
            </p>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-slate-800">
              KShs. 10M+
            </h3>
            <p className="text-xs text-slate-500 mt-2 font-medium">
              Invested in land acquisition, PMC Hall, and structure
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-slate-200/50 shadow-sm text-center">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2">
              Strategic Goal (2026–2031)
            </p>
            <h3
              className="text-3xl md:text-4xl font-serif font-bold text-slate-800"
              style={{ color: colors.primary }}
            >
              KShs. 162.2M
            </h3>
            <p className="text-xs text-slate-500 mt-2 font-medium">
              Target to acquire 1.25+ additional acres &amp; construct cathedral
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-slate-200/50 shadow-sm text-center">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2">
              Parish Status
            </p>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-slate-800">100%</h3>
            <p className="text-xs text-slate-500 mt-2 font-medium">
              Self-sustaining, funded by the generosity of our families
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <GlassCard className="p-6 border-slate-200/60 bg-white shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full translate-x-6 -translate-y-6" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">M-PESA Paybill</h4>
                  <p className="text-[9px] text-slate-400 font-bold uppercase">
                    Mobile Money Payment
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] text-slate-400 font-bold uppercase block">
                      Business Number
                    </span>
                    <span className="font-bold text-slate-800 text-base">522522</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard('522522', 'paybill')}
                    className="p-2 hover:bg-slate-200/60 rounded-lg text-slate-500 transition-colors cursor-pointer"
                  >
                    {copiedText === 'paybill' ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Clipboard className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] text-slate-400 font-bold uppercase block">
                      Account Name
                    </span>
                    <span className="font-bold text-slate-800 text-sm">
                      13165225 (St. Camillus)
                    </span>
                  </div>
                  <button
                    onClick={() => copyToClipboard('13165225', 'acc')}
                    className="p-2 hover:bg-slate-200/60 rounded-lg text-slate-500 transition-colors cursor-pointer"
                  >
                    {copiedText === 'acc' ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Clipboard className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <p className="text-[10px] text-slate-400 leading-relaxed font-semibold">
                  <strong>Note:</strong> Standard Paybill number for Co-op Bank is 522522. Please
                  enter the church's account prefix <strong>13165225</strong> followed by the
                  designated fund (e.g. <strong>13165225TITHE</strong> or{' '}
                  <strong>13165225BUILDING</strong>).
                </p>
              </div>
            </GlassCard>

            <GlassCard className="p-6 border-slate-200/60 bg-white shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full translate-x-6 -translate-y-6" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">Bank Wire Transfer</h4>
                  <p className="text-[9px] text-slate-400 font-bold uppercase">
                    Direct Account Deposit
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2 text-xs font-semibold text-slate-600">
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-400">Bank Name</span>
                    <span className="text-slate-800">Co-operative Bank of Kenya</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-400">Branch</span>
                    <span className="text-slate-800">Ruiru Branch</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-400">Account Name</span>
                    <span className="text-slate-800">St. Camillus Catholic Church</span>
                  </div>
                  <div className="flex justify-between items-center pb-1">
                    <span className="text-slate-400">Account Number</span>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-800 font-bold">01129321456000</span>
                      <button
                        onClick={() => copyToClipboard('01129321456000', 'bank')}
                        className="p-1 hover:bg-slate-100 rounded text-slate-500 transition-colors cursor-pointer"
                      >
                        {copiedText === 'bank' ? (
                          <Check className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <Clipboard className="w-3 h-3" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>

            <div className="p-6 rounded-2xl bg-amber-50/50 border border-amber-200/50 flex gap-4 items-start">
              <ShieldCheck className="w-6 h-6 text-amber-600 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-800 text-sm mb-1">Financial Accountability</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  We maintain audited financial records dating from November 2022. Dual signatory is
                  required for all payments. In compliance with ADN rules, we maintain a reserve
                  equivalent to six months of operations. Financial reports are presented annually
                  to the congregation.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="p-4 rounded-xl bg-white border border-slate-200/50 flex gap-3 items-center mb-2">
              <Info className="w-5 h-5 text-slate-400 shrink-0" />
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                To ensure your contribution goes directly to the project you support, please
                designate your preference (e.g. general, building, land, or ADN obligations) in
                M-PESA or bank narratives.
              </p>
            </div>

            {DESIGNATED_FUNDS.map((fund) => (
              <GlassCard
                key={fund.name}
                className="p-6 border-slate-200/50 bg-white shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1 max-w-xl">
                  <div className="flex items-center gap-2">
                    <h4 className="font-serif font-bold text-lg text-slate-800">{fund.name}</h4>
                    <span
                      className="text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: `${colors.primary}15`, color: colors.primary }}
                    >
                      {fund.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">{fund.desc}</p>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  <Gift className="w-4 h-4 text-slate-300" />
                  <span className="text-xs font-bold uppercase text-slate-400 tracking-wider">
                    Designated
                  </span>
                </div>
              </GlassCard>
            ))}

            <div className="p-6 rounded-2xl bg-white border border-slate-200/50 shadow-inner">
              <h5 className="font-serif font-bold text-slate-800 text-base mb-2">
                Donations in Kind &amp; Sacred Objects
              </h5>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                We welcome donations in kind including wood pews, floor tiles, plastic chairs, and
                liturgical objects (sacred chalices, ciboria, patens, tabernacle fittings, sanctuary
                lighting, and vestments). Donors wishing to furnish or contribute fixtures are
                encouraged to contact the Church Secretary or Catechist.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
