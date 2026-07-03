import React, { useState } from 'react';
import { Mail, Phone, MapPin, ClipboardCheck, ArrowRight, MessageSquare, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Lead } from '../types';

interface ContactFormProps {
  onLeadAdded: (lead: Lead) => void;
}

export default function ContactForm({ onLeadAdded }: ContactFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [requirement, setRequirement] = useState('Luxury Villa');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newLead: Lead = {
      id: `lead-${Date.now()}`,
      name,
      phone,
      email,
      city,
      requirement: `Standard Form: ${requirement}`,
      message,
      date: new Date().toLocaleDateString(),
      status: 'New'
    };
    onLeadAdded(newLead);
    setSubmitted(true);
    
    // Reset Form Fields
    setName('');
    setPhone('');
    setEmail('');
    setCity('');
    setMessage('');

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-white overflow-hidden relative border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Block: Contact Info */}
          <div className="space-y-8">
            <div>
              <span className="text-[10px] tracking-widest uppercase font-mono text-[#D4AF37] block mb-2 font-bold">
                COMMUNICATION PORTAL
              </span>
              <h2 className="text-3xl md:text-4xl font-sans font-bold text-[#0F2D52] tracking-tight leading-none">
                Begin Your Journey With Absolute Clarity
              </h2>
              <div className="w-16 h-1 bg-[#D4AF37] mt-6" />
            </div>

            <p className="text-sm text-gray-500 font-sans font-light leading-relaxed">
              Submit your specific structural, stylistic, and location requirements. Our licensed broker division will review your profile and compile customized off-market inventories within 2 hours.
            </p>

            <div className="space-y-5">
              <div className="flex gap-4 items-center">
                <span className="p-3 bg-gray-50 text-[#0F2D52] border border-gray-100 rounded-xl shadow-sm">
                  <Phone className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Licensed Registry Phone</span>
                  <a href="tel:+15552345678" className="text-base font-bold text-gray-950 hover:text-[#D4AF37] transition-colors font-mono">
                    +1 (555) 234-5678
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <span className="p-3 bg-gray-50 text-[#0F2D52] border border-gray-100 rounded-xl shadow-sm">
                  <Mail className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Secure Communication Desk</span>
                  <a href="mailto:concierge@auraestates.com" className="text-base font-bold text-gray-950 hover:text-[#D4AF37] transition-colors font-sans">
                    concierge@auraestates.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <span className="p-3 bg-gray-50 text-[#0F2D52] border border-gray-100 rounded-xl shadow-sm">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Physical Advisory chambers</span>
                  <span className="text-base font-bold text-gray-950 font-sans">
                    Level 84, The Obsidian Tower, Beverly Hills, CA
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Block: Lead Capture Form */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-xl space-y-6">
            <h3 className="text-base font-sans font-extrabold text-[#0F2D52] uppercase tracking-wider flex items-center gap-1.5">
              <ClipboardCheck className="w-4.5 h-4.5 text-[#D4AF37]" />
              Secure Callback Registration
            </h3>

            <form id="main-contact-form" onSubmit={handleSubmit} className="space-y-4 text-xs font-medium">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1.5">Your Full Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 focus:border-[#0F2D52] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1.5">Phone Number</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 focus:border-[#0F2D52] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1.5">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="name@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 focus:border-[#0F2D52] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1.5">Your City</label>
                  <input
                    id="contact-city"
                    type="text"
                    required
                    placeholder="e.g. San Francisco"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 focus:border-[#0F2D52] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1.5">Requirement Segment</label>
                <select
                  id="contact-requirement"
                  value={requirement}
                  onChange={(e) => setRequirement(e.target.value)}
                  className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 focus:border-[#0F2D52] outline-none"
                >
                  <option value="Luxury Villa">Luxury Villa</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Independent House">Independent House</option>
                  <option value="Commercial Shop">Commercial Shop</option>
                  <option value="Office Space">Office Space</option>
                  <option value="Plot">Plot</option>
                  <option value="Farm House">Farm House</option>
                  <option value="Industrial Property">Industrial Property</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1.5">Additional Message</label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  placeholder="Share details like preferred floor elevations, water facing angles, timeline etc."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-gray-50 text-xs py-2 px-3 rounded-lg border border-gray-200 focus:border-[#0F2D52] outline-none resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  id="contact-btn-submit"
                  type="submit"
                  className="flex-grow py-3 rounded-lg bg-[#D4AF37] hover:bg-[#bfa032] text-white font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-[#D4AF37]/20"
                >
                  Submit Callback
                  <ArrowRight className="w-4 h-4" />
                </button>
                
                <div className="flex gap-2 shrink-0">
                  <a
                    id="contact-btn-call"
                    href="tel:+15552345678"
                    className="p-3 bg-[#0F2D52] hover:bg-[#1c3f68] rounded-lg text-white font-medium flex items-center justify-center cursor-pointer"
                    title="Call Now"
                  >
                    <Phone className="w-4.5 h-4.5" />
                  </a>
                  <a
                    id="contact-btn-wa"
                    href="https://wa.me/15552345678"
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 bg-emerald-500 hover:bg-emerald-600 rounded-lg text-white font-medium flex items-center justify-center cursor-pointer"
                    title="WhatsApp Chat"
                  >
                    <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.022-.015-.029-.018-.112-.057a15.22 15.22 0 01-.84-.396c-.343-.162-.647-.282-.907-.282-.26 0-.523.12-.76.356-.237.236-.61.765-.747.901-.137.136-.26.15-.49.032-.23-.118-.971-.358-1.85-1.142-.68-.61-1.14-1.363-1.274-1.6a.434.434 0 01.014-.403c.09-.126.23-.298.347-.446.115-.148.156-.25.234-.415.078-.164.04-.31-.02-.44-.06-.129-.533-1.285-.73-1.763-.192-.465-.383-.4-.523-.408-.135-.006-.29-.007-.446-.007-.156 0-.41.058-.624.288-.214.23-.816.797-.816 1.944 0 1.148.833 2.257.949 2.414.116.157 1.64 2.506 3.974 3.513.555.24 1.058.4 1.47.53.557.177 1.062.152 1.462.093.445-.066 1.369-.56 1.561-1.1.192-.54.192-1.004.135-1.1-.057-.095-.213-.15-.445-.264zM12 2C6.48 2 2 6.48 2 12a9.9 9.9 0 002.3 6.3l-1.5 5.5 5.6-1.5A9.9 9.9 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.61 0-3.13-.42-4.46-1.15l-.32-.19-3.32.87.89-3.25-.21-.33A7.95 7.95 0 014 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z" />
                    </svg>
                  </a>
                </div>
              </div>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-3 bg-emerald-50 text-emerald-800 text-[11px] font-medium rounded-lg border border-emerald-100 flex gap-2 items-start"
                  >
                    <CheckCircle className="w-4.5 h-4.5 text-emerald-550 shrink-0" style={{ color: '#10B981' }} />
                    <span>
                      Security logs saved! Our in-house broker team is processing your requirements and will telephone you within 2 hours.
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
