import React from 'react';
import { 
  Sparkles, 
  Share2, 
  Layers, 
  Layout, 
  CreditCard, 
  Palette, 
  ArrowRight, 
  Check,
  Zap
} from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-6 h-6" />;
      case 'Share2':
        return <Share2 className="w-6 h-6" />;
      case 'Layers':
        return <Layers className="w-6 h-6" />;
      case 'Layout':
        return <Layout className="w-6 h-6" />;
      case 'CreditCard':
        return <CreditCard className="w-6 h-6" />;
      case 'Palette':
        return <Palette className="w-6 h-6" />;
      default:
        return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/35 border border-white/60 text-xs font-semibold uppercase tracking-wider text-[#26154b]">
          <Zap className="w-3.5 h-3.5 text-[#543b8e]" />
          <span>Professional Offerings</span>
        </div>
        <h2 className="font-serif-display text-4xl sm:text-5xl font-bold tracking-tight text-white drop-shadow-sm">
          Services & Specialties
        </h2>
        <p className="text-base sm:text-lg text-[#f4efff]">
          Tailored graphic design solutions engineered to elevate your brand prestige, engage audiences, and drive measurable client conversions.
        </p>
      </div>

      {/* 6 Service Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {SERVICES.map((service, index) => (
          <div
            id={`service-card-${service.id}`}
            key={service.id}
            className="glass-card glass-card-hover rounded-3xl p-7 sm:p-8 flex flex-col justify-between relative group"
          >
            {/* Popular Badge */}
            {service.popular && (
              <div className="absolute top-5 right-5 px-3 py-1 rounded-full bg-gradient-to-r from-[#4f3c8a] to-[#715bb5] text-white text-xs font-semibold tracking-wide shadow-md border border-white/30">
                Most Requested
              </div>
            )}

            <div>
              {/* Icon Container */}
              <div className="w-14 h-14 rounded-2xl bg-white/60 group-hover:bg-white text-[#3d2c70] flex items-center justify-center shadow-md mb-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 border border-white/80">
                {getIcon(service.icon)}
              </div>

              {/* Number indicator */}
              <div className="text-xs font-mono font-bold text-white/70 mb-1">
                0{index + 1} / SERVICE
              </div>

              {/* Title */}
              <h3 className="font-serif-display text-2xl font-bold text-[#1f133f] mb-3 group-hover:text-black transition-colors">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-[#2d224d] leading-relaxed mb-6 font-normal">
                {service.description}
              </p>

              {/* Deliverables List */}
              <div className="space-y-2 mb-8 pt-4 border-t border-white/30">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#3d2b6b]">
                  Deliverables Include:
                </p>
                <ul className="space-y-1.5">
                  {service.deliverables.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-[#2a1d4a]">
                      <Check className="w-3.5 h-3.5 text-[#543b8e] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action Button */}
            <button
              id={`request-service-${service.id}`}
              onClick={() => onSelectService(service.title)}
              className="w-full py-3 px-4 rounded-2xl bg-white/70 hover:bg-white text-[#2a1b52] font-semibold text-sm flex items-center justify-center gap-2 border border-white shadow-sm transition-all duration-200 group-hover:shadow-md group-hover:translate-x-0.5"
            >
              <span>Request {service.title}</span>
              <ArrowRight className="w-4 h-4 text-[#543b8e] transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        ))}
      </div>

      {/* Custom Packages Callout */}
      <div className="mt-12 p-6 rounded-3xl bg-white/20 backdrop-blur-md border border-white/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <h4 className="font-serif-display text-xl font-bold text-white">Need a Custom Graphic Design Bundle?</h4>
          <p className="text-sm text-white/80">Combine logos, social media templates, and banners for special discounted project rates.</p>
        </div>
        <button
          onClick={() => onSelectService('Full Brand & Social Media Bundle')}
          className="px-6 py-2.5 rounded-full bg-white text-[#2f1f59] font-bold text-sm shadow-md hover:bg-[#f6f2ff] transition-all shrink-0"
        >
          Get Custom Quote
        </button>
      </div>
    </section>
  );
};
