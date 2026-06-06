import React, { useState, useEffect } from 'react';
import { LiturgicalProvider, useLiturgicalTheme } from './context/LiturgicalContext';
import { Navbar } from './components/Navbar';
import { AuraBackground } from './components/AuraBackground';
import { Hero } from './components/Hero';
import { PriestMessage } from './components/PriestMessage';
import { History } from './components/History';
import { Ministries } from './components/Ministries';
import { Matangazo } from './components/Matangazo';
import { Readings } from './components/Readings';
import { LiturgicalSchedule } from './components/LiturgicalSchedule';
import { Stewardship } from './components/Stewardship';
import { StrategicPlan } from './components/StrategicPlan';
import { Footer } from './components/Footer';
import { NotFound } from './components/NotFound';

import priestImg from './assets/Rev Fr Reuben.jpeg';

export default function App() {
  return (
    <LiturgicalProvider>
      <MainAppContent />
    </LiturgicalProvider>
  );
}

function MainAppContent() {
  const { colors } = useLiturgicalTheme();
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'instant' as any }); // Scroll to top instantly on route change
    };
    window.addEventListener('popstate', handleLocationChange);
    
    // Intercept clicks on internal links to route client-side without full page reloads
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (anchor && anchor.href) {
        const url = new URL(anchor.href);
        if (url.origin === window.location.origin) {
          e.preventDefault();
          window.history.pushState({}, '', url.pathname + url.search + url.hash);
          window.dispatchEvent(new PopStateEvent('popstate'));
        }
      }
    };
    
    document.addEventListener('click', handleAnchorClick);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  // Simple state router rendering pages based on current window location pathname
  const renderRoute = () => {
    switch (currentPath) {
      case '/':
        return <HomePage colors={colors} />;
      case '/history':
        return <History />;
      case '/leadership':
        return <PriestMessage />;
      case '/ministries':
        return <Ministries />;
      case '/matangazo':
        return <Matangazo />;
      case '/readings':
        return <Readings />;
      case '/schedule':
        return <LiturgicalSchedule />;
      case '/giving':
        return <Stewardship />;
      case '/strategic':
        return <StrategicPlan />;
      default:
        return <NotFound />;
    }
  };

  return (
    <div className="relative text-slate-800 antialiased selection:bg-amber-100 min-h-screen flex flex-col justify-between">
      <div>
        <AuraBackground />
        <Navbar />
        
        <main className="pt-[72px]">
          {renderRoute()}
        </main>
      </div>

      <Footer />
    </div>
  );
}

// Home Page Component
const HomePage: React.FC<{ colors: any }> = ({ colors }) => {
  return (
    <>
      {/* Hero Welcome and Mass Timing Highlight */}
      <Hero />
      
      {/* Priest Welcome Summary */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-4 aspect-[3/4] overflow-hidden rounded-lg shadow-md border border-slate-100 max-w-sm mx-auto">
            <img src={priestImg} alt="Rev. Fr. Reuben Njagi" className="w-full h-full object-cover" />
          </div>
          <div className="md:col-span-8 space-y-6 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Message from our Priest</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800">"Welcome to St. Camillus Catholic Church"</h2>
            <div className="w-12 h-1 rounded-full bg-amber-500 mx-auto md:mx-0 my-3" style={{ backgroundColor: colors.primary }} />
            <p className="text-slate-600 leading-relaxed font-medium text-sm md:text-base">
              St. Camillus de Lellis Catholic Church in Karuguru, Ruiru is a family of faith, sacraments, and service. Founded in the spirit of our patron saint, we crawl to visit the suffering and construct a place of hope in Ruiru.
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

      {/* Interactive Quick Resource Hub */}
      <section className="py-20 px-6 bg-slate-50/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800">Quick Resource Portal</h2>
            <div className="w-12 h-1 rounded-full mx-auto my-3" style={{ backgroundColor: colors.primary }} />
            <p className="text-slate-500 text-xs md:text-sm font-semibold max-w-md mx-auto">Access timings, ministries, and stewardship plans instantly.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            
            {/* Timings */}
            <div className="p-6 bg-white border border-slate-200/50 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <h4 className="font-serif font-bold text-lg text-slate-800 mb-2">Liturgy &amp; Sacraments</h4>
                <p className="text-xs text-slate-500 leading-relaxed mb-6 font-medium">
                  Find Sunday Mass hours, Saturday confession schedules, baptism preparations, and catechism class times.
                </p>
              </div>
              <a href="/schedule" className="text-xs font-bold flex items-center gap-1.5" style={{ color: colors.primary }}>
                View Timings &amp; Contact →
              </a>
            </div>

            {/* Daily Readings */}
            <div className="p-6 bg-white border border-slate-200/50 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <h4 className="font-serif font-bold text-lg text-slate-800 mb-2">Daily Readings</h4>
                <p className="text-xs text-slate-500 leading-relaxed mb-6 font-medium">
                  Feed on the Word of God daily with scripture readings and reflections aligned with the Catholic liturgical calendar.
                </p>
              </div>
              <a href="/readings" className="text-xs font-bold flex items-center gap-1.5" style={{ color: colors.primary }}>
                Read Today's Word →
              </a>
            </div>

            {/* Matangazo */}
            <div className="p-6 bg-white border border-slate-200/50 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <h4 className="font-serif font-bold text-lg text-slate-800 mb-2">Matangazo (News)</h4>
                <p className="text-xs text-slate-500 leading-relaxed mb-6 font-medium">
                  Access weekly announcements read at Sunday Mass, parish updates, development notices, and weekly bulletins.
                </p>
              </div>
              <a href="/matangazo" className="text-xs font-bold flex items-center gap-1.5" style={{ color: colors.primary }}>
                Weekly Announcements →
              </a>
            </div>

            {/* Ministries */}
            <div className="p-6 bg-white border border-slate-200/50 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <h4 className="font-serif font-bold text-lg text-slate-800 mb-2">Groups &amp; Jumuiyas</h4>
                <p className="text-xs text-slate-500 leading-relaxed mb-6 font-medium">
                  Connect with Catholic Men (CMA), Catholic Women (CWA), youth groups, choir, and our 11 Small Christian Communities.
                </p>
              </div>
              <a href="/ministries" className="text-xs font-bold flex items-center gap-1.5" style={{ color: colors.primary }}>
                Discover Ministries →
              </a>
            </div>

            {/* Giving */}
            <div className="p-6 bg-white border border-slate-200/50 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <h4 className="font-serif font-bold text-lg text-slate-800 mb-2">Stewardship &amp; Vision</h4>
                <p className="text-xs text-slate-500 leading-relaxed mb-6 font-medium">
                  Support our development projects (tiling, drainage, CCTV) and view our 5-Year Strategic Plan (2026–2031).
                </p>
              </div>
              <a href="/giving" className="text-xs font-bold flex items-center gap-1.5" style={{ color: colors.primary }}>
                Support &amp; Stewardship →
              </a>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};
