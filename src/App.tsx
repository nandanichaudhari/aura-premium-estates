import React, { useState, useEffect } from 'react';
import {
  ShieldCheck, HelpCircle, Phone, Sparkles, MessageCircle, ArrowUp, Calendar,
  Building, UserCheck, Scale, Banknote, ShieldAlert, CheckCircle, MapPin, X, Compass,
  ChevronRight, ArrowRight, Landmark, BadgeCheck, Zap, Heart, RefreshCw, Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Data & Types
import { Property, Project, Agent, Testimonial, Blog, FAQItem, Lead, SearchFilter } from './types';
import {
  INITIAL_PROPERTIES, INITIAL_PROJECTS, INITIAL_AGENTS,
  INITIAL_TESTIMONIALS, INITIAL_BLOGS, INITIAL_FAQS
} from './data';

// Custom Modular Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustSection from './components/TrustSection';
import PropertyCard from './components/PropertyCard';
import PropertyCategories from './components/PropertyCategories';
import FeaturedProjects from './components/FeaturedProjects';
import LoanAssistance from './components/LoanAssistance';
import MortgageCalculator from './components/MortgageCalculator';
import FAQSection from './components/FAQSection';
import ContactForm from './components/ContactForm';
import TeamSection from './components/TeamSection';
import BlogSection from './components/BlogSection';
import Footer from './components/Footer';
import PropertyDetails from './components/PropertyDetails';
import AdminPanel from './components/AdminPanel';
import CompareProperties from './components/CompareProperties';
import ProcessSection from './components/ProcessSection';
import AuthModal from './components/AuthModal';
import AIAssistant from './components/AIAssistant';
import { api, removeStoredToken } from './lib/api';


export default function App() {
  // --- Global Application States ---
  const [properties, setProperties] = useState<Property[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);

  // Authentication states
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // UX Navigation & Interactions States
  const [currentView, setView] = useState<string>('home'); // 'home' | 'property-details' | 'admin' | 'compare'
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [compareList, setCompareList] = useState<string[]>([]);
  const [filters, setFilters] = useState<Partial<SearchFilter>>({});
  
  // Modals Visibility
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  
  // Schedule Modal Local form states
  const [scheduleName, setScheduleName] = useState('');
  const [schedulePhone, setSchedulePhone] = useState('');
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('11:00');
  const [scheduleProperty, setScheduleProperty] = useState<string>('General Consultation');
  const [scheduleSuccess, setScheduleSuccess] = useState(false);

  // Consultation Modal form states
  const [consName, setConsName] = useState('');
  const [consPhone, setConsPhone] = useState('');
  const [consBudget, setConsBudget] = useState('$1.0M - $3.0M');
  const [consSuccess, setConsSuccess] = useState(false);

  // Map Filter state
  const [mapCategoryFilter, setMapCategoryFilter] = useState<'All' | 'School' | 'Hospital' | 'Market' | 'Metro'>('All');

  // Back to top floating indicator visibility
  const [showBackToTop, setShowBackToTop] = useState(false);

  // --- Initial Mount State Synchronizer ---
  useEffect(() => {
    // 1. Authenticated Profile Sync
    const checkUser = async () => {
      try {
        const u = await api.getMe();
        if (u) setCurrentUser(u);
      } catch (err) {
        console.warn('Session inactive or expired.');
      }
    };
    checkUser();

    // 2. Load Enterprise Data Portfolio
    const loadData = async () => {
      try {
        const [props, projs, ags, blgs, fqs] = await Promise.all([
          api.getProperties(),
          api.getProjects(),
          api.getAgents(),
          api.getBlogs(),
          api.getFaqs()
        ]);
        setProperties(props);
        setProjects(projs);
        setAgents(ags);
        setBlogs(blgs);
        setFaqs(fqs);
      } catch (err) {
        console.error('REST API port unavailable, reverting to offline luxury assets:', err);
        setProperties(INITIAL_PROPERTIES);
        setProjects(INITIAL_PROJECTS);
        setAgents(INITIAL_AGENTS);
        setBlogs(INITIAL_BLOGS);
        setFaqs(INITIAL_FAQS);
      }
    };
    loadData();

    // 3. Favorites Cache
    const cachedFavs = localStorage.getItem('aura_favorites');
    if (cachedFavs) setFavorites(JSON.parse(cachedFavs));

    // 4. Compare cache
    const cachedCompare = localStorage.getItem('aura_compare');
    if (cachedCompare) setCompareList(JSON.parse(cachedCompare));

    // 5. Testimonials
    setTestimonials(INITIAL_TESTIMONIALS);

    // Scroll tracker
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync leads if user is authenticated with elevated segments
  useEffect(() => {
    if (currentUser && (currentUser.role === 'Admin' || currentUser.role === 'Agent')) {
      api.getLeads().then(setLeads).catch(console.error);
    } else {
      setLeads([]);
    }
  }, [currentUser]);


  // --- Favorites & Comparison Management ---
  const handleToggleFavorite = (id: string) => {
    let updated: string[];
    if (favorites.includes(id)) {
      updated = favorites.filter((favId) => favId !== id);
    } else {
      updated = [...favorites, id];
    }
    setFavorites(updated);
    localStorage.setItem('aura_favorites', JSON.stringify(updated));
  };

  const handleToggleCompare = (id: string) => {
    let updated: string[];
    if (compareList.includes(id)) {
      updated = compareList.filter((cId) => cId !== id);
    } else {
      if (compareList.length >= 3) {
        alert('You can compare a maximum of 3 properties side-by-side.');
        return;
      }
      updated = [...compareList, id];
    }
    setCompareList(updated);
    localStorage.setItem('aura_compare', JSON.stringify(updated));
  };

  const handleRemoveCompare = (id: string) => {
    const updated = compareList.filter((cId) => cId !== id);
    setCompareList(updated);
    localStorage.setItem('aura_compare', JSON.stringify(updated));
  };

  // --- Lead Submission Router ---
  const handleLeadAdded = async (newLead: Partial<Lead>) => {
    try {
      const savedLead = await api.createLead(newLead);
      setLeads((prev) => [savedLead, ...prev]);
    } catch (err) {
      console.error('Failed to save lead on backend, matching offline list:', err);
      const offlineLead = {
        ...newLead,
        id: `lead-offline-${Date.now()}`,
        date: new Date().toLocaleDateString(),
        status: 'New'
      } as Lead;
      setLeads((prev) => [offlineLead, ...prev]);
    }
  };

  // --- Modal Form Submissions ---
  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newLead: Lead = {
      id: `lead-schedule-${Date.now()}`,
      name: scheduleName,
      phone: schedulePhone,
      email: '',
      city: 'General Consultation',
      requirement: `Visit Booked: ${scheduleProperty}`,
      message: `Scheduled site visit appointment for: ${scheduleDate} at ${scheduleTime}. Selected Listing reference: ${scheduleProperty}.`,
      date: new Date().toLocaleDateString(),
      status: 'New'
    };
    handleLeadAdded(newLead);
    setScheduleSuccess(true);
    setScheduleName('');
    setSchedulePhone('');
    setScheduleDate('');
    
    setTimeout(() => {
      setScheduleSuccess(false);
      setIsScheduleOpen(false);
    }, 3000);
  };

  const handleConsultationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newLead: Lead = {
      id: `lead-cons-${Date.now()}`,
      name: consName,
      phone: consPhone,
      email: '',
      city: 'In-office Appointment',
      requirement: `Advisory Consultation: Budget ${consBudget}`,
      message: `Client requested free premium portfolio consultation session. Selected investment bracket: ${consBudget}.`,
      date: new Date().toLocaleDateString(),
      status: 'New'
    };
    handleLeadAdded(newLead);
    setConsSuccess(true);
    setConsName('');
    setConsPhone('');
    
    setTimeout(() => {
      setConsSuccess(false);
      setIsConsultationOpen(false);
    }, 3000);
  };

  // --- Property Filtering logic ---
  const handleSearchFilters = (newFilters: Partial<SearchFilter>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const resetFilters = () => {
    setFilters({});
  };

  const filteredProperties = properties.filter((prop) => {
    if (filters.location && !prop.location.toLowerCase().includes(filters.location.toLowerCase())) {
      return false;
    }
    if (filters.propertyType && prop.type !== filters.propertyType) {
      return false;
    }
    if (filters.budgetMax && prop.price > filters.budgetMax) {
      return false;
    }
    if (filters.bedrooms && filters.bedrooms !== 'Any') {
      const count = parseInt(filters.bedrooms);
      if (filters.bedrooms === '4+') {
        if (prop.bedrooms < 4) return false;
      } else {
        if (prop.bedrooms !== count) return false;
      }
    }
    if (filters.bathrooms && filters.bathrooms !== 'Any') {
      const count = parseInt(filters.bathrooms);
      if (filters.bathrooms === '3+') {
        if (prop.bathrooms < 3) return false;
      } else {
        if (prop.bathrooms !== count) return false;
      }
    }
    if (filters.purpose && filters.purpose !== 'Any') {
      if (filters.purpose === 'Rent' && prop.status !== 'For Rent') return false;
      if (filters.purpose === 'Buy' && prop.status !== 'For Sale') return false;
    }
    return true;
  });

  const handleViewDetails = (id: string) => {
    setSelectedPropertyId(id);
    setView('property-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchBookVisit = (prop: Property) => {
    setScheduleProperty(prop.name);
    setIsScheduleOpen(true);
  };

  const handleLogout = () => {
    removeStoredToken();
    setCurrentUser(null);
    setView('home');
  };

  return (
    <div className="bg-white min-h-screen text-gray-800 font-sans selection:bg-[#D4AF37]/20 antialiased">
      {/* 1. Header Navigation */}
      <Navbar
        currentView={currentView}
        setView={setView}
        compareCount={compareList.length}
        onOpenScheduleModal={() => setIsScheduleOpen(true)}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
      />

      {/* 2. Main Visual Views Router */}
      <AnimatePresence mode="wait">
        {currentView === 'home' && (
          <motion.div
            key="home-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Hero Slider with Filter boxes */}
            <Hero
              onSearch={handleSearchFilters}
              onOpenConsultationModal={() => setIsConsultationOpen(true)}
            />

            {/* Institutional Trust stats section */}
            <TrustSection />

            {/* Curated Property Categories portfolio grids */}
            <PropertyCategories onSelectCategory={(cat) => handleSearchFilters({ propertyType: cat })} />

            {/* Featured Properties showcase */}
            <section id="properties" className="py-24 bg-gray-50 border-t border-gray-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                  <div>
                    <span className="text-[10px] tracking-widest uppercase font-mono text-[#D4AF37] block mb-2 font-bold">
                      CURATED SELECTIONS
                    </span>
                    <h2 className="text-3xl md:text-4xl font-sans font-bold text-[#0F2D52] tracking-tight">
                      Our Exclusive Premium Inventory
                    </h2>
                  </div>

                  {/* Active filters indicators */}
                  {Object.keys(filters).length > 0 && (
                    <button
                      id="btn-reset-filters"
                      onClick={resetFilters}
                      className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Reset Active Filters (Clear All)
                    </button>
                  )}
                </div>

                {filteredProperties.length === 0 ? (
                  <div className="text-center py-20 bg-white rounded-3xl border border-gray-150 p-8 max-w-lg mx-auto shadow-sm">
                    <Building className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="font-sans font-bold text-[#0F2D52] text-lg mb-2">No Properties Match Selection</h3>
                    <p className="text-gray-500 font-sans font-light text-xs leading-relaxed mb-6">
                      No architectural assets currently match your active search filters. Try clearing max budgets or extending geographic ranges.
                    </p>
                    <button
                      id="btn-clear-filters-empty"
                      onClick={resetFilters}
                      className="px-5 py-2.5 bg-[#0F2D52] hover:bg-[#1a3d66] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer font-sans"
                    >
                      Clear Search Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredProperties.map((property) => (
                      <PropertyCard
                        key={property.id}
                        property={property}
                        isFavorite={favorites.includes(property.id)}
                        isCompared={compareList.includes(property.id)}
                        onToggleFavorite={handleToggleFavorite}
                        onToggleCompare={handleToggleCompare}
                        onViewDetails={handleViewDetails}
                        onBookVisit={handleLaunchBookVisit}
                      />
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Why Choose Us trust factors */}
            <section id="why-choose-us" className="py-24 bg-white border-t border-gray-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-20">
                  <span className="text-[10px] tracking-widest uppercase font-mono text-[#D4AF37] block mb-2 font-bold">
                    WHY CHOOSE AURA
                  </span>
                  <h2 className="text-3xl md:text-4xl font-sans font-bold text-[#0F2D52] tracking-tight leading-none">
                    Uncompromising Luxury Standards
                  </h2>
                  <div className="w-16 h-1 bg-[#D4AF37] mx-auto mt-6" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {[
                    { icon: UserCheck, title: 'Professional Agents', desc: 'Expert licensed brokers managing absolute client confidentiality and transaction accuracy.' },
                    { icon: ShieldCheck, title: 'Verified Properties', desc: 'Every single asset undergoes a rigorous physical 50-point land survey and legal clearance.' },
                    { icon: Scale, title: 'Legal Assistance', desc: 'In-house legal counsel managing escrow, title registration checks, and structural clearances.' },
                    { icon: Banknote, title: 'Loan Support', desc: 'Fast-track Direct partner credit approvals within 48 hours bypassing retail queues.' },
                    { icon: BadgeCheck, title: 'Lowest Brokerage', desc: 'Total pricing transparency with zero hidden processing charges or unquoted fees.' },
                    { icon: Zap, title: '24/7 Priority Support', desc: 'Secure client concierge portals answering operational property queries at any hour.' },
                    { icon: Compass, title: 'Site Visit Assistance', desc: 'Chauffeur-driven private private vehicle pick-ups for physical site inspections.' },
                    { icon: Landmark, title: 'Investment Guidance', desc: 'Demographic valuation analytics and yield metrics for optimized capital gains.' }
                  ].map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={index}
                        id={`why-card-${index}`}
                        className="p-6 rounded-2xl bg-gray-50 border border-gray-100/80 hover:bg-white hover:shadow-xl hover:border-gray-200 transition-all duration-300"
                      >
                        <span className="inline-flex p-3 rounded-xl bg-[#D4AF37]/10 text-[#D4AF37] mb-5">
                          <Icon className="w-5 h-5" />
                        </span>
                        <h3 className="font-sans font-bold text-gray-900 mb-2 uppercase text-xs tracking-wider">
                          {item.title}
                        </h3>
                        <p className="text-xs text-gray-500 font-sans font-light leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Grand Townships & Launches */}
            <FeaturedProjects projects={projects} />

            {/* Mortgage Calculator Integration */}
            <section id="calculator" className="py-24 bg-white border-t border-gray-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <span className="text-[10px] tracking-widest uppercase font-mono text-[#D4AF37] block mb-2 font-bold">
                    INVESTMENT PLANNING
                  </span>
                  <h2 className="text-3xl md:text-4xl font-sans font-bold text-[#0F2D52] tracking-tight leading-none">
                    Home Loan & Mortgage Simulators
                  </h2>
                  <div className="w-16 h-1 bg-[#D4AF37] mx-auto mt-6" />
                </div>
                
                <MortgageCalculator initialAmount={filteredProperties[0]?.price || 1500000} />
              </div>
            </section>

            {/* Exclusive Private Banking Loan supports */}
            <LoanAssistance onOpenConsultationModal={() => setIsConsultationOpen(true)} />

            {/* Process Flow 6 steps */}
            <ProcessSection />

            {/* Interactive Location map Section with Nearbys */}
            <section id="location-map" className="py-24 bg-white border-t border-gray-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
                  {/* Map Description */}
                  <div className="space-y-6">
                    <span className="text-[10px] tracking-widest uppercase font-mono text-[#D4AF37] block mb-2 font-bold">
                      LOCATION AUDITS
                    </span>
                    <h2 className="text-3xl md:text-4xl font-sans font-bold text-[#0F2D52] tracking-tight leading-none">
                      Integrated Regional Masterplan
                    </h2>
                    <p className="text-sm text-gray-500 font-sans font-light leading-relaxed">
                      Visualize the strategic proximity of our premier real estate listings to absolute metropolitan transit rings, major international airport terminals, top private schools, and health infrastructure centers.
                    </p>

                    {/* Filter categories */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {(['All', 'School', 'Hospital', 'Market', 'Metro'] as const).map((cat) => (
                        <button
                          key={cat}
                          id={`map-filter-tab-${cat.toLowerCase()}`}
                          onClick={() => setMapCategoryFilter(cat)}
                          className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider border cursor-pointer transition-colors ${
                            mapCategoryFilter === cat
                              ? 'bg-[#0F2D52] border-[#0F2D52] text-white shadow-sm'
                              : 'bg-gray-50 border-gray-200 text-gray-500 hover:text-[#0F2D52]'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    <div className="border-t border-gray-150 pt-4 text-xs space-y-3">
                      <div className="flex justify-between font-bold text-gray-700">
                        <span>Obsidian Chambers Center:</span>
                        <span className="text-[#D4AF37]">Active Registry HQ</span>
                      </div>
                      <div className="flex justify-between text-gray-400">
                        <span>Nearby Airport (LAX Terminals):</span>
                        <span className="font-semibold font-mono">14.5 miles</span>
                      </div>
                      <div className="flex justify-between text-gray-400">
                        <span>Prince St Subway Network:</span>
                        <span className="font-semibold font-mono">0.1 miles</span>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Map Visual */}
                  <div className="lg:col-span-2 bg-gray-950 rounded-3xl p-4 sm:p-6 shadow-2xl relative border border-white/5 overflow-hidden aspect-[16/10] flex flex-col justify-between">
                    {/* SVG Vector plan representation */}
                    <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                      <svg className="w-full h-full text-white/10" viewBox="0 0 800 500" fill="none" stroke="currentColor" strokeWidth="1">
                        <path d="M0 100 H800 M0 250 H800 M0 400 H800" />
                        <path d="M150 0 V500 M350 0 V500 M550 0 V500 M700 0 V500" />
                        <circle cx="350" cy="250" r="100" />
                        <circle cx="350" cy="250" r="220" />
                      </svg>
                    </div>

                    {/* Map Labels / Legend top */}
                    <div className="relative z-10 flex justify-between items-center bg-black/60 backdrop-blur-md p-3.5 rounded-2xl border border-white/10">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-amber-400 block animate-ping" />
                        Active Masterplan Mapping Grid
                      </span>
                      <span className="text-[9px] font-mono text-gray-400">
                        Obsidian Tower Hub center (34° 04&apos; N, 118° 24&apos; W)
                      </span>
                    </div>

                    {/* Vector Plot markers */}
                    <div className="relative z-10 flex-grow flex items-center justify-center">
                      <div className="relative w-full max-w-lg aspect-video">
                        {/* Central HQ Plot */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                          <span className="p-3 bg-[#D4AF37] text-white rounded-full border border-white/20 shadow-2xl relative z-10 animate-bounce">
                            <Compass className="w-6 h-6" />
                          </span>
                          <span className="text-[9px] font-extrabold uppercase text-[#D4AF37] tracking-widest bg-black/85 px-2.5 py-1 rounded-full border border-white/10 mt-2 block">
                            AURA CHAMBERS HQ
                          </span>
                        </div>

                        {/* Plots: Schools */}
                        {(mapCategoryFilter === 'All' || mapCategoryFilter === 'School') && (
                          <div className="absolute top-[20%] left-[25%] flex flex-col items-center">
                            <span className="p-2 bg-sky-500 text-white rounded-full border border-white/20 shadow-lg relative z-10 scale-95">
                              <Landmark className="w-4 h-4" />
                            </span>
                            <span className="text-[8px] font-bold text-gray-300 bg-black/75 px-1.5 py-0.5 rounded mt-1">Beverly Prep School</span>
                          </div>
                        )}

                        {/* Plots: Hospitals */}
                        {(mapCategoryFilter === 'All' || mapCategoryFilter === 'Hospital') && (
                          <div className="absolute top-[65%] left-[15%] flex flex-col items-center">
                            <span className="p-2 bg-rose-500 text-white rounded-full border border-white/20 shadow-lg relative z-10 scale-95">
                              <CheckCircle className="w-4 h-4" />
                            </span>
                            <span className="text-[8px] font-bold text-gray-300 bg-black/75 px-1.5 py-0.5 rounded mt-1">Cedars-Sinai Medical</span>
                          </div>
                        )}

                        {/* Plots: Markets */}
                        {(mapCategoryFilter === 'All' || mapCategoryFilter === 'Market') && (
                          <div className="absolute top-[30%] right-[20%] flex flex-col items-center">
                            <span className="p-2 bg-emerald-500 text-white rounded-full border border-white/20 shadow-lg relative z-10 scale-95">
                              <CheckCircle className="w-4 h-4" />
                            </span>
                            <span className="text-[8px] font-bold text-gray-300 bg-black/75 px-1.5 py-0.5 rounded mt-1">Rodeo Drive outlets</span>
                          </div>
                        )}

                        {/* Plots: Metro */}
                        {(mapCategoryFilter === 'All' || mapCategoryFilter === 'Metro') && (
                          <div className="absolute bottom-[20%] right-[30%] flex flex-col items-center">
                            <span className="p-2 bg-amber-500 text-white rounded-full border border-white/20 shadow-lg relative z-10 scale-95">
                              <Compass className="w-4 h-4" />
                            </span>
                            <span className="text-[8px] font-bold text-gray-300 bg-black/75 px-1.5 py-0.5 rounded mt-1">Subway Express Hub</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Bottom Instructions */}
                    <div className="relative z-10 bg-black/60 backdrop-blur-md p-3 rounded-2xl border border-white/10 text-[10px] text-gray-400 font-sans leading-relaxed text-center">
                      Our maps align with satellite coordinate registrations. Contact our chambers to organize direct physical navigation links.
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Testimonials customer sliders */}
            <section id="testimonials" className="py-24 bg-gray-50 border-t border-gray-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-20">
                  <span className="text-[10px] tracking-widest uppercase font-mono text-[#D4AF37] block mb-2 font-bold">
                    TRUSTED ADVISORY
                  </span>
                  <h2 className="text-3xl md:text-4xl font-sans font-bold text-[#0F2D52] tracking-tight leading-none">
                    Reflective Testimonials from Our Patrons
                  </h2>
                  <div className="w-16 h-1 bg-[#D4AF37] mx-auto mt-6" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {testimonials.map((test, index) => (
                    <motion.div
                      key={test.id}
                      id={`testimonial-card-${test.id}`}
                      initial={{ opacity: 0, scale: 0.96 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-gray-200 transition-all duration-300 flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        <div className="text-amber-400 flex gap-0.5 font-bold text-sm">
                          {Array.from({ length: test.rating }).map((_, idx) => (
                            <span key={idx}>★</span>
                          ))}
                        </div>
                        <p className="text-xs sm:text-sm text-gray-500 font-sans font-light leading-relaxed italic">
                          &quot;{test.review}&quot;
                        </p>
                      </div>

                      <div className="border-t border-gray-100/80 pt-5 mt-6 flex gap-3.5 items-center">
                        <img src={test.image} className="w-10 h-10 rounded-full object-cover border border-[#D4AF37]/30" />
                        <div>
                          <span className="block font-bold text-gray-900 text-xs sm:text-sm">{test.name}</span>
                          <span className="text-[10px] text-gray-400 block font-medium mt-0.5 uppercase tracking-wide">{test.role}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Meet Our Advisory Team */}
            <TeamSection agents={agents} />

            {/* Editorial Blogs logs */}
            <BlogSection blogs={blogs} />

            {/* FAQs Accordion */}
            <FAQSection faqs={faqs} />

            {/* Primary callback enquiry Form */}
            <ContactForm onLeadAdded={handleLeadAdded} />
          </motion.div>
        )}

        {/* Property Details View */}
        {currentView === 'property-details' && selectedPropertyId && (
          <motion.div
            key="property-details-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {properties.filter((p) => p.id === selectedPropertyId).map((propertyItem) => {
              const assignedAgent = agents.find((a) => a.id === propertyItem.agentId) || agents[0];
              const relatedListings = properties.filter((p) => p.type === propertyItem.type && p.id !== propertyItem.id);
              return (
                <PropertyDetails
                  key={propertyItem.id}
                  property={propertyItem}
                  agent={assignedAgent}
                  isFavorite={favorites.includes(propertyItem.id)}
                  isCompared={compareList.includes(propertyItem.id)}
                  onToggleFavorite={handleToggleFavorite}
                  onToggleCompare={handleToggleCompare}
                  onBookVisit={handleLaunchBookVisit}
                  onBackToHome={() => { setView('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  onViewDetails={handleViewDetails}
                  relatedProperties={relatedListings.length > 0 ? relatedListings : properties.filter((p) => p.id !== propertyItem.id).slice(0, 3)}
                />
              );
            })}
          </motion.div>
        )}

        {/* Technical Side-by-Side Comparison View */}
        {currentView === 'compare' && (
          <motion.div
            key="compare-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <CompareProperties
              properties={properties.filter((p) => compareList.includes(p.id))}
              onRemove={handleRemoveCompare}
              onViewDetails={handleViewDetails}
              onBookVisit={handleLaunchBookVisit}
              onBackToHome={() => { setView('home'); setTimeout(() => { document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' }); }, 150); }}
            />
          </motion.div>
        )}

        {/* Administrative Executive Dashboard View */}
        {currentView === 'admin' && (
          <motion.div
            key="admin-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <AdminPanel
              properties={properties}
              setProperties={setProperties}
              projects={projects}
              setProjects={setProjects}
              agents={agents}
              setAgents={setAgents}
              testimonials={testimonials}
              setTestimonials={setTestimonials}
              blogs={blogs}
              setBlogs={setBlogs}
              faqs={faqs}
              setFaqs={setFaqs}
              leads={leads}
              setLeads={setLeads}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Global Elegant Footer Section */}
      <Footer setView={setView} />

      {/* 4. Floating Action Utility Rails (WhatsApp / Phone / Back to Top) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* Call support */}
        <a
          id="floating-call"
          href="tel:+15552345678"
          className="p-3.5 bg-[#0F2D52] text-white hover:bg-[#1b4372] rounded-full shadow-2xl hover:scale-110 transition-all flex items-center justify-center border border-white/10"
          title="Call Concierge"
        >
          <Phone className="w-5 h-5" />
        </a>

        {/* WhatsApp support */}
        <a
          id="floating-whatsapp"
          href="https://wa.me/15552345678"
          target="_blank"
          rel="noreferrer"
          className="p-3.5 bg-emerald-500 text-white hover:bg-emerald-600 rounded-full shadow-2xl hover:scale-110 transition-all flex items-center justify-center border border-white/5"
          title="WhatsApp Concierge"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.022-.015-.029-.018-.112-.057a15.22 15.22 0 01-.84-.396c-.343-.162-.647-.282-.907-.282-.26 0-.523.12-.76.356-.237.236-.61.765-.747.901-.137.136-.26.15-.49.032-.23-.118-.971-.358-1.85-1.142-.68-.61-1.14-1.363-1.274-1.6a.434.434 0 01.014-.403c.09-.126.23-.298.347-.446.115-.148.156-.25.234-.415.078-.164.04-.31-.02-.44-.06-.129-.533-1.285-.73-1.763-.192-.465-.383-.4-.523-.408-.135-.006-.29-.007-.446-.007-.156 0-.41.058-.624.288-.214.23-.816.797-.816 1.944 0 1.148.833 2.257.949 2.414.116.157 1.64 2.506 3.974 3.513.555.24 1.058.4 1.47.53.557.177 1.062.152 1.462.093.445-.066 1.369-.56 1.561-1.1.192-.54.192-1.004.135-1.1-.057-.095-.213-.15-.445-.264zM12 2C6.48 2 2 6.48 2 12a9.9 9.9 0 002.3 6.3l-1.5 5.5 5.6-1.5A9.9 9.9 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.61 0-3.13-.42-4.46-1.15l-.32-.19-3.32.87.89-3.25-.21-.33A7.95 7.95 0 014 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z" />
          </svg>
        </a>

        {/* Back to top smooth scroll */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              id="btn-back-to-top"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="p-3.5 bg-[#D4AF37] hover:bg-[#bfa032] text-white rounded-full shadow-2xl flex items-center justify-center cursor-pointer"
              title="Return to Horizon"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* --- MODAL 1: Schedule Visit Modal overlay --- */}
      <AnimatePresence>
        {isScheduleOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black"
              onClick={() => setIsScheduleOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-100 z-10"
            >
              <button
                id="btn-close-schedule-modal"
                onClick={() => setIsScheduleOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-400 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest block mb-1">
                AURA CODES OF CONDUCT
              </span>
              <h3 className="font-sans font-bold text-xl text-[#0F2D52] mb-1">
                Schedule Private Site Visit
              </h3>
              <p className="text-xs text-gray-400 mb-6 font-sans">
                Assisted visits with private chauffeur transit and legal clearance folder preparation.
              </p>

              <form onSubmit={handleScheduleSubmit} className="space-y-4 text-xs font-semibold">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1.5">Your Full Name</label>
                  <input
                    id="schedule-name-input"
                    type="text"
                    required
                    placeholder="Full Name"
                    value={scheduleName}
                    onChange={(e) => setScheduleName(e.target.value)}
                    className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 focus:border-[#0F2D52] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1.5">Phone Number</label>
                  <input
                    id="schedule-phone-input"
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={schedulePhone}
                    onChange={(e) => setSchedulePhone(e.target.value)}
                    className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 focus:border-[#0F2D52] outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1.5">Date</label>
                    <input
                      id="schedule-date-input"
                      type="date"
                      required
                      value={scheduleDate}
                      onChange={(e) => setScheduleDate(e.target.value)}
                      className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 focus:border-[#0F2D52] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1.5">Hour (11AM - 7PM)</label>
                    <select
                      id="schedule-time-select"
                      value={scheduleTime}
                      onChange={(e) => setScheduleTime(e.target.value)}
                      className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 focus:border-[#0F2D52] outline-none"
                    >
                      <option value="11:00">11:00 AM</option>
                      <option value="13:00">01:00 PM</option>
                      <option value="15:00">03:00 PM</option>
                      <option value="17:00">05:00 PM</option>
                      <option value="19:00">07:00 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1.5">Property Listing Reference</label>
                  <input
                    id="schedule-property-input"
                    type="text"
                    disabled
                    value={scheduleProperty}
                    className="w-full bg-gray-100 text-xs py-2.5 px-3 rounded-lg border border-gray-150 text-gray-500"
                  />
                </div>

                <button
                  id="btn-schedule-submit-action"
                  type="submit"
                  className="w-full py-3 bg-[#D4AF37] hover:bg-[#c29e2e] text-white rounded-lg font-bold uppercase tracking-wider cursor-pointer shadow-md flex items-center justify-center gap-1.5"
                >
                  <Calendar className="w-4 h-4" />
                  Confirm Chauffeur Site Booking
                </button>

                <AnimatePresence>
                  {scheduleSuccess && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="p-3 bg-emerald-50 text-emerald-800 text-[11px] font-medium rounded-lg border border-emerald-100 flex gap-1.5 items-start"
                    >
                      <CheckCircle className="w-4.5 h-4.5 text-emerald-550 shrink-0" style={{ color: '#10B981' }} />
                      <span>
                        Site Visit Booked! A private chauffeur confirmation message has been beamed to your device.
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- MODAL 2: Free Consultation Modal overlay --- */}
      <AnimatePresence>
        {isConsultationOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black"
              onClick={() => setIsConsultationOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-100 z-10"
            >
              <button
                id="btn-close-consultation-modal"
                onClick={() => setIsConsultationOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-400 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest block mb-1">
                PORTFOLIO ADVISORY
              </span>
              <h3 className="font-sans font-bold text-xl text-[#0F2D52] mb-1">
                Book Free Portfolio Session
              </h3>
              <p className="text-xs text-gray-400 mb-6 font-sans">
                Review interest rate alignments and custom capital structures with regional credit officers.
              </p>

              <form onSubmit={handleConsultationSubmit} className="space-y-4 text-xs font-semibold">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1.5">Your Full Name</label>
                  <input
                    id="cons-name-input"
                    type="text"
                    required
                    placeholder="Full Name"
                    value={consName}
                    onChange={(e) => setConsName(e.target.value)}
                    className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 focus:border-[#0F2D52] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1.5">Phone Number</label>
                  <input
                    id="cons-phone-input"
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={consPhone}
                    onChange={(e) => setConsPhone(e.target.value)}
                    className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 focus:border-[#0F2D52] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1.5">Estimated Budget Allocation</label>
                  <select
                    id="cons-budget-select"
                    value={consBudget}
                    onChange={(e) => setConsBudget(e.target.value)}
                    className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 focus:border-[#0F2D52] outline-none"
                  >
                    <option value="$500K - $1.0M">$500K - $1.0M</option>
                    <option value="$1.0M - $3.0M">$1.0M - $3.0M</option>
                    <option value="$3.0M - $6.0M">$3.0M - $6.0M</option>
                    <option value="$6.0M+">$6.0M+ (High-Net-Worth Advisory)</option>
                  </select>
                </div>

                <button
                  id="btn-cons-submit-action"
                  type="submit"
                  className="w-full py-3 bg-[#0F2D52] hover:bg-[#153e6c] text-white rounded-lg font-bold uppercase tracking-wider cursor-pointer shadow-md flex items-center justify-center gap-1.5"
                >
                  <Compass className="w-4 h-4 text-[#D4AF37]" />
                  Secure Advisory Session Slot
                </button>

                <AnimatePresence>
                  {consSuccess && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="p-3 bg-emerald-50 text-emerald-800 text-[11px] font-medium rounded-lg border border-emerald-100 flex gap-1.5 items-start"
                    >
                      <CheckCircle className="w-4.5 h-4.5 text-emerald-550 shrink-0" style={{ color: '#10B981' }} />
                      <span>
                        Advisory Session Logged! A private wealth specialist will phone you within 2 hours.
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- ENTERPRISE MODALS & HELPER NODES --- */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onAuthSuccess={(user) => setCurrentUser(user)}
      />
      
      <AIAssistant
        properties={properties}
        onViewProperty={handleViewDetails}
      />
    </div>
  );
}
