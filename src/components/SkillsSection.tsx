import React from 'react';
import { Cpu, Layers, Wrench, Award, CheckCircle } from 'lucide-react';
import { SKILLS, SOFTWARE_STACK } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const specializedAreas = [
    'Design Grafis',
    'Editing Video',
    'Branding Identity',
    'Social Media Kits',
    'Vector Illustration',
    'Print & 300 DPI CMYK',
    'Typography Mastery',
    'Color Theory'
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Outer wrapper matching reference layout with dual cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Progress Bars Section styled after reference */}
        <div className="lg:col-span-7 glass-card rounded-[2.5rem] p-7 sm:p-10 relative overflow-hidden">
          
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/30">
            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2e1d57] block mb-1">
                Technical Proficiency
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-white drop-shadow-sm">
                Skills & Expertise
              </h2>
            </div>
            <div className="p-3 rounded-2xl bg-white/30 backdrop-blur-md text-[#2a1a52]">
              <Award className="w-6 h-6" />
            </div>
          </div>

          {/* Progress Bars matching reference pill capsule design */}
          <div className="space-y-6">
            {SKILLS.map((skill) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="text-[#1c113b] font-medium tracking-wide">
                    {skill.name}
                  </span>
                  <span className="font-serif-display font-bold text-base text-white drop-shadow-sm">
                    {skill.level}%
                  </span>
                </div>
                
                {/* Custom styled progress capsule matching reference image */}
                <div className="h-4 sm:h-5 rounded-full skill-bar-track p-0.5 relative overflow-hidden flex items-center">
                  <div
                    className="h-full rounded-full skill-bar-fill transition-all duration-1000 ease-out relative"
                    style={{ width: `${skill.level}%` }}
                  >
                    {/* Glowing pill head */}
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick statement */}
          <div className="mt-8 pt-6 border-t border-white/20 flex items-center gap-3 text-xs sm:text-sm text-white/90">
            <CheckCircle className="w-4 h-4 text-emerald-300 shrink-0" />
            <span>Always up to date with 2026 AI-augmented design workflows & commercial standards.</span>
          </div>

        </div>

        {/* Right Column: Skill Pills & Software Badges matching reference right column */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Card 1: Core Competency Pills (Reference "Skill" card) */}
          <div className="glass-card rounded-[2.25rem] p-6 sm:p-8">
            <div className="text-center mb-6">
              <h3 className="font-serif-display text-2xl font-bold text-white drop-shadow-sm inline-block px-6 py-1.5 rounded-full bg-[#46327b]/70 border border-white/40 shadow-sm">
                Skill
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {specializedAreas.map((area) => (
                <div
                  key={area}
                  className="px-3 py-2.5 rounded-2xl bg-white/35 hover:bg-white/50 backdrop-blur-md border border-white/50 text-center text-xs font-semibold text-[#24164b] transition-all hover:scale-[1.02] shadow-sm"
                >
                  {area}
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: Software Badges (Reference "Software" card) */}
          <div className="glass-card rounded-[2.25rem] p-6 sm:p-8">
            <div className="text-center mb-6">
              <h3 className="font-serif-display text-2xl font-bold text-white drop-shadow-sm inline-block px-6 py-1.5 rounded-full bg-[#46327b]/70 border border-white/40 shadow-sm">
                Software
              </h3>
            </div>

            {/* Software Grid matching reference software badges */}
            <div className="grid grid-cols-4 gap-3 sm:gap-4">
              {SOFTWARE_STACK.map((software) => (
                <div
                  key={software.name}
                  className="group flex flex-col items-center gap-1.5 p-2 rounded-2xl bg-white/30 hover:bg-white/60 backdrop-blur-md border border-white/50 transition-all duration-300 hover:-translate-y-1 shadow-sm"
                  title={software.name}
                >
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center font-bold text-sm shadow-md transition-transform group-hover:scale-110"
                    style={{ backgroundColor: software.bgColor, color: software.color, border: `1px solid ${software.color}40` }}
                  >
                    {software.label}
                  </div>
                  <span className="text-[11px] font-medium text-[#26174a] text-center truncate max-w-full">
                    {software.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};
