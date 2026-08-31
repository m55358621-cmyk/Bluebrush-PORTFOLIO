import React, { useState } from 'react';
import { Eye, Sparkles, Filter, ArrowUpRight, Palette } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project, ProjectCategory } from '../types';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
  onNavigatePortfolio?: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject, onNavigatePortfolio }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('ALL');

  const categories: ProjectCategory[] = [
    'ALL',
    'LOGOS',
    'SOCIAL MEDIA',
    'FLYERS',
    'BANNERS',
    'BRANDING',
  ];

  const filteredProjects = activeCategory === 'ALL'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Outer Card with reference styling "My Project" */}
      <div className="glass-card rounded-[2.5rem] p-6 sm:p-10 lg:p-12 relative overflow-hidden">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-white/30">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/40 border border-white/60 text-xs font-semibold uppercase tracking-wider text-[#26154d] mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#543b8e]" />
              <span>Creative Showcase</span>
            </div>
            {/* Reference image exact title styling: "My Project" */}
            <h2 className="font-serif-display text-4xl sm:text-5xl font-bold tracking-tight text-white drop-shadow-sm">
              My Projects
            </h2>
            <p className="text-sm sm:text-base text-[#f2ecff] mt-2 max-w-xl">
              A curated collection of commercial branding, social campaigns, advertising posters, and vector identities engineered for real-world impact.
            </p>
          </div>

          {/* Project count indicator and full portfolio gallery navigation */}
          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            {onNavigatePortfolio && (
              <button
                id="projects-view-all-gallery-btn"
                onClick={() => {
                  onNavigatePortfolio();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-5 py-2.5 rounded-2xl bg-white text-[#2b1b58] hover:bg-[#f6f2ff] text-xs font-bold shadow-md hover:scale-105 transition-all flex items-center gap-2 border border-white"
              >
                <span>View Full Portfolio Page</span>
                <ArrowUpRight className="w-4 h-4 text-[#543b8e]" />
              </button>
            )}
            <div className="px-4 py-2.5 rounded-2xl bg-white/25 backdrop-blur-md border border-white/40 text-xs font-medium text-white flex items-center gap-2 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>Showing {filteredProjects.length} Works</span>
            </div>
          </div>
        </div>

        {/* Category Filters matching requested filter categories */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none no-scrollbar">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                id={`filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all whitespace-nowrap ${
                  isSelected
                    ? 'bg-white text-[#2a1a54] shadow-md scale-105 border border-white'
                    : 'bg-white/25 text-white hover:bg-white/40 border border-white/30'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Responsive Grid (Masonry inspired aesthetic layout) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => {
            const isLandscape = project.aspectRatio === 'landscape';
            const isPortrait = project.aspectRatio === 'portrait';

            return (
              <div
                id={`project-card-${project.id}`}
                key={project.id}
                className="group relative rounded-3xl overflow-hidden bg-white/40 backdrop-blur-md border-2 border-white/60 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                {/* Project Image Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2d1b54]">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-108"
                    loading="lazy"
                  />
                  
                  {/* Category Pill Tag on Image */}
                  <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-bold tracking-wider uppercase border border-white/20">
                    {project.categoryLabel}
                  </div>

                  {/* Tools Badges */}
                  <div className="absolute top-3.5 right-3.5 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="px-2 py-0.5 rounded-md bg-white/90 text-[#25174a] text-[10px] font-bold shadow-sm">
                      {project.tools[0]}
                    </span>
                  </div>

                  {/* Hover Overlay with Quick View Action */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1b0e36]/90 via-[#1b0e36]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                    <button
                      id={`view-project-overlay-${project.id}`}
                      onClick={() => onSelectProject(project)}
                      className="px-5 py-2.5 rounded-full bg-white text-[#2a1a54] font-bold text-xs sm:text-sm shadow-xl flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:scale-105"
                    >
                      <Eye className="w-4 h-4 text-[#543b8e]" />
                      <span>View Project</span>
                    </button>
                  </div>
                </div>

                {/* Card Content Footer */}
                <div className="p-5 sm:p-6 flex flex-col justify-between flex-grow space-y-4 bg-white/20">
                  <div>
                    <div className="flex items-center justify-between text-xs text-white/80 mb-1">
                      <span>{project.client}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="font-serif-display text-xl font-bold text-[#1a0f35] group-hover:text-black transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#2c1e4c] mt-1.5 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Bottom Action Row */}
                  <div className="pt-3 border-t border-white/30 flex items-center justify-between">
                    {/* Color swatches preview */}
                    <div className="flex items-center gap-1">
                      {project.colorPalette.slice(0, 3).map((col, i) => (
                        <span
                          key={i}
                          className="w-3 h-3 rounded-full border border-white/60 shadow-xs"
                          style={{ backgroundColor: col }}
                          title={col}
                        />
                      ))}
                    </div>

                    <button
                      id={`view-project-btn-${project.id}`}
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#231548] hover:text-black group-hover:underline underline-offset-4"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

        {/* Bottom Client Portfolio Callout */}
        <div className="mt-12 p-6 rounded-3xl bg-white/25 border border-white/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/60 flex items-center justify-center text-[#37236b] font-serif-display font-bold">
              ✦
            </div>
            <div>
              <p className="font-bold text-white text-sm sm:text-base">Want a customized graphic design for your brand?</p>
              <p className="text-xs text-white/80">Every project includes full source files, unlimited revisions, and commercial licensing.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {onNavigatePortfolio && (
              <button
                onClick={() => {
                  onNavigatePortfolio();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-5 py-2.5 rounded-full bg-white/20 hover:bg-white/35 text-white font-semibold text-xs sm:text-sm border border-white/40 transition-all whitespace-nowrap"
              >
                Browse Full Portfolio ({PROJECTS.length})
              </button>
            )}
            <a
              href="#contact"
              className="px-6 py-2.5 rounded-full bg-white text-[#2a1954] font-bold text-xs sm:text-sm shadow-md hover:bg-[#f6f2ff] transition-all whitespace-nowrap"
            >
              Start a Project
            </a>
          </div>
        </div>

      </div>

    </section>
  );
};
