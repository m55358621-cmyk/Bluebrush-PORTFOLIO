import React, { useState, useEffect } from 'react';
import { Palette, Menu, X, ArrowUpRight, Sparkles, Instagram, Globe } from 'lucide-react';
import { DESIGNER_INFO } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  currentPage: 'home' | 'portfolio';
  onNavigateHome: (targetSection?: string) => void;
  onNavigatePortfolio: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  activeSection, 
  currentPage, 
  onNavigateHome, 
  onNavigatePortfolio 
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', type: 'home', target: '#home' },
    { name: 'Portfolio', type: 'portfolio', target: 'portfolio' },
    { name: 'About Me', type: 'section', target: '#about' },
    { name: 'Services', type: 'section', target: '#services' },
    { name: 'Skills', type: 'section', target: '#skills' },
    { name: 'Projects', type: 'section', target: '#projects' },
    { name: 'Contact', type: 'section', target: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent, link: typeof navLinks[0]) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (link.type === 'portfolio') {
      onNavigatePortfolio();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (currentPage === 'portfolio') {
      onNavigateHome(link.target);
    } else {
      if (link.type === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const targetElement = document.querySelector(link.target);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (currentPage === 'portfolio') {
      onNavigateHome('#home');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleHireClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (currentPage === 'portfolio') {
      onNavigateHome('#contact');
    } else {
      const contactEl = document.querySelector('#contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header 
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 sm:px-6 lg:px-8 py-3 ${
        scrolled || currentPage === 'portfolio'
          ? 'bg-[#7c6fae]/85 backdrop-blur-xl border-b border-white/25 shadow-[0_10px_30px_rgba(35,20,70,0.18)]' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo matching the reference aesthetic with soft pill badge */}
        <a 
          id="nav-logo"
          href="#home" 
          onClick={handleLogoClick}
          className="group flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/35 backdrop-blur-md border border-white/60 shadow-sm transition-all duration-300 hover:bg-white/50 hover:scale-[1.02]"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#523f8b] to-[#806fbc] flex items-center justify-center text-white shadow-inner">
            <Palette className="w-4 h-4 transition-transform group-hover:rotate-12" />
          </div>
          <span className="font-serif-display font-semibold text-lg tracking-wide text-[#231749] group-hover:text-[#180f33]">
            {DESIGNER_INFO.studioName}
          </span>
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse ml-0.5" title="Available for work" />
        </a>

        {/* Desktop Nav links with glass pill indicators */}
        <nav id="desktop-nav" className="hidden md:flex items-center gap-1.5 p-1.5 rounded-full bg-white/25 backdrop-blur-md border border-white/40 shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
          {navLinks.map((link) => {
            const isPortfolioActive = currentPage === 'portfolio' && link.type === 'portfolio';
            const isSectionActive = currentPage === 'home' && (
              (link.type === 'home' && activeSection === 'home') ||
              (link.type === 'section' && activeSection === link.target.replace('#', ''))
            );
            const isActive = isPortfolioActive || isSectionActive;

            return (
              <a
                id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                key={link.name}
                href={link.target}
                onClick={(e) => handleLinkClick(e, link)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-[#2a1d52] font-semibold shadow-[0_2px_10px_rgba(40,25,80,0.15)] scale-[1.02]'
                    : 'text-white/90 hover:text-white hover:bg-white/20'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Action Button & Portfolio direct shortcut */}
        <div className="hidden lg:flex items-center gap-2.5">
          {currentPage === 'home' ? (
            <button
              id="nav-view-portfolio-btn"
              onClick={() => {
                onNavigatePortfolio();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/30 hover:bg-white/45 text-white border border-white/50 font-semibold text-xs transition-all duration-300"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full Gallery</span>
            </button>
          ) : (
            <button
              id="nav-back-home-btn"
              onClick={() => onNavigateHome('#home')}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/30 hover:bg-white/45 text-white border border-white/50 font-semibold text-xs transition-all duration-300"
            >
              <span>← Back to Home</span>
            </button>
          )}

          <a
            id="nav-hire-btn"
            href="#contact"
            onClick={handleHireClick}
            className="flex items-center gap-2 px-5 py-2 rounded-full bg-white text-[#342468] font-semibold text-sm shadow-[0_6px_20px_rgba(35,20,70,0.18)] hover:bg-[#f5f2ff] hover:shadow-[0_8px_25px_rgba(35,20,70,0.25)] hover:scale-105 transition-all duration-300"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="w-4 h-4 text-[#523f8b]" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-full bg-white/40 backdrop-blur-md border border-white/60 text-[#25184e] hover:bg-white/60 transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile dropdown drawer */}
      {mobileMenuOpen && (
        <div 
          id="mobile-menu-dropdown"
          className="md:hidden mt-3 mx-2 p-5 rounded-3xl bg-[#6e60a3]/95 backdrop-blur-2xl border border-white/40 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200"
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const isPortfolioActive = currentPage === 'portfolio' && link.type === 'portfolio';
              const isSectionActive = currentPage === 'home' && (
                (link.type === 'home' && activeSection === 'home') ||
                (link.type === 'section' && activeSection === link.target.replace('#', ''))
              );
              const isActive = isPortfolioActive || isSectionActive;

              return (
                <a
                  id={`mobile-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  key={link.name}
                  href={link.target}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`px-4 py-2.5 rounded-2xl text-base font-medium transition-all ${
                    isActive
                      ? 'bg-white text-[#2a1d52] font-semibold shadow-md'
                      : 'text-white/90 hover:bg-white/15'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <div className="pt-3 border-t border-white/20 flex flex-col gap-2.5">
              <a
                id="mobile-hire-btn"
                href="#contact"
                onClick={handleHireClick}
                className="w-full py-3 rounded-2xl bg-white text-[#342468] font-bold text-center shadow-lg flex items-center justify-center gap-2"
              >
                <span>Let's Work Together</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <div className="flex items-center justify-center gap-4 pt-2 text-white/80 text-xs">
                <span>{DESIGNER_INFO.email}</span>
                <span>•</span>
                <span>{DESIGNER_INFO.availability}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
