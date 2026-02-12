import { useState } from 'react';
import { Menu, X, ChevronRight, User, LayoutDashboard } from 'lucide-react';
import type { View } from '@/App';

interface NavbarProps {
  isScrolled: boolean;
  currentView: View;
  onViewChange: (view: View) => void;
}

export function Navbar({ isScrolled, currentView, onViewChange }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', view: 'home' as View },
    { label: 'About', view: 'about' as View },
    { label: 'Schemes', view: 'schemes' as View },
    { label: 'Dashboard', view: 'dashboard' as View },
  ];

  const handleNavClick = (view: View) => {
    onViewChange(view);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 group"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40 transition-shadow">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <span className={`font-display font-bold text-xl ${
              isScrolled ? 'text-slate-900' : 'text-slate-900'
            }`}>
              Scheme<span className="text-orange-500">Seva</span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => handleNavClick(item.view)}
                className={`relative font-medium text-sm transition-colors ${
                  currentView === item.view
                    ? 'text-orange-500'
                    : isScrolled
                    ? 'text-slate-600 hover:text-orange-500'
                    : 'text-slate-600 hover:text-orange-500'
                }`}
              >
                {item.label}
                {currentView === item.view && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-orange-500 rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => handleNavClick('dashboard')}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors"
            >
              <User className="w-4 h-4" />
              My Account
            </button>
            <button
              onClick={() => handleNavClick('eligibility')}
              className="btn-primary flex items-center gap-2 text-sm"
            >
              Check Eligibility
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-slate-700" />
            ) : (
              <Menu className="w-6 h-6 text-slate-700" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-slate-100 animate-slide-down">
            <nav className="flex flex-col gap-2 mt-4">
              {navItems.map((item) => (
                <button
                  key={item.view}
                  onClick={() => handleNavClick(item.view)}
                  className={`px-4 py-3 rounded-lg text-left font-medium transition-colors ${
                    currentView === item.view
                      ? 'bg-orange-50 text-orange-500'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => handleNavClick('eligibility')}
                className="btn-primary mt-2 flex items-center justify-center gap-2"
              >
                Check Eligibility
                <ChevronRight className="w-4 h-4" />
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
