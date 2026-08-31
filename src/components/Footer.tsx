import React from 'react';
import { ArrowUp, Instagram, Linkedin, Palette, ExternalLink, Sparkles, Heart } from 'lucide-react';
import { DESIGNER_INFO } from '../data/portfolioData';

interface FooterProps {
  onNavigatePortfolio?: () => void;
  onNavigateHome?: (section?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigatePortfolio, onNavigateHome }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent, section: string) => {
    e.preventDefault();
    if (onNavigateHome) {
      onNavigateHome(section);
    } else {
      const el = document.querySelector(section);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="mt-20 border-t border-white/30 bg-[#7a6cae]/70 backdrop-blur-xl text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center justify-between pb-10 border-b border-white/20">
          
          {/* Brand Col */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white text-[#453177] flex items-center justify-center font-bold shadow-md">
                <Palette className="w-4 h-4" />
              </div>
              <span className="font-serif-display font-bold text-2xl tracking-wide text-white">
                {DESIGNER_INFO.studioName}
              </span>
            </div>
            <p className="text-sm text-[#ede7fc] max-w-md leading-relaxed">
              Professional graphic design, brand identities, high-converting social media kits, and vector art for forward-thinking brands worldwide.
            </p>
          </div>

          {/* Direct Email & Inquiry */}
          <div className="md:col-span-6 flex flex-col md:items-end space-y-3">
            <a
              id="footer-email-link"
              href={`mailto:${DESIGNER_INFO.email}`}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/20 hover:bg-white text-white hover:text-[#453177] border border-white/40 text-sm font-semibold transition-all duration-300 shadow-sm"
            >
              <span>{DESIGNER_INFO.email}</span>
            </a>

            <div className="flex items-center gap-2 text-xs text-white/80">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>Available for freelance design projects</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar with requested Copyright text */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/80">
          <p id="footer-copyright" className="font-normal text-center sm:text-left">
            © 2026 BlueBrush Studio. All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5 sm:gap-6">
            <a href="#about" onClick={(e) => handleLinkClick(e, '#about')} className="hover:text-white transition-colors">About</a>
            <a href="#services" onClick={(e) => handleLinkClick(e, '#services')} className="hover:text-white transition-colors">Services</a>
            {onNavigatePortfolio && (
              <button
                onClick={() => {
                  onNavigatePortfolio();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-white font-semibold transition-colors"
              >
                Portfolio Gallery
              </button>
            )}
            <a href="#projects" onClick={(e) => handleLinkClick(e, '#projects')} className="hover:text-white transition-colors">Projects</a>
            <a href="#contact" onClick={(e) => handleLinkClick(e, '#contact')} className="hover:text-white transition-colors">Contact</a>
            <button
              id="footer-back-to-top"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/20 hover:bg-white/40 border border-white/40 text-white font-medium transition-all"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
