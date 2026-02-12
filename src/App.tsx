import { useState, useEffect } from 'react';
import { Navbar } from '@/sections/Navbar';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { HowItWorks } from '@/sections/HowItWorks';
import { Schemes } from '@/sections/Schemes';
import { Benefits } from '@/sections/Benefits';
import { Testimonials } from '@/sections/Testimonials';
import { FAQ } from '@/sections/FAQ';
import { Footer } from '@/sections/Footer';
import { Dashboard } from '@/sections/Dashboard';
import { EligibilityChecker } from '@/sections/EligibilityChecker';
import { Toaster } from '@/components/ui/sonner';

export type View = 'home' | 'dashboard' | 'eligibility' | 'schemes' | 'about';

function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'eligibility':
        return <EligibilityChecker onComplete={() => setCurrentView('dashboard')} />;
      case 'schemes':
        return (
          <div className="pt-24">
            <Schemes />
          </div>
        );
      case 'about':
        return (
          <div className="pt-24">
            <About />
            <Benefits />
            <HowItWorks />
          </div>
        );
      default:
        return (
          <>
            <Hero onCheckEligibility={() => setCurrentView('eligibility')} />
            <About />
            <HowItWorks />
            <Schemes />
            <Benefits />
            <Testimonials />
            <FAQ />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar 
        isScrolled={isScrolled} 
        currentView={currentView}
        onViewChange={setCurrentView}
      />
      <main>
        {renderView()}
      </main>
      {currentView === 'home' && <Footer onViewChange={setCurrentView} />}
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;
