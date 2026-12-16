import React from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { LiturgicalProvider } from './context/LiturgicalContext';
import { useClientNavigation, usePathname } from './hooks/usePathname';
import { HistoryPage } from './pages/HistoryPage';
import { HomePage } from './pages/HomePage';
import { LeadershipPage } from './pages/LeadershipPage';
import { MatangazoPage } from './pages/MatangazoPage';
import { MinistriesPage } from './pages/MinistriesPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ReadingsPage } from './pages/ReadingsPage';
import { SchedulePage } from './pages/SchedulePage';
import { StewardshipPage } from './pages/StewardshipPage';
import { StrategicPlanPage } from './pages/StrategicPlanPage';

const ROUTES: Record<string, React.ComponentType> = {
  '/': HomePage,
  '/history': HistoryPage,
  '/leadership': LeadershipPage,
  '/ministries': MinistriesPage,
  '/matangazo': MatangazoPage,
  '/readings': ReadingsPage,
  '/schedule': SchedulePage,
  '/giving': StewardshipPage,
  '/strategic': StrategicPlanPage,
};

function AppShell() {
  const currentPath = usePathname();
  useClientNavigation();

  const ActivePage = ROUTES[currentPath] ?? NotFoundPage;

  return (
    <div className="relative text-slate-800 antialiased selection:bg-amber-100 min-h-screen flex flex-col justify-between">
      <div>
        <Navbar />
        <main className="pt-[72px]">
          <ActivePage />
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LiturgicalProvider>
      <AppShell />
    </LiturgicalProvider>
  );
}
