import React from 'react';
import { Star, Quote, Sparkles, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/35 border border-white/60 text-xs font-semibold uppercase tracking-wider text-[#26154b]">
          <Sparkles className="w-3.5 h-3.5 text-[#543b8e]" />
          <span>Client Feedback</span>
        </div>
        <h2 className="font-serif-display text-3xl sm:text-4xl font-bold tracking-tight text-white drop-shadow-sm">
          Trusted By Brands & Founders
        </h2>
        <p className="text-sm sm:text-base text-[#f2ecff]">
          Verified reviews from founders, brands, and creative partners.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((test) => (
          <div
            key={test.id}
            className="glass-card glass-card-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative group"
          >
            <div>
              {/* Top rating & Platform Badge */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1 text-amber-300">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-300" />
                  ))}
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-white/70 text-[#301f5c] text-[11px] font-bold shadow-xs">
                  {test.platform}
                </span>
              </div>

              {/* Review text */}
              <p className="text-xs sm:text-sm text-[#25174a] leading-relaxed italic mb-6">
                "{test.comment}"
              </p>
            </div>

            {/* Client Profile */}
            <div className="flex items-center gap-3 pt-4 border-t border-white/30">
              <img
                src={test.avatar}
                alt={test.clientName}
                className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm"
              />
              <div>
                <h4 className="font-serif-display font-bold text-sm text-[#1b1039]">
                  {test.clientName}
                </h4>
                <p className="text-[11px] text-[#422e70] font-medium">
                  {test.role}
                </p>
              </div>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
};
