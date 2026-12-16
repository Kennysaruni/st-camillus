import React from 'react';
import priestImg from '../assets/Rev Fr Reuben.jpeg';
import { Hero } from '../components/Hero';
import { useLiturgicalTheme } from '../context/LiturgicalContext';
import { HOME_PORTAL_CARDS } from '../data/parish';

export const HomePage: React.FC = () => {
  const { colors } = useLiturgicalTheme();

  return (
    <>
      <Hero />

      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-4 aspect-[3/4] overflow-hidden rounded-lg shadow-md border border-slate-100 max-w-sm mx-auto">
            <img
              src={priestImg}
              alt="Rev. Fr. Reuben Njagi"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-8 space-y-6 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
              Message from our Priest
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800">
              "Welcome to St. Camillus Catholic Church"
            </h2>
            <div
              className="w-12 h-1 rounded-full bg-amber-500 mx-auto md:mx-0 my-3"
              style={{ backgroundColor: colors.primary }}
            />
            <p className="text-slate-600 leading-relaxed font-medium text-sm md:text-base">
              St. Camillus de Lellis Catholic Church in Karuguru, Ruiru is a family of faith,
              sacraments, and service. Founded in the spirit of our patron saint, we crawl to visit
              the suffering and construct a place of hope in Ruiru.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
              <a
                href="/leadership"
                className="px-5 py-3 rounded-lg text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:scale-[1.02] active:scale-95 transition-all"
                style={{ backgroundColor: colors.primary }}
              >
                Read Message &amp; Leadership
              </a>
              <a
                href="/history"
                className="px-5 py-3 rounded-lg text-xs font-bold uppercase tracking-wider text-slate-600 bg-slate-50 border border-slate-200 hover:bg-slate-100 transition-colors"
              >
                Our Sacred History
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-slate-50/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800">
              Quick Resource Portal
            </h2>
            <div
              className="w-12 h-1 rounded-full mx-auto my-3"
              style={{ backgroundColor: colors.primary }}
            />
            <p className="text-slate-500 text-xs md:text-sm font-semibold max-w-md mx-auto">
              Access timings, ministries, and stewardship plans instantly.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {HOME_PORTAL_CARDS.map((card) => (
              <div
                key={card.href}
                className="p-6 bg-white border border-slate-200/50 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <h4 className="font-serif font-bold text-lg text-slate-800 mb-2">{card.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed mb-6 font-medium">
                    {card.description}
                  </p>
                </div>
                <a
                  href={card.href}
                  className="text-xs font-bold flex items-center gap-1.5"
                  style={{ color: colors.primary }}
                >
                  {card.linkLabel}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
