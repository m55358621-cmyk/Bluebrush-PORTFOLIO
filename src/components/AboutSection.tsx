import React, { useState } from 'react';
import { ArrowDownRight, Sparkles, Instagram, CheckCircle2, Award, HeartHandshake, FileText, ChevronRight, X, ExternalLink } from 'lucide-react';
import { DESIGNER_INFO } from '../data/portfolioData';

interface AboutSectionProps {
  onOpenAboutModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenAboutModal }) => {
  const [copiedLink, setCopiedLink] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(DESIGNER_INFO.instagram);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Outer Glass Card styled after the reference image */}
      <div className="glass-card rounded-[2.5rem] p-6 sm:p-10 lg:p-14 relative overflow-hidden">
        
        {/* Ambient background decoration inside card */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl pointer-events-none -z-10" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Heading, Bio, Read More & Action */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/40 border border-white/60 text-xs font-semibold uppercase tracking-wider text-[#2d1b54]">
              <Sparkles className="w-3.5 h-3.5 text-[#543b8c]" />
              <span>Get To Know Me</span>
            </div>

            {/* Reference image exact title styling: "ABOUT ME" */}
            <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white drop-shadow-sm">
              ABOUT ME
            </h2>

            {/* Requested exact biography text */}
            <p className="text-base sm:text-lg lg:text-xl text-[#f5efff] font-normal leading-relaxed text-shadow-sm">
              {DESIGNER_INFO.bioShort}
            </p>

            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              Every project begins with deep listening to understand your brand narrative, target demographics, and commercial vision. Whether you need a fresh logo, viral social post series, or a high-converting billboard, I bring relentless attention to detail, typography hierarchy, and color harmony.
            </p>

            {/* Read More Button matching the reference image pill design */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                id="about-read-more-btn"
                onClick={onOpenAboutModal}
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#412e73]/80 hover:bg-[#342261] text-white font-semibold text-sm sm:text-base backdrop-blur-md border border-white/50 shadow-md hover:border-white hover:scale-105 transition-all duration-300"
              >
                <span>Read More</span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              {/* Instagram URL pill matching the reference design */}
              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/35 hover:bg-white/50 backdrop-blur-md border border-white/60 text-xs sm:text-sm font-medium text-[#231548] transition-all"
                title="Click to copy handle"
              >
                <Instagram className="w-4 h-4 text-[#593d93]" />
                <span className="font-mono">{DESIGNER_INFO.instagram}</span>
                {copiedLink && (
                  <span className="text-xs bg-emerald-500 text-white px-2 py-0.5 rounded-full font-sans">
                    Copied!
                  </span>
                )}
              </button>
            </div>

            {/* Core Values grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4">
              <div className="p-3 rounded-2xl bg-white/20 border border-white/30 text-center">
                <div className="text-sm font-bold text-white">Pixel Precision</div>
                <div className="text-xs text-white/80">300 DPI & Vectors</div>
              </div>
              <div className="p-3 rounded-2xl bg-white/20 border border-white/30 text-center">
                <div className="text-sm font-bold text-white">Fast Turnaround</div>
                <div className="text-xs text-white/80">24-48 hr Delivery</div>
              </div>
              <div className="p-3 rounded-2xl bg-white/20 border border-white/30 text-center col-span-2 sm:col-span-1">
                <div className="text-sm font-bold text-white">Commercial Rights</div>
                <div className="text-xs text-white/80">100% Full Ownership</div>
              </div>
            </div>

          </div>

          {/* Right Column: Reference-Inspired Visual Portrait & Badges */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-sm">
              
              {/* Reference-styled arched framed portrait */}
              <div className="relative rounded-[2.5rem] p-3 bg-white/30 backdrop-blur-md border border-white/60 shadow-xl overflow-hidden group">
                <div className="aspect-[4/5] rounded-[2rem] overflow-hidden bg-[#59468e]">
                  <img
                    src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80"
                    alt={`${DESIGNER_INFO.name} - Graphic Designer`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                
                {/* Floating pill badge on image */}
                <div className="absolute bottom-6 left-6 right-6 p-3 rounded-2xl bg-[#231548]/85 backdrop-blur-xl border border-white/30 text-white flex items-center justify-between">
                  <div>
                    <p className="text-xs text-white/70">Creative Lead</p>
                    <p className="font-serif-display font-bold text-sm">{DESIGNER_INFO.studioName}</p>
                  </div>
                  <div className="px-2.5 py-1 rounded-xl bg-white/20 text-xs font-semibold text-white">
                    Verified
                  </div>
                </div>
              </div>

              {/* Decorative side accent */}
              <div className="mt-4 flex items-center justify-between px-3 text-xs text-white/80 font-mono">
                <span>Archive: 2022-2026</span>
                <span>Worldwide Remote</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
