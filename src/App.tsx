import React from 'react';
import { LiturgicalProvider } from './context/LiturgicalContext';
import { Navbar } from './components/Navbar';
import { AuraBackground } from './components/AuraBackground';
import { Hero } from './components/Hero';
import { Matangazo } from './components/Matangazo';
import { History } from './components/History';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <LiturgicalProvider>
      <div className="relative">
        <AuraBackground />
        <Navbar />
        
        <main>
          <Hero />
          
          <div className="relative">
            {/* Subtle separator glow */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <Matangazo />
          </div>

          <History />
        </main>

        <Footer />
      </div>
    </LiturgicalProvider>
  );
}

