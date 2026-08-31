import React, { useState } from 'react';
import { X, ExternalLink, Sparkles, Check, Copy, ArrowRight, Tag, Calendar, User, Layers, Palette } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onOrderSimilar: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onOrderSimilar }) => {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  if (!project) return null;

  const handleCopyColor = (color: string) => {
    navigator.clipboard.writeText(color);
    setCopiedColor(color);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  return (
    <div 
      id="project-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-[#1e133d]/75 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        id="project-modal-content"
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#f8f5ff] rounded-[2.5rem] shadow-2xl border-2 border-white overflow-hidden flex flex-col animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-4 bg-white/80 backdrop-blur-md border-b border-purple-100 z-10">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-[#ede5ff] text-[#4f3889] text-xs font-bold uppercase tracking-wider">
              {project.categoryLabel}
            </span>
            <span className="text-xs text-slate-500 font-mono hidden sm:inline-block">
              Client: {project.client} • {project.year}
            </span>
          </div>

          <button
            id="close-project-modal"
            onClick={onClose}
            className="p-2 rounded-full bg-slate-100 hover:bg-purple-100 text-slate-600 hover:text-[#38236f] transition-all"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
          
          {/* Main Visual Image Showcase */}
          <div className="relative rounded-3xl overflow-hidden bg-[#241747] shadow-lg group border border-purple-100">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full max-h-[500px] object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-medium border border-white/20 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>High Resolution Preview</span>
            </div>
          </div>

          {/* Project Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Title & Narrative */}
            <div className="lg:col-span-8 space-y-4">
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#1e123f] leading-snug">
                {project.title}
              </h2>
              
              <div className="prose prose-purple max-w-none text-slate-700 text-sm sm:text-base leading-relaxed">
                <p className="font-medium text-slate-800">
                  {project.description}
                </p>
                <p>
                  {project.fullDescription}
                </p>
              </div>

              {/* Color Palette Swatches */}
              <div className="pt-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <Palette className="w-3.5 h-3.5" />
                  <span>Color Palette (Click to copy HEX)</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {project.colorPalette.map((color) => (
                    <button
                      key={color}
                      onClick={() => handleCopyColor(color)}
                      className="group flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-purple-300 shadow-sm transition-all text-xs font-mono text-slate-700"
                      title="Copy HEX color code"
                    >
                      <span
                        className="w-4 h-4 rounded-md shadow-inner border border-black/10"
                        style={{ backgroundColor: color }}
                      />
                      <span>{color}</span>
                      {copiedColor === color ? (
                        <Check className="w-3 h-3 text-emerald-600" />
                      ) : (
                        <Copy className="w-3 h-3 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Metadata Card & Action */}
            <div className="lg:col-span-4 p-5 rounded-3xl bg-white border border-purple-100 shadow-sm space-y-5">
              
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="text-slate-500 font-medium flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" /> Client
                  </span>
                  <span className="font-bold text-slate-800">{project.client}</span>
                </div>

                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="text-slate-500 font-medium flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> Year
                  </span>
                  <span className="font-bold text-slate-800">{project.year}</span>
                </div>

                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="text-slate-500 font-medium flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" /> Category
                  </span>
                  <span className="font-bold text-[#4c3587]">{project.categoryLabel}</span>
                </div>
              </div>

              {/* Tools Used */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                  Software Used
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 rounded-lg bg-[#ede6fa] text-[#3e2775] text-xs font-semibold"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Order Similar CTA */}
              <button
                id="modal-order-similar-btn"
                onClick={() => {
                  onClose();
                  onOrderSimilar(project.title);
                }}
                className="w-full py-3 px-4 rounded-2xl bg-[#39246d] hover:bg-[#2c1959] text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
              >
                <span>Hire For Similar Design</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
