import React, { useState, useEffect } from 'react';
import { Search, MapPin, Home, DollarSign, BedDouble, Bath, Maximize, ArrowDown, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SearchFilter } from '../types';

interface HeroProps {
  onSearch: (filters: Partial<SearchFilter>) => void;
  onOpenConsultationModal: () => void;
}

const SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80',
    title: 'Luxury Villa',
    subtitle: 'The Beverly Hills Estate - Masterfully crafted architectural marvel with private infinity pool.'
  },
  {
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80',
    title: 'Modern Apartment',
    subtitle: 'Lumiere Heights Penthouse - Rooftop private terrace overlooking the Manhattan skyline.'
  },
  {
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80',
    title: 'Commercial Office',
    subtitle: 'Aether HQ - Tech-enabled hybrid collaborative work environments in SOMA district.'
  },
  {
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80',
    title: 'Residential Plot',
    subtitle: 'Whispering Pines - Ski-in slope-side private acres in the heart of Aspen, Colorado.'
  }
];

const POPULAR_TAGS = ['Beverly Hills', 'Malibu', 'Luxury Villa', 'For Rent', 'Apartment', 'SOMA'];

export default function Hero({ onSearch, onOpenConsultationModal }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Local Filter Form State
  const [purpose, setPurpose] = useState<'Buy' | 'Rent' | 'Any'>('Any');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [budgetMax, setBudgetMax] = useState('');
  const [bedrooms, setBedrooms] = useState('Any');
  const [bathrooms, setBathrooms] = useState('Any');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      location,
      propertyType,
      budgetMax: budgetMax ? parseInt(budgetMax) : undefined,
      bedrooms,
      bathrooms,
      purpose
    });
    
    // Smooth scroll down to properties section
    setTimeout(() => {
      const el = document.getElementById('properties');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleTagClick = (tag: string) => {
    if (tag === 'For Rent') {
      setPurpose('Rent');
      onSearch({ purpose: 'Rent' });
    } else if (tag === 'Beverly Hills' || tag === 'Malibu' || tag === 'SOMA') {
      setLocation(tag);
      onSearch({ location: tag });
    } else if (tag === 'Luxury Villa' || tag === 'Apartment') {
      setPropertyType(tag);
      onSearch({ propertyType: tag });
    }
    
    setTimeout(() => {
      const el = document.getElementById('properties');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleScrollDown = () => {
    const el = document.getElementById('trust-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black text-white pt-20">
      {/* Background Image Slider with Zoom effect */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.6, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${SLIDES[currentSlide].image})` }}
          />
        </AnimatePresence>
        {/* Soft overlay gradient to ensure readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60 z-10" />
      </div>

      {/* Main Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-between py-12 md:py-20 min-h-[calc(100vh-80px)]">
        {/* Top/Middle Section: Content */}
        <div className="my-auto text-center max-w-4xl mx-auto mt-8 md:mt-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs uppercase tracking-widest font-semibold text-[#D4AF37] mb-6"
          >
            <Sparkles className="w-4.5 h-4.5" />
            The Elite Living Experience
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl font-sans font-bold tracking-tight text-white leading-none mb-6"
          >
            Find Your <span className="text-[#D4AF37]">Dream</span> Property Today
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-gray-200 max-w-2xl mx-auto font-sans font-light mb-8 leading-relaxed"
          >
            Buy, Sell and Rent Premium Properties with Complete Trust. Curating architectural masterpieces globally.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12"
          >
            <button
              id="hero-btn-properties"
              onClick={() => handleTagClick('Luxury Villa')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#D4AF37] hover:bg-[#bfa032] text-white font-sans font-semibold text-sm tracking-wide uppercase transition-all duration-300 shadow-lg hover:shadow-[#D4AF37]/20 hover:scale-105 cursor-pointer"
            >
              Browse Properties
            </button>
            <button
              id="hero-btn-consultation"
              onClick={onOpenConsultationModal}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/45 font-sans font-semibold text-sm tracking-wide uppercase transition-all duration-300 backdrop-blur-sm cursor-pointer"
            >
              Book Free Consultation
            </button>
          </motion.div>
        </div>

        {/* Bottom Section: Search Filters Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full max-w-5xl mx-auto bg-white/95 backdrop-blur-lg rounded-2xl md:rounded-3xl shadow-2xl p-4 sm:p-6 lg:p-8 text-gray-800 border border-gray-100"
        >
          {/* Quick Purpose Tabs */}
          <div className="flex gap-2 mb-4 border-b border-gray-100 pb-3">
            {(['Any', 'Buy', 'Rent'] as const).map((tab) => (
              <button
                key={tab}
                id={`hero-tab-${tab.toLowerCase()}`}
                type="button"
                onClick={() => setPurpose(tab)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  purpose === tab
                    ? 'bg-[#0F2D52] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tab === 'Any' ? 'All Purposes' : tab === 'Buy' ? 'Buy Property' : 'Rent Property'}
              </button>
            ))}
          </div>

          <form id="hero-search-form" onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 items-end">
            {/* Location Filter */}
            <div className="relative">
              <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-1.5 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                Location
              </label>
              <input
                id="search-input-location"
                type="text"
                placeholder="e.g. Beverly Hills, Malibu..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-gray-50 hover:bg-gray-100 focus:bg-white text-sm py-2.5 px-3 rounded-lg border border-gray-200 focus:border-[#0F2D52] focus:ring-1 focus:ring-[#0F2D52] outline-none transition-colors"
              />
            </div>

            {/* Property Type Filter */}
            <div>
              <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-1.5 flex items-center gap-1">
                <Home className="w-3.5 h-3.5 text-[#D4AF37]" />
                Type
              </label>
              <select
                id="search-select-type"
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full bg-gray-50 hover:bg-gray-100 focus:bg-white text-sm py-2.5 px-3 rounded-lg border border-gray-200 focus:border-[#0F2D52] focus:ring-1 focus:ring-[#0F2D52] outline-none transition-colors"
              >
                <option value="">All Types</option>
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

            {/* Budget Max Filter */}
            <div>
              <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-1.5 flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-[#D4AF37]" />
                Max Budget
              </label>
              <select
                id="search-select-budget"
                value={budgetMax}
                onChange={(e) => setBudgetMax(e.target.value)}
                className="w-full bg-gray-50 hover:bg-gray-100 focus:bg-white text-sm py-2.5 px-3 rounded-lg border border-gray-200 focus:border-[#0F2D52] focus:ring-1 focus:ring-[#0F2D52] outline-none transition-colors"
              >
                <option value="">No Max</option>
                <option value="5000">Under $5,000/mo</option>
                <option value="10000">Under $10,000/mo</option>
                <option value="500000">Under $500k</option>
                <option value="1000000">Under $1.0M</option>
                <option value="2000000">Under $2.0M</option>
                <option value="4000000">Under $4.0M</option>
                <option value="6000000">Under $6.0M</option>
              </select>
            </div>

            {/* Beds / Baths combined or separate */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-1.5 flex items-center gap-0.5">
                  <BedDouble className="w-3 h-3 text-[#D4AF37]" />
                  Beds
                </label>
                <select
                  id="search-select-beds"
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="w-full bg-gray-50 hover:bg-gray-100 text-sm py-2.5 px-2 rounded-lg border border-gray-200 outline-none"
                >
                  <option value="Any">Any</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4+">4+</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-1.5 flex items-center gap-0.5">
                  <Bath className="w-3 h-3 text-[#D4AF37]" />
                  Baths
                </label>
                <select
                  id="search-select-baths"
                  value={bathrooms}
                  onChange={(e) => setBathrooms(e.target.value)}
                  className="w-full bg-gray-50 hover:bg-gray-100 text-sm py-2.5 px-2 rounded-lg border border-gray-200 outline-none"
                >
                  <option value="Any">Any</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3+">3+</option>
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <button
              id="search-btn-submit"
              type="submit"
              className="w-full py-2.5 bg-[#0F2D52] hover:bg-[#153e70] text-white rounded-lg text-sm font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 shadow-md cursor-pointer"
            >
              <Search className="w-4 h-4 text-[#D4AF37]" />
              Search
            </button>
          </form>

          {/* Popular Search Tags */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mr-1">Popular:</span>
            {POPULAR_TAGS.map((tag) => (
              <button
                key={tag}
                id={`search-tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => handleTagClick(tag)}
                className="text-xs font-medium px-2.5 py-1 rounded-md bg-gray-100 text-gray-600 hover:bg-[#D4AF37]/10 hover:text-[#0F2D52] transition-colors cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="text-center mt-6">
          <button
            id="hero-scroll-indicator"
            onClick={handleScrollDown}
            className="inline-flex flex-col items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer group"
          >
            <span className="text-[10px] tracking-widest uppercase font-mono mb-2">Explore Aura</span>
            <span className="p-2 bg-white/10 rounded-full border border-white/10 group-hover:scale-110 transition-transform">
              <ArrowDown className="w-4 h-4 text-[#D4AF37] animate-bounce" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
