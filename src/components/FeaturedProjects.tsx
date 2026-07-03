import React, { useState } from 'react';
import { Landmark, Calendar, MapPin, Sparkles, CheckSquare, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';

interface FeaturedProjectsProps {
  projects: Project[];
}

export default function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projectInquirySubmitted, setProjectInquirySubmitted] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleProjectInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProject) return;

    // Save lead
    const existingLeads = JSON.parse(localStorage.getItem('aura_leads') || '[]');
    const newLead = {
      id: `lead-${Date.now()}`,
      name: inquiryName,
      phone: inquiryPhone,
      email: '',
      city: selectedProject.location,
      requirement: `Project Launch: ${selectedProject.name}`,
      message: `Requesting brochure documentation, floor elevations, and price listings for project "${selectedProject.name}".`,
      date: new Date().toLocaleDateString(),
      status: 'New'
    };
    
    localStorage.setItem('aura_leads', JSON.stringify([newLead, ...existingLeads]));

    setProjectInquirySubmitted(true);
    setInquiryName('');
    setInquiryPhone('');
    setTimeout(() => {
      setProjectInquirySubmitted(false);
      setSelectedProject(null);
    }, 3000);
  };

  return (
    <section id="projects" className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[10px] tracking-widest uppercase font-mono text-[#D4AF37] block mb-2 font-bold">
            ARCHITECTURAL VENTURES
          </span>
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-[#0F2D52] tracking-tight leading-none">
            Featured Premium Launches & Townships
          </h2>
          <div className="w-16 h-1 bg-[#D4AF37] mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((proj, index) => (
            <motion.div
              key={proj.id}
              id={`project-card-${proj.id}`}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-2xl transition-all duration-300 flex flex-col h-full group"
            >
              {/* Image Frame */}
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                <img
                  src={proj.image}
                  alt={proj.name}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-750"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white bg-[#0F2D52] rounded-full">
                    Premium Township
                  </span>
                </div>
              </div>

              {/* Content Card Details */}
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-widest block mb-1">
                  {proj.builderName}
                </span>

                <h3 className="font-sans font-bold text-xl text-gray-950 mb-1 leading-tight group-hover:text-[#D4AF37] transition-colors">
                  {proj.name}
                </h3>

                <p className="text-xs text-gray-400 flex items-center gap-1 mb-4 font-sans font-light">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                  {proj.location}
                </p>

                <p className="text-xs text-gray-500 font-sans font-light leading-relaxed mb-6">
                  {proj.description}
                </p>

                {/* Amenities pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {proj.amenities.slice(0, 3).map((amenity, idx) => (
                    <span key={idx} className="text-[9px] font-bold font-mono text-gray-500 bg-gray-50 px-2 py-0.5 rounded border border-gray-100 uppercase tracking-wider">
                      {amenity}
                    </span>
                  ))}
                </div>

                <div className="border-t border-gray-100 my-auto pt-4" />

                <div className="flex justify-between items-center mt-4">
                  <div>
                    <span className="text-[9px] font-bold text-gray-400 block uppercase tracking-widest leading-none">Starting Price</span>
                    <span className="text-lg font-sans font-bold text-[#0F2D52]">{formatPrice(proj.startingPrice)}</span>
                  </div>

                  <div className="text-right">
                    <span className="text-[9px] font-bold text-gray-400 block uppercase tracking-widest leading-none">Possession</span>
                    <span className="text-xs font-semibold text-gray-700">{proj.possessionDate}</span>
                  </div>
                </div>

                <button
                  id={`btn-view-project-${proj.id}`}
                  onClick={() => setSelectedProject(proj)}
                  className="w-full py-2.5 mt-6 rounded-lg bg-[#0F2D52] hover:bg-[#1a3f6c] text-white text-xs font-semibold uppercase tracking-wider transition-colors text-center cursor-pointer flex items-center justify-center gap-1"
                >
                  <Landmark className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Request Brochure
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Brochure Inquiry Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black"
              onClick={() => setSelectedProject(null)}
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-100 z-10"
            >
              <button
                id="btn-close-project-modal"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-400 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest block mb-1">
                PREMIUM VENTURE PORTAL
              </span>
              <h3 className="font-sans font-bold text-xl text-[#0F2D52] mb-1">
                Download "{selectedProject.name}" Brochure
              </h3>
              <p className="text-xs text-gray-400 mb-6 font-sans">
                Enter your licensed cell credentials to unlock 50-page high-definition engineering blueprints.
              </p>

              <form onSubmit={handleProjectInquiry} className="space-y-4 text-xs font-semibold">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1.5">Your Name</label>
                  <input
                    id="project-inquiry-name"
                    type="text"
                    required
                    placeholder="Full Name"
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 focus:border-[#0F2D52] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1.5">Phone Number</label>
                  <input
                    id="project-inquiry-phone"
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={inquiryPhone}
                    onChange={(e) => setInquiryPhone(e.target.value)}
                    className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 focus:border-[#0F2D52] outline-none"
                  />
                </div>

                <button
                  id="btn-project-submit"
                  type="submit"
                  className="w-full py-3 bg-[#D4AF37] hover:bg-[#c29e2e] text-white rounded-lg font-bold uppercase tracking-wider cursor-pointer shadow-md flex items-center justify-center gap-1"
                >
                  <CheckSquare className="w-4 h-4" />
                  Register & Request Dossier
                </button>

                <AnimatePresence>
                  {projectInquirySubmitted && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="p-3 bg-emerald-50 text-emerald-800 text-[11px] font-medium rounded-lg border border-emerald-100 flex gap-2 items-start"
                    >
                      <Sparkles className="w-4.5 h-4.5 text-emerald-550 shrink-0" style={{ color: '#10B981' }} />
                      <span>
                        Dossier registered successfully! The download link has been beamed to your mobile device.
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
