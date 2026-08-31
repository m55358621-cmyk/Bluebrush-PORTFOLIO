import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, 
  Search, 
  Sparkles, 
  Filter, 
  Grid3X3, 
  LayoutGrid, 
  List, 
  Eye, 
  ArrowUpRight, 
  SlidersHorizontal, 
  X, 
  Palette, 
  Send,
  Layers,
  CheckCircle2
} from 'lucide-react';
import { PROJECTS, DESIGNER_INFO } from '../data/portfolioData';
import { Project, ProjectCategory } from '../types';

interface PortfolioGalleryPageProps {
  onBackToHome: () => void;
  onSelectProject: (project: Project) => void;
  onOrderSimilar: (projectTitle: string) => void;
}

export const PortfolioGalleryPage: React.FC<PortfolioGalleryPageProps> = ({
  onBackToHome,
  onSelectProject,
  onOrderSimilar,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('ALL');
  const [selectedTool, setSelectedTool] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'alphabetical'>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'masonry' | 'list'>('grid');

  const categories: ProjectCategory[] = [
    'ALL',
    'LOGOS',
    'SOCIAL MEDIA',
    'FLYERS',
    'BANNERS',
    'BRANDING',
  ];

  const toolsList = ['ALL', 'Photoshop', 'Illustrator', 'Canva', 'InDesign', 'Figma'];

  // Filter & sort logic
  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((p) => {
      // Category filter
      if (selectedCategory !== 'ALL' && p.category !== selectedCategory) {
        return false;
      }
      // Tool filter
      if (selectedTool !== 'ALL' && !p.tools.some(t => t.toLowerCase() === selectedTool.toLowerCase())) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = p.title.toLowerCase().includes(q);
        const matchesDesc = p.description.toLowerCase().includes(q) || p.fullDescription.toLowerCase().includes(q);
        const matchesClient = p.client.toLowerCase().includes(q);
        const matchesTool = p.tools.some((t) => t.toLowerCase().includes(q));
        const matchesCategory = p.categoryLabel.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDesc && !matchesClient && !matchesTool && !matchesCategory) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'featured') {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return 0;
      }
      if (sortBy === 'newest') {
        return parseInt(b.year) - parseInt(a.year);
      }
      if (sortBy === 'alphabetical') {
        return a.title.localeCompare(b.title);
      }
      return 0;
    });
  }, [selectedCategory, selectedTool, searchQuery, sortBy]);

  // Compute category counts for pills
  const getCategoryCount = (cat: ProjectCategory) => {
    if (cat === 'ALL') return PROJECTS.length;
    return PROJECTS.filter(p => p.category === cat).length;
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('ALL');
    setSelectedTool('ALL');
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 animate-in fade-in duration-300">
      
      {/* Top Header & Breadcrumb Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/30">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-3">
          <button
            id="gallery-back-home-btn"
            onClick={onBackToHome}
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/30 hover:bg-white text-[#25164d] hover:text-[#180f33] font-semibold text-sm backdrop-blur-md border border-white/60 shadow-sm transition-all duration-300 hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Home</span>
          </button>
          <span className="text-white/60 font-medium">/</span>
          <span className="text-sm font-semibold text-white/90">Portfolio Gallery</span>
        </div>

        {/* Live Work Counter Badge */}
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/25 backdrop-blur-md border border-white/40 text-xs font-semibold text-white self-start md:self-auto">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{PROJECTS.length} Commercial Works in Archive</span>
        </div>
      </div>

      {/* Main Showcase Header Banner */}
      <div className="glass-card rounded-[2.5rem] p-6 sm:p-10 lg:p-12 relative overflow-hidden">
        {/* Decorative glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/40 border border-white/60 text-xs font-bold uppercase tracking-wider text-[#26154d]">
            <Sparkles className="w-3.5 h-3.5 text-[#543b8e]" />
            <span>Complete Work Showcase</span>
          </div>
          
          <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
            Graphic Design Portfolio <br />
            <span className="italic font-normal text-[#f4efff]">& Visual Work Gallery</span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-[#f3eeff] leading-relaxed">
            Explore {DESIGNER_INFO.name}'s comprehensive archive of custom logos, viral social media carousels, advertising posters, commercial flyers, and cohesive branding packages.
          </p>

          {/* Quick Filter Highlights */}
          <div className="pt-2 flex flex-wrap gap-2 text-xs font-medium text-white/90">
            <span className="px-3 py-1 rounded-full bg-white/20 border border-white/30">✓ Vector Source Files Included</span>
            <span className="px-3 py-1 rounded-full bg-white/20 border border-white/30">✓ 300 DPI Print-Ready Assets</span>
            <span className="px-3 py-1 rounded-full bg-white/20 border border-white/30">✓ Commercial Licensing</span>
          </div>
        </div>
      </div>

      {/* Search, Filter, View Controls Bar */}
      <div className="glass-card rounded-3xl p-5 sm:p-6 space-y-5">
        
        {/* Search & Layout Row */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Search Input Box */}
          <div className="relative flex-grow max-w-xl">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-[#513b86]" />
            <input
              id="gallery-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by keyword, client, tool (e.g. Photoshop, Minimalist, Logo)..."
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white/80 focus:bg-white text-[#211444] placeholder:text-[#523d88]/60 text-sm font-medium border border-white focus:outline-none focus:ring-2 focus:ring-[#37236a] shadow-inner transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-500 hover:text-slate-900"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Controls Right: Sort & Layout Mode */}
          <div className="flex items-center gap-3 justify-between md:justify-end">
            
            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-white/80 hidden sm:inline">Sort:</span>
              <select
                id="gallery-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Sort projects"
                className="px-3.5 py-2.5 rounded-xl bg-white/35 backdrop-blur-md text-[#231548] text-xs sm:text-sm font-semibold border border-white/60 focus:outline-none focus:ring-2 focus:ring-purple-300"
              >
                <option value="featured">Featured First</option>
                <option value="newest">Newest (2025 - 2024)</option>
                <option value="alphabetical">Title (A - Z)</option>
              </select>
            </div>

            {/* Layout Switchers */}
            <div className="flex items-center gap-1 p-1 rounded-xl bg-white/30 backdrop-blur-md border border-white/50">
              <button
                id="gallery-view-grid"
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#2a1a54] shadow-sm scale-105'
                    : 'text-white/80 hover:text-white'
                }`}
                title="Grid View (3 Columns)"
                aria-label="Grid View"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                id="gallery-view-masonry"
                onClick={() => setViewMode('masonry')}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === 'masonry'
                    ? 'bg-white text-[#2a1a54] shadow-sm scale-105'
                    : 'text-white/80 hover:text-white'
                }`}
                title="Dynamic Aspect Ratio View"
                aria-label="Dynamic Aspect Ratio View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                id="gallery-view-list"
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === 'list'
                    ? 'bg-white text-[#2a1a54] shadow-sm scale-105'
                    : 'text-white/80 hover:text-white'
                }`}
                title="Detailed List Showcase"
                aria-label="Detailed List Showcase"
              >
                <List className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

        {/* Category Pills & Tool Filters Row */}
        <div className="pt-3 border-t border-white/20 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none no-scrollbar">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              const count = getCategoryCount(cat);
              return (
                <button
                  id={`gallery-cat-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all whitespace-nowrap flex items-center gap-2 ${
                    isSelected
                      ? 'bg-white text-[#251548] shadow-md scale-105 border border-white'
                      : 'bg-white/25 text-white hover:bg-white/40 border border-white/30'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${isSelected ? 'bg-[#ede5ff] text-[#251548]' : 'bg-white/20 text-white'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Software / Tools Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none no-scrollbar self-start lg:self-auto">
            <span className="text-xs font-semibold text-white/80 mr-1 flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Tool:</span>
            </span>
            {toolsList.map((tool) => {
              const isSelected = selectedTool === tool;
              return (
                <button
                  key={tool}
                  onClick={() => setSelectedTool(tool)}
                  className={`px-3 py-1 rounded-xl text-xs font-medium transition-all whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#291752] text-white shadow-sm border border-purple-300'
                      : 'bg-white/20 text-white/90 hover:bg-white/30 border border-white/25'
                  }`}
                >
                  {tool}
                </button>
              );
            })}
          </div>

        </div>

      </div>

      {/* Active Filter Indicators & Reset CTA */}
      <div className="flex items-center justify-between text-xs text-white/90 px-2">
        <div className="flex items-center gap-2">
          <span>Showing <strong className="text-white font-bold">{filteredProjects.length}</strong> of {PROJECTS.length} portfolio items</span>
          {(selectedCategory !== 'ALL' || selectedTool !== 'ALL' || searchQuery.trim()) && (
            <span className="px-2 py-0.5 rounded-md bg-white/20 border border-white/30 text-[11px]">
              Filtered results
            </span>
          )}
        </div>

        {(selectedCategory !== 'ALL' || selectedTool !== 'ALL' || searchQuery.trim()) && (
          <button
            onClick={handleResetFilters}
            className="text-xs font-bold text-white underline hover:text-[#ede5ff] transition-colors"
          >
            Reset all filters
          </button>
        )}
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <div className="glass-card rounded-3xl p-12 text-center space-y-4 max-w-lg mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-white/30 border border-white/50 mx-auto flex items-center justify-center text-[#2f1c5c]">
            <Search className="w-7 h-7" />
          </div>
          <h3 className="font-serif-display text-2xl font-bold text-white">No projects found</h3>
          <p className="text-xs sm:text-sm text-white/80">
            No design projects matched your filter criteria "{searchQuery || selectedCategory || selectedTool}". Try resetting or searching a different keyword.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-6 py-2.5 rounded-full bg-white text-[#2a1a54] font-bold text-xs sm:text-sm shadow-md hover:bg-[#f5f0ff] transition-all"
          >
            Clear Search & Reset
          </button>
        </div>
      )}

      {/* 1. GRID VIEW (Default 3-Column Modern Grid) */}
      {viewMode === 'grid' && filteredProjects.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              id={`gallery-card-${project.id}`}
              key={project.id}
              className="group relative rounded-3xl overflow-hidden bg-white/40 backdrop-blur-md border-2 border-white/60 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2d1b54]">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-108"
                  loading="lazy"
                />
                
                {/* Category Pill Tag */}
                <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-bold tracking-wider uppercase border border-white/20">
                  {project.categoryLabel}
                </div>

                {/* Tools Badges */}
                <div className="absolute top-3.5 right-3.5 flex items-center gap-1">
                  <span className="px-2.5 py-0.5 rounded-md bg-white/90 text-[#25174a] text-[10px] font-bold shadow-sm">
                    {project.tools[0]}
                  </span>
                </div>

                {/* Hover Overlay with Lightbox trigger */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1b0e36]/90 via-[#1b0e36]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="px-5 py-2.5 rounded-full bg-white text-[#2a1a54] font-bold text-xs sm:text-sm shadow-xl flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:scale-105"
                  >
                    <Eye className="w-4 h-4 text-[#543b8e]" />
                    <span>View Case Study</span>
                  </button>
                </div>
              </div>

              {/* Card Body */}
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

                {/* Bottom Row */}
                <div className="pt-3 border-t border-white/30 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {project.colorPalette.slice(0, 3).map((col, i) => (
                      <span
                        key={i}
                        className="w-3.5 h-3.5 rounded-full border border-white/60 shadow-xs"
                        style={{ backgroundColor: col }}
                        title={col}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onOrderSimilar(project.title)}
                      className="px-3 py-1.5 rounded-xl bg-white/60 hover:bg-white text-[#261548] text-xs font-semibold transition-all shadow-xs"
                      title="Request similar custom design"
                    >
                      Inquire Similar
                    </button>
                    <button
                      onClick={() => onSelectProject(project)}
                      className="p-1.5 rounded-xl bg-[#261548] text-white hover:bg-black transition-colors"
                      title="View Details"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>
      )}

      {/* 2. MASONRY VIEW (Dynamic aspect ratios) */}
      {viewMode === 'masonry' && filteredProjects.length > 0 && (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredProjects.map((project) => {
            const aspectClasses = 
              project.aspectRatio === 'portrait' ? 'aspect-[3/4]' :
              project.aspectRatio === 'landscape' ? 'aspect-[16/10]' : 'aspect-square';

            return (
              <div
                key={project.id}
                className="group break-inside-avoid rounded-3xl overflow-hidden bg-white/40 backdrop-blur-md border-2 border-white/60 shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col"
              >
                <div className={`relative ${aspectClasses} w-full overflow-hidden bg-[#2d1b54]`}>
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-108"
                    loading="lazy"
                  />
                  <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-bold tracking-wider uppercase border border-white/20">
                    {project.categoryLabel}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1b0e36]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="w-full py-2.5 rounded-xl bg-white text-[#2a1a54] font-bold text-xs shadow-xl flex items-center justify-center gap-2"
                    >
                      <Eye className="w-4 h-4 text-[#543b8e]" />
                      <span>Expand Case Study</span>
                    </button>
                  </div>
                </div>

                <div className="p-5 space-y-3 bg-white/20">
                  <div className="flex items-center justify-between text-xs text-white/80">
                    <span>{project.client}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="font-serif-display text-lg font-bold text-[#1a0f35]">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#2c1e4c] leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="pt-2 border-t border-white/25 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      {project.tools.map((t, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded-md bg-white/50 text-[#25164d] text-[10px] font-bold">
                          {t}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => onSelectProject(project)}
                      className="text-xs font-bold text-[#231548] flex items-center gap-1 hover:underline"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 3. DETAILED LIST SHOWCASE VIEW */}
      {viewMode === 'list' && filteredProjects.length > 0 && (
        <div className="space-y-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-3xl overflow-hidden bg-white/40 backdrop-blur-md border-2 border-white/60 shadow-lg hover:shadow-2xl transition-all duration-300 p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            >
              {/* Preview Thumbnail */}
              <div className="md:col-span-4 relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#2d1b54] shadow-inner">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold tracking-wider uppercase border border-white/20">
                  {project.categoryLabel}
                </div>
              </div>

              {/* Text Description & Metadata */}
              <div className="md:col-span-8 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs text-white/80 mb-1">
                    <span className="font-semibold text-white">{project.client}</span>
                    <span>Year {project.year}</span>
                  </div>
                  <h3 className="font-serif-display text-2xl font-bold text-[#1a0f35] group-hover:text-black transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#2a1c49] mt-2 leading-relaxed">
                    {project.fullDescription || project.description}
                  </p>
                </div>

                {/* Deliverables / Tools / Actions */}
                <div className="pt-3 border-t border-white/30 flex flex-wrap items-center justify-between gap-3">
                  
                  {/* Tool chips & Color Palette */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      {project.tools.map((t, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded-lg bg-white/60 text-[#251548] text-xs font-bold shadow-xs">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="hidden sm:flex items-center gap-1 pl-2 border-l border-white/40">
                      {project.colorPalette.map((col, i) => (
                        <span
                          key={i}
                          className="w-3.5 h-3.5 rounded-full border border-white/60 shadow-xs"
                          style={{ backgroundColor: col }}
                          title={col}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onOrderSimilar(project.title)}
                      className="px-4 py-2 rounded-full bg-white/70 hover:bg-white text-[#2a1a54] font-semibold text-xs transition-all shadow-sm"
                    >
                      Inquire Similar
                    </button>
                    <button
                      onClick={() => onSelectProject(project)}
                      className="px-5 py-2 rounded-full bg-[#2a1a54] text-white font-bold text-xs flex items-center gap-1.5 hover:bg-black transition-all shadow-md"
                    >
                      <span>Full Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>

              </div>

            </div>
          ))}
        </div>
      )}

      {/* Bottom Conversion Banner */}
      <div className="glass-card rounded-[2.5rem] p-8 sm:p-12 text-center relative overflow-hidden space-y-6">
        <div className="w-14 h-14 rounded-2xl bg-white/50 text-[#37236b] flex items-center justify-center mx-auto shadow-md">
          <Send className="w-7 h-7" />
        </div>
        
        <div className="max-w-xl mx-auto space-y-2">
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-white">
            Have a Specific Project in Mind?
          </h2>
          <p className="text-sm sm:text-base text-[#f5efff]">
            Whether you need an entire brand identity overhaul, custom social media templates, or promotional poster campaigns, Memoona is ready to bring your vision to life.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={() => onOrderSimilar('Custom Design Project')}
            className="px-8 py-3.5 rounded-full bg-white text-[#2a1954] font-bold text-sm shadow-xl hover:bg-[#f6f2ff] hover:scale-105 transition-all"
          >
            Start a Custom Project
          </button>
          
          <button
            onClick={onBackToHome}
            className="px-8 py-3.5 rounded-full bg-white/25 hover:bg-white/40 text-white font-semibold text-sm border border-white/50 transition-all"
          >
            Return to Homepage
          </button>
        </div>
      </div>

    </div>
  );
};
