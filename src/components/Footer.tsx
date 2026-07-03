import React from 'react';
import { Compass, Facebook, Instagram, Linkedin, Youtube, Phone, Mail, MapPin } from 'lucide-react';

interface FooterProps {
  setView: (view: string) => void;
}

export default function Footer({ setView }: FooterProps) {
  const handleLinkClick = (targetId: string) => {
    setView('home');
    setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  return (
    <footer className="bg-[#0F2D52] text-white pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      {/* Visual background elements */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute -top-12 -left-12 w-64 h-64 rounded-full border border-white" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-16">
          {/* Column 1: Brand Signature */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <span className="p-2.5 rounded-xl bg-white text-[#0F2D52]">
                <Compass className="w-6 h-6" />
              </span>
              <div>
                <span className="block font-sans font-black text-xl tracking-wider uppercase text-white leading-none">
                  Aura
                </span>
                <span className="block text-[9px] tracking-widest uppercase font-mono text-[#D4AF37] mt-0.5">
                  Premium Estates
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-400 font-sans font-light leading-relaxed">
              Curating architectural masterpieces, luxury plots, and tech-enabled hybrid corporate hubs globally since 2016.
            </p>

            {/* Social Grid */}
            <div className="flex space-x-3.5">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-gray-300 hover:text-white transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-gray-300 hover:text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-gray-300 hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-gray-300 hover:text-white transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-5">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#D4AF37]">
              Quick Links
            </h4>
            <div className="flex flex-col space-y-3 text-xs font-semibold text-gray-400">
              <button onClick={() => handleLinkClick('hero')} className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer">Home Hub</button>
              <button onClick={() => handleLinkClick('properties')} className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer">Properties Catalog</button>
              <button onClick={() => handleLinkClick('categories')} className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer">Property Segments</button>
              <button onClick={() => handleLinkClick('projects')} className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer">Architectural Launches</button>
              <button onClick={() => handleLinkClick('blogs')} className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer">Company Digest</button>
            </div>
          </div>

          {/* Column 3: Portfolios & Services */}
          <div className="space-y-5">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#D4AF37]">
              Advisory Portfolios
            </h4>
            <div className="flex flex-col space-y-3 text-xs text-gray-400 font-medium">
              <span>High-End Villa Acquisitions</span>
              <span>Rooftop Penthouse Brokerage</span>
              <span>Asset Valuations & Appraisals</span>
              <span>Corporate Tech Hub Leasing</span>
              <span>Fast-track Bank Credit Sanctions</span>
            </div>
          </div>

          {/* Column 4: Contact & Map Anchor */}
          <div className="space-y-5">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#D4AF37]">
              Registry Chambers
            </h4>
            <div className="space-y-4 text-xs text-gray-400 font-light">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>Level 84, The Obsidian Tower, Beverly Hills, CA</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a href="tel:+15552345678" className="hover:text-white font-mono font-bold">+1 (555) 234-5678</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a href="mailto:concierge@auraestates.com" className="hover:text-white">concierge@auraestates.com</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-gray-500 font-medium tracking-wide">
          <span>
            © 2026 Aura Premium Estates Registry. All rights reserved globally.
          </span>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <a href="#privacy" className="hover:text-white">Privacy Clearance</a>
            <a href="#terms" className="hover:text-white">Escrow Terms</a>
            <a href="#refund" className="hover:text-white">Refund Protocols</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
