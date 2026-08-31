import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { AboutModal } from './components/AboutModal';
import { PortfolioGalleryPage } from './components/PortfolioGalleryPage';
import { Project } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'portfolio'>('home');
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [selectedServicePreset, setSelectedServicePreset] = useState<string | null>(null);

  // Sync with browser hash / history
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#portfolio' || hash === '#gallery') {
        setCurrentPage('portfolio');
      } else {
        setCurrentPage('home');
      }
    };

    // Initial check
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Active section tracker on scroll when on Home page
  useEffect(() => {
    if (currentPage !== 'home') return;

    const sections = ['home', 'about', 'services', 'skills', 'projects', 'experience', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 250;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const navigateToPortfolio = () => {
    window.location.hash = 'portfolio';
    setCurrentPage('portfolio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = (targetSection?: string) => {
    window.location.hash = targetSection && targetSection !== '#home' ? targetSection : 'home';
    setCurrentPage('home');
    
    if (targetSection && targetSection !== '#home') {
      setTimeout(() => {
        const element = document.querySelector(targetSection);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedServicePreset(serviceTitle);
    if (currentPage !== 'home') {
      navigateToHome('#contact');
    } else {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleOrderSimilar = (projectTitle: string) => {
    setSelectedServicePreset(`Custom Design: ${projectTitle}`);
    if (currentPage !== 'home') {
      navigateToHome('#contact');
    } else {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-lavender-canvas text-slate-900 relative selection:bg-[#523d8c] selection:text-white flex flex-col justify-between overflow-x-hidden">
      
      {/* Sticky Top Navigation */}
      <Navbar 
        activeSection={activeSection}
        currentPage={currentPage}
        onNavigateHome={navigateToHome}
        onNavigatePortfolio={navigateToPortfolio}
      />

      {/* Main Page View Switching */}
      <main className="flex-grow">
        {currentPage === 'portfolio' ? (
          /* Dedicated Full Portfolio & Gallery Page */
          <PortfolioGalleryPage
            onBackToHome={() => navigateToHome('#home')}
            onSelectProject={(project) => setSelectedProject(project)}
            onOrderSimilar={handleOrderSimilar}
          />
        ) : (
          /* Comprehensive Home Page */
          <div className="space-y-4">
            {/* 1. Hero Section */}
            <Hero onNavigatePortfolio={navigateToPortfolio} />

            {/* 2. About Me Section */}
            <AboutSection onOpenAboutModal={() => setAboutModalOpen(true)} />

            {/* 3. Services Section */}
            <ServicesSection onSelectService={handleSelectService} />

            {/* 4. Skills & Software Section */}
            <SkillsSection />

            {/* 5. Projects / Portfolio Grid Preview */}
            <ProjectsSection 
              onSelectProject={(project) => setSelectedProject(project)}
              onNavigatePortfolio={navigateToPortfolio}
            />

            {/* 6. Experience Timeline */}
            <ExperienceSection />

            {/* 7. Client Testimonials */}
            <TestimonialsSection />

            {/* 8. Contact Section */}
            <ContactSection selectedServicePreset={selectedServicePreset} />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer 
        onNavigatePortfolio={navigateToPortfolio}
        onNavigateHome={navigateToHome}
      />

      {/* Project Lightbox Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOrderSimilar={handleOrderSimilar}
      />

      {/* About Deep Dive Modal */}
      <AboutModal
        isOpen={aboutModalOpen}
        onClose={() => setAboutModalOpen(false)}
      />

    </div>
  );
}
