import React, { useState, useEffect } from 'react';
import { useLiturgicalTheme } from '../context/LiturgicalContext';
import { Menu, X, ChevronRight } from 'lucide-react';
import logoImg from '../assets/Church Logo.png';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { colors } = useLiturgicalTheme();
  
  // Track location pathname for active state highlighting
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'History', path: '/history' },
    { label: 'Leadership', path: '/leadership' },
    { label: 'Ministries', path: '/ministries' },
    { label: 'Readings', path: '/readings' },
    { label: 'Matangazo', path: '/matangazo' },
    { label: 'Schedule', path: '/schedule' },
    { label: 'Giving', path: '/giving' },
    { label: 'Strategic Plan', path: '/strategic' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/60 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-3.5 flex items-center justify-between">
        
        {/* Logo and Title */}
        <a href="/" className="flex items-center gap-3 group">
          <img 
            src={logoImg} 
            alt="St. Camillus Logo" 
            className="w-10 h-10 object-contain rounded-md" 
          />
          <span className="font-serif font-bold text-base md:text-lg tracking-tight text-slate-800">
            St. Camillus <span className="text-xs font-sans font-medium text-slate-500 block md:inline md:ml-1">Karuguru</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden xl:flex items-center gap-8 mr-6">
          <nav className="flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = currentPath === link.path;
              return (
                <a
                  key={link.path}
                  href={link.path}
                  className="text-xs font-bold uppercase tracking-wider transition-colors py-2 relative"
                  style={{ color: isActive ? colors.primary : '#475569' }}
                >
                  {link.label}
                  {isActive && (
                    <span 
                      className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full animate-pulse" 
                      style={{ backgroundColor: colors.primary }}
                    />
                  )}
                </a>
              );
            })}
          </nav>
        </div>

        {/* CTA Button & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <a 
            href="/schedule" 
            className="hidden sm:flex px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:scale-[1.02] transition-all"
            style={{ backgroundColor: colors.primary }}
          >
            Join Mass <ChevronRight className="w-3.5 h-3.5 ml-1 inline" />
          </a>

          <button className="xl:hidden p-1.5 text-slate-700 hover:text-slate-900 cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-[65px] left-0 w-full bg-white border-b border-slate-200 p-6 flex flex-col gap-4 xl:hidden shadow-lg z-50">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => {
              const isActive = currentPath === link.path;
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-bold uppercase tracking-wider py-1.5 border-b border-slate-50 last:border-0"
                  style={{ color: isActive ? colors.primary : '#475569' }}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
