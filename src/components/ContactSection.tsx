import React, { useState, useEffect } from 'react';
import { 
  Send, 
  Mail, 
  Instagram, 
  ExternalLink, 
  CheckCircle2, 
  Copy, 
  Sparkles, 
  MessageSquare,
  Clock,
  ShieldCheck,
  Check
} from 'lucide-react';
import { DESIGNER_INFO, SERVICES } from '../data/portfolioData';

interface ContactSectionProps {
  selectedServicePreset?: string | null;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ selectedServicePreset }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Logo Design',
    budget: '$300 - $800',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (selectedServicePreset) {
      setFormData((prev) => ({ ...prev, projectType: selectedServicePreset }));
    }
  }, [selectedServicePreset]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate reliable delivery feedback
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 900);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(DESIGNER_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      projectType: 'Logo Design',
      budget: '$300 - $800',
      message: '',
    });
    setSubmitted(false);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      <div className="glass-card rounded-[2.5rem] p-6 sm:p-10 lg:p-14 relative overflow-hidden">
        
        {/* Background glow */}
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Heading, Direct Channels & Freelance Platforms */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/40 border border-white/60 text-xs font-semibold uppercase tracking-wider text-[#291752]">
              <Sparkles className="w-3.5 h-3.5 text-[#543b8e]" />
              <span>Get In Touch</span>
            </div>

            {/* Requested exact contact heading */}
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight drop-shadow-sm">
              Let's Create Something Amazing Together
            </h2>

            <p className="text-sm sm:text-base text-[#f5efff] leading-relaxed">
              Have an upcoming branding campaign, social media overhaul, or flyer design project? Send a message below or email me directly.
            </p>

            {/* Direct Contact Cards */}
            <div className="space-y-3 pt-2">
              
              {/* Email Card with One-Click Copy and Direct Mailto */}
              <div className="p-4 rounded-2xl bg-white/30 backdrop-blur-md border border-white/50 flex items-center justify-between shadow-sm">
                <a 
                  href={`mailto:${DESIGNER_INFO.email}?subject=Design%20Project%20Inquiry`}
                  className="flex items-center gap-3 group hover:opacity-90 transition-opacity"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/70 text-[#4c3584] flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-white/80 font-medium">Direct Email</p>
                    <p className="text-xs sm:text-sm font-bold text-[#231548] font-mono">{DESIGNER_INFO.email}</p>
                  </div>
                </a>
                <div className="flex items-center gap-1.5">
                  <a
                    href={`mailto:${DESIGNER_INFO.email}?subject=Design%20Project%20Inquiry`}
                    className="p-2 rounded-xl bg-white/40 hover:bg-white text-[#2a1a54] transition-all text-xs font-semibold"
                    title="Send Email"
                  >
                    <Send className="w-4 h-4" />
                  </a>
                  <button
                    id="copy-email-btn"
                    onClick={handleCopyEmail}
                    className="p-2 rounded-xl bg-white/50 hover:bg-white text-[#2a1a54] transition-all"
                    title="Copy email to clipboard"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Status / Quick Guarantee Card */}
              <div className="p-4 rounded-2xl bg-white/20 backdrop-blur-md border border-white/40 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#231548]">
                  <Sparkles className="w-4 h-4 text-[#543b8e]" />
                  <span>Direct Communication Guarantee</span>
                </div>
                <p className="text-xs text-white/90 leading-relaxed">
                  Every message goes straight to Memoona Mushtaq. Fast estimates, transparent deliverables, and high-priority turnaround.
                </p>
              </div>

            </div>

            {/* Response Time Badge */}
            <div className="flex items-center gap-2 text-xs text-white/90 pt-2">
              <Clock className="w-4 h-4 text-white/80" />
              <span>Typical response time: Under 2 hours during active business hours</span>
            </div>

          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-[2rem] bg-white/40 backdrop-blur-xl border-2 border-white shadow-xl">
              
              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#1f1142]">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 max-w-md mx-auto">
                    Thank you, <span className="font-bold text-[#453177]">{formData.name}</span>. I've received your project inquiry and will reply to <span className="font-bold text-[#453177]">{formData.email}</span> within 2-4 hours.
                  </p>
                  <button
                    onClick={resetForm}
                    className="mt-4 px-6 py-2.5 rounded-full bg-[#3e2b70] text-white font-bold text-sm hover:bg-[#301f5c] transition-all shadow-md"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name Input */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="text-xs font-bold uppercase tracking-wider text-[#26154e]">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Elena Parker"
                        className="w-full px-4 py-3 rounded-2xl bg-white/70 border border-white text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#523d8c] focus:bg-white transition-all shadow-inner"
                      />
                    </div>

                    {/* Email Input */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="text-xs font-bold uppercase tracking-wider text-[#26154e]">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. elena@company.com"
                        className="w-full px-4 py-3 rounded-2xl bg-white/70 border border-white text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#523d8c] focus:bg-white transition-all shadow-inner"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Project Type Dropdown */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact-project-type" className="text-xs font-bold uppercase tracking-wider text-[#26154e]">
                        Project Type *
                      </label>
                      <select
                        id="contact-project-type"
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-white/70 border border-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#523d8c] focus:bg-white transition-all shadow-inner"
                      >
                        <option value="Logo Design">Logo Design</option>
                        <option value="Social Media Post Design">Social Media Post Design</option>
                        <option value="Flyer & Poster Design">Flyer & Poster Design</option>
                        <option value="Banner Design">Banner Design</option>
                        <option value="Business Card Design">Business Card Design</option>
                        <option value="Branding & Visual Identity">Branding & Visual Identity</option>
                        <option value="Full Brand & Social Media Bundle">Full Brand & Social Bundle</option>
                        <option value="Other Custom Project">Other Custom Project</option>
                      </select>
                    </div>

                    {/* Estimated Budget */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact-budget" className="text-xs font-bold uppercase tracking-wider text-[#26154e]">
                        Estimated Budget
                      </label>
                      <select
                        id="contact-budget"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-white/70 border border-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#523d8c] focus:bg-white transition-all shadow-inner"
                      >
                        <option value="Under $300">Under $300</option>
                        <option value="$300 - $800">$300 - $800</option>
                        <option value="$800 - $1,500">$800 - $1,500</option>
                        <option value="$1,500+">$1,500+</option>
                      </select>
                    </div>
                  </div>

                  {/* Message Textarea */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="text-xs font-bold uppercase tracking-wider text-[#26154e]">
                      Project Details & Goals *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your brand, timeline, design preferences, or specific deliverables..."
                      className="w-full px-4 py-3 rounded-2xl bg-white/70 border border-white text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#523d8c] focus:bg-white transition-all shadow-inner resize-none"
                    />
                  </div>

                  {/* Send Message Button */}
                  <button
                    id="contact-submit-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-2xl bg-[#342261] hover:bg-[#261649] text-white font-bold text-base shadow-xl flex items-center justify-center gap-2.5 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-75"
                  >
                    {isSubmitting ? (
                      <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-2 text-xs text-[#2c1d54] pt-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-700" />
                    <span>Your privacy is protected. Non-Disclosure Agreement (NDA) supported.</span>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>

    </section>
  );
};
