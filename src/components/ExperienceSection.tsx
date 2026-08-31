import React from 'react';
import { Briefcase, Calendar, CheckCircle2, Sparkles, TrendingUp } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Outer Glass Card styled after the reference image */}
      <div className="glass-card rounded-[2.5rem] p-6 sm:p-10 lg:p-14 relative overflow-hidden">
        
        {/* Section Header with Reference Pill */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12 pb-6 border-b border-white/30">
          <div>
            <div className="mb-2">
              <span className="font-serif-display text-2xl sm:text-3xl font-bold text-white drop-shadow-sm px-6 py-2 rounded-full bg-[#46337a]/80 border border-white/40 shadow-sm inline-block">
                My Experience
              </span>
            </div>
            <p className="text-sm sm:text-base text-[#f5efff] max-w-xl">
              Career milestones, agency partnerships, and high-volume commercial graphic design leadership.
            </p>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 text-xs font-semibold text-white self-start sm:self-auto">
            <TrendingUp className="w-4 h-4 text-emerald-300" />
            <span>4+ Years Continuous Growth</span>
          </div>
        </div>

        {/* Timeline Items matching reference layout with large serif years & milestone points */}
        <div className="space-y-8 lg:space-y-10">
          {EXPERIENCE_TIMELINE.map((item, index) => (
            <div
              key={item.year}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start p-5 sm:p-6 rounded-3xl bg-white/25 hover:bg-white/35 backdrop-blur-md border border-white/40 transition-all duration-300 shadow-sm group"
            >
              {/* Year Column in signature large serif typography */}
              <div className="md:col-span-3 flex md:flex-col items-baseline md:items-start justify-between">
                <span className="font-serif-display text-4xl sm:text-5xl font-bold text-white drop-shadow-sm group-hover:scale-105 transition-transform">
                  {item.year}
                </span>
                <span className="text-xs font-mono font-semibold text-[#291a52] uppercase mt-1 px-2.5 py-0.5 rounded-full bg-white/50">
                  {index === 0 ? 'Current' : 'Milestone'}
                </span>
              </div>

              {/* Role & Achievements Column */}
              <div className="md:col-span-9 space-y-2">
                <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#1e113d]">
                  {item.role}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-[#3b286d]">
                  {item.organization}
                </p>

                {/* Bullets matching reference bullet list */}
                <ul className="space-y-1.5 pt-2">
                  {item.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#241747] leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0 mt-2 shadow-xs" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
};
