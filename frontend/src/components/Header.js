import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass py-4' : 'bg-transparent py-6'
      }`}
      data-testid="header"
      role="banner"
    >
      <nav className="max-w-7xl mx-auto px-4 md:px-6" role="navigation" aria-label="Main navigation">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group" aria-label="Velo Home">
            <div className="relative w-10 h-10 rounded-xl bg-gradient-emerald-blue p-2 glow-emerald group-hover:glow-emerald-intense transition-all" role="img" aria-label="Velo Logo - AI Video Automation Platform">
              <svg viewBox="0 0 24 24" fill="none" className="w-full h-full" aria-hidden="true" role="img">
                <title>Velo Logo</title>
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="white" opacity="0.9" />
                <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent" aria-label="Velo">
              Velo
            </span>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8" role="menubar">
            <li role="none"><a href="#features" className="text-gray-300 hover:text-emerald-400 transition-colors font-medium" role="menuitem" aria-label="View Features">Features</a></li>
            <li role="none"><a href="#solutions" className="text-gray-300 hover:text-emerald-400 transition-colors font-medium" role="menuitem" aria-label="View Solutions">Solutions</a></li>
            <li role="none"><a href="#pricing" className="text-gray-300 hover:text-emerald-400 transition-colors font-medium" role="menuitem" aria-label="View Pricing">Pricing</a></li>
            <li role="none"><a href="#about" className="text-gray-300 hover:text-emerald-400 transition-colors font-medium" role="menuitem" aria-label="About Velo">About</a></li>
          </ul>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a href="#login" className="px-6 py-2.5 text-white hover:text-emerald-400 transition-colors font-semibold" aria-label="Sign in to your account">
              Sign In
            </a>
            <a href="#get-started" className="px-6 py-2.5 rounded-full bg-gradient-emerald text-white font-semibold hover:scale-105 transition-all glow-emerald" aria-label="Try Velo for free">
              Get Started
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-white"
            aria-label={isMobileMenuOpen ? 'Close mobile navigation menu' : 'Open mobile navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            type="button"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div id="mobile-menu" className="md:hidden mt-4 py-4 glass rounded-2xl" role="menu">
            <nav className="flex flex-col gap-4 px-4">
              <a href="#features" className="text-gray-300 hover:text-emerald-400 transition-colors font-medium py-2" role="menuitem">Features</a>
              <a href="#solutions" className="text-gray-300 hover:text-emerald-400 transition-colors font-medium py-2" role="menuitem">Solutions</a>
              <a href="#pricing" className="text-gray-300 hover:text-emerald-400 transition-colors font-medium py-2" role="menuitem">Pricing</a>
              <a href="#about" className="text-gray-300 hover:text-emerald-400 transition-colors font-medium py-2" role="menuitem">About</a>
              <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
                <a href="#login" className="px-6 py-2.5 text-center text-white hover:text-emerald-400 transition-colors font-semibold" aria-label="Sign in to your account">Sign In</a>
                <a href="#get-started" className="px-6 py-2.5 rounded-full bg-gradient-emerald text-white text-center font-semibold" aria-label="Get started with free trial">Get Started</a>
              </div>
            </nav>
          </div>
        )}
      </nav>
    </header>
  );
};

export default React.memo(Header);