import React from 'react';
import { X, Sparkles, CheckCircle2, Heart, Award, Shield, FileCheck, Layers } from 'lucide-react';
import { DESIGNER_INFO, SKILLS } from '../data/portfolioData';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div 
      id="about-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-[#1d123d]/75 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        id="about-modal-content"
        className="relative w-full max-w-3xl max-h-[88vh] bg-[#f9f7ff] rounded-[2.5rem] shadow-2xl border-2 border-white overflow-hidden flex flex-col animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 bg-white/90 backdrop-blur-md border-b border-purple-100">
          <div className="flex items-center gap-3">
            <span className="font-serif-display font-bold text-xl text-[#231548]">
              About {DESIGNER_INFO.name} & {DESIGNER_INFO.studioName}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-100 hover:bg-purple-100 text-slate-600 hover:text-[#38236f] transition-all"
            aria-label="Close about modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-slate-700">
          
          <div className="flex flex-col sm:flex-row items-center gap-6 p-5 rounded-3xl bg-white border border-purple-100 shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80"
              alt={DESIGNER_INFO.name}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-purple-200 shrink-0"
            />
            <div>
              <span className="text-xs font-mono font-bold text-[#573e91] uppercase">Creative Director</span>
              <h3 className="font-serif-display text-2xl font-bold text-[#1f1142]">{DESIGNER_INFO.name}</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {DESIGNER_INFO.bioShort}
              </p>
            </div>
          </div>

          {/* Design Philosophy */}
          <div className="space-y-3">
            <h4 className="font-serif-display text-xl font-bold text-[#231548] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#593d93]" />
              My Creative Philosophy
            </h4>
            <p className="text-sm leading-relaxed">
              {DESIGNER_INFO.bioLong}
            </p>
          </div>

          {/* 4-Step Proven Design Process */}
          <div className="space-y-3 pt-2">
            <h4 className="font-serif-display text-xl font-bold text-[#231548] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#593d93]" />
              How We Work Together
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-white border border-purple-50 space-y-1">
                <span className="font-mono text-xs font-bold text-[#553b8e]">STEP 01</span>
                <h5 className="font-bold text-sm text-[#231548]">Discovery & Briefing</h5>
                <p className="text-xs text-slate-600">Aligning on goals, target audience, brand moodboards, and exact dimensions.</p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-purple-50 space-y-1">
                <span className="font-mono text-xs font-bold text-[#553b8e]">STEP 02</span>
                <h5 className="font-bold text-sm text-[#231548]">Concept Creation</h5>
                <p className="text-xs text-slate-600">Drafting 2-3 distinct visual directions with distinct typography & color balance.</p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-purple-50 space-y-1">
                <span className="font-mono text-xs font-bold text-[#553b8e]">STEP 03</span>
                <h5 className="font-bold text-sm text-[#231548]">Refinement & Polish</h5>
                <p className="text-xs text-slate-600">Iterating based on your precise feedback until every pixel and vector is perfect.</p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-purple-50 space-y-1">
                <span className="font-mono text-xs font-bold text-[#553b8e]">STEP 04</span>
                <h5 className="font-bold text-sm text-[#231548]">Delivery & Full Rights</h5>
                <p className="text-xs text-slate-600">Providing AI, PSD, SVG, PDF, and high-res web exports ready for launch.</p>
              </div>
            </div>
          </div>

          {/* Freelance Guarantee */}
          <div className="p-4 rounded-2xl bg-purple-50 border border-purple-100 flex items-center gap-3">
            <Shield className="w-5 h-5 text-[#54398d] shrink-0" />
            <p className="text-xs text-[#2c1a54] font-medium">
              100% Satisfaction Guarantee: Unlimited revision rounds included until you love the final graphics.
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="p-5 bg-white border-t border-purple-100 flex items-center justify-between">
          <span className="text-xs text-slate-500">{DESIGNER_INFO.studioName} • Worldwide Remote</span>
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-full bg-[#39246d] text-white font-semibold text-xs sm:text-sm hover:bg-[#2b1759] transition-colors"
          >
            Close Overview
          </button>
        </div>

      </div>
    </div>
  );
};
