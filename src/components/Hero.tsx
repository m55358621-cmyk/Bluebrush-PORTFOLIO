import React from 'react';
import { ArrowDown, Sparkles, Send, Eye, Award, CheckCircle2, HeartHandshake, Layers } from 'lucide-react';
import { DESIGNER_INFO } from '../data/portfolioData';

interface HeroProps {
  onNavigatePortfolio?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigatePortfolio }) => {
  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleViewWork = () => {
    if (onNavigatePortfolio) {
      onNavigatePortfolio();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      scrollToSection('#projects');
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[92vh] pt-28 pb-16 md:pt-36 md:pb-24 flex items-center justify-center overflow-hidden"
    >
      {/* Decorative ambient background glow elements */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-white/20 blur-3xl pointer-events-none -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-purple-900/15 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Hero Typography & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Top Status & Greeting Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/40 backdrop-blur-md border border-white/60 shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-500">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#4c367e]"></span>
              </span>
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#26174a] uppercase">
                Hi, I'm {DESIGNER_INFO.name}
              </span>
            </div>

            {/* Main Headline with editorial serif display */}
            <div className="space-y-2">
              <h1 className="font-serif-display text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.08] drop-shadow-sm">
                Professional <br />
                <span className="italic font-normal text-[#f4efff]">Graphic Designer</span>
              </h1>
            </div>

            {/* Exact requested short description */}
            <p className="text-base sm:text-lg md:text-xl text-[#f3eeff] font-normal leading-relaxed max-w-2xl text-shadow-sm">
              I create modern, creative and professional visual designs that help brands stand out and communicate effectively.
            </p>

            {/* Hero CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <button
                id="hero-view-work-btn"
                onClick={handleViewWork}
                className="group flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-[#2a1d52] font-bold text-base shadow-[0_12px_28px_rgba(35,20,70,0.22)] hover:bg-[#f6f2ff] hover:shadow-[0_16px_36px_rgba(35,20,70,0.3)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
              >
                <Eye className="w-5 h-5 text-[#543f8e] transition-transform group-hover:scale-110" />
                <span>View My Work</span>
              </button>

              <button
                id="hero-contact-btn"
                onClick={() => scrollToSection('#contact')}
                className="group flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#392868]/70 hover:bg-[#2e1f57] text-white font-semibold text-base backdrop-blur-md border border-white/40 shadow-lg hover:border-white/70 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
              >
                <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Quick credibility stats bar */}
            <div className="pt-6 grid grid-cols-3 gap-3 sm:gap-6 w-full max-w-xl border-t border-white/20">
              <div className="p-3 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 text-center">
                <div className="text-xl sm:text-2xl font-bold font-serif-display text-white">{DESIGNER_INFO.yearsExperience}</div>
                <div className="text-xs text-white/80 font-medium">Years Active</div>
              </div>
              <div className="p-3 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 text-center">
                <div className="text-xl sm:text-2xl font-bold font-serif-display text-white">{DESIGNER_INFO.completedProjects}</div>
                <div className="text-xs text-white/80 font-medium">Designs Created</div>
              </div>
              <div className="p-3 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 text-center">
                <div className="text-xl sm:text-2xl font-bold font-serif-display text-white">{DESIGNER_INFO.clientRating}</div>
                <div className="text-xs text-white/80 font-medium">Client Rating</div>
              </div>
            </div>

          </div>

          {/* Right Column: Designer Portrait Showcase with Reference-Inspired Curved Glass Card */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <div className="relative w-full max-w-md">
              
              {/* Outer aesthetic background frame */}
              <div className="absolute -inset-2 rounded-[2.5rem] bg-gradient-to-b from-white/40 to-white/10 blur-xl opacity-60 pointer-events-none" />

              {/* Main portrait container styled matching reference visual aesthetic */}
              <div className="relative rounded-[2.25rem] p-3 sm:p-4 bg-white/35 backdrop-blur-xl border-2 border-white/70 shadow-[0_20px_50px_rgba(40,25,80,0.22)] overflow-hidden">
                
                {/* Designer Portrait Image with Arch Top and Elegant Styling */}
                <div className="relative aspect-[4/5] rounded-[1.75rem] overflow-hidden bg-gradient-to-b from-[#6b58a5] to-[#3a2769] shadow-inner group">
                  <img
                    id="hero-designer-portrait"
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=85"
                    alt={`${DESIGNER_INFO.name} - Graphic Designer`}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#26154e]/80 via-transparent to-black/10" />

                  {/* Designer badge at bottom of portrait */}
                  <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-white/25 backdrop-blur-md border border-white/50 text-white flex items-center justify-between shadow-lg">
                    <div>
                      <h4 className="font-serif-display font-bold text-base leading-tight text-white">{DESIGNER_INFO.name}</h4>
                      <p className="text-xs text-[#ede5ff]">Founder & Visual Director</p>
                    </div>
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1b1039]/60 text-xs font-semibold text-amber-300 border border-white/20">
                      ★ 5.0 Rating
                    </div>
                  </div>
                </div>

                {/* Floating software badge #1: Adobe Photoshop */}
                <div className="absolute -top-3 -left-3 px-3.5 py-2 rounded-2xl bg-[#001e36]/90 backdrop-blur-md border border-[#31a8ff]/60 shadow-xl flex items-center gap-2 text-white animate-bounce [animation-duration:4s]">
                  <div className="w-6 h-6 rounded bg-[#31a8ff] flex items-center justify-center font-bold text-xs text-black">
                    Ps
                  </div>
                  <span className="text-xs font-semibold">Photoshop Pro</span>
                </div>

                {/* Floating software badge #2: Illustrator */}
                <div className="absolute top-1/3 -right-4 px-3.5 py-2 rounded-2xl bg-[#331c00]/90 backdrop-blur-md border border-[#ff9a00]/60 shadow-xl flex items-center gap-2 text-white animate-bounce [animation-duration:5s]">
                  <div className="w-6 h-6 rounded bg-[#ff9a00] flex items-center justify-center font-bold text-xs text-black">
                    Ai
                  </div>
                  <span className="text-xs font-semibold">Vector Art</span>
                </div>

                {/* Floating software badge #3: Canva / Social Design */}
                <div className="absolute -bottom-3 -right-2 px-3.5 py-2 rounded-2xl bg-white/90 backdrop-blur-md border border-white shadow-xl flex items-center gap-2 text-[#24174c]">
                  <div className="w-6 h-6 rounded-full bg-[#00c4cc] flex items-center justify-center font-bold text-xs text-white">
                    C
                  </div>
                  <span className="text-xs font-bold">Canva Verified</span>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
      
      {/* Scroll indicator prompt */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
        <button
          onClick={() => scrollToSection('#about')}
          className="p-2 rounded-full bg-white/30 backdrop-blur-md text-white border border-white/50 hover:bg-white/50 transition-all hover:translate-y-1"
          aria-label="Scroll to About Section"
        >
          <ArrowDown className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
