import React, { useState } from 'react';
import {
  ArrowLeft, Heart, Share2, MapPin, Maximize, BedDouble, Bath, Car, CheckCircle,
  Phone, Mail, Calendar, Sparkles, Compass, Play, ExternalLink, School, Landmark,
  Activity, ShoppingBag, Plane, ClipboardList, RefreshCw, MessageSquare, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Property, Agent, NearbyPlace } from '../types';
import ChatWidget from './ChatWidget';

interface PropertyDetailsProps {
  key?: string;
  property: Property;
  agent: Agent;
  isFavorite: boolean;
  isCompared: boolean;
  onToggleFavorite: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onBookVisit: (property: Property) => void;
  onBackToHome: () => void;
  onViewDetails: (id: string) => void;
  relatedProperties: Property[];
}

export default function PropertyDetails({
  property,
  agent,
  isFavorite,
  isCompared,
  onToggleFavorite,
  onToggleCompare,
  onBookVisit,
  onBackToHome,
  onViewDetails,
  relatedProperties
}: PropertyDetailsProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState<'details' | 'virtual-360' | 'video' | 'floor-plan'>('details');
  const [rotation360, setRotation360] = useState(0); // For virtual tour rotation simulation
  const [showVirtualTourModal, setShowVirtualTourModal] = useState(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [hoveredRoom, setHoveredRoom] = useState<string | null>(null);

  // Quick Enquiry Form State
  const [agentInteractionTab, setAgentInteractionTab] = useState<'inquiry' | 'chat'>('chat');
  const [enquiryName, setEnquiryName] = useState('');
  const [enquiryPhone, setEnquiryPhone] = useState('');
  const [enquiryMessage, setEnquiryMessage] = useState(`I am highly interested in "${property.name}" in ${property.location}. Please share complete inventory layouts.`);
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);

  const formatPrice = (price: number, status: string) => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
    return status === 'For Rent' ? `${formatted}/mo` : formatted;
  };

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Log the lead in local storage leads list
    const existingLeads = JSON.parse(localStorage.getItem('aura_leads') || '[]');
    const newLead = {
      id: `lead-${Date.now()}`,
      name: enquiryName,
      phone: enquiryPhone,
      email: '',
      city: property.location,
      requirement: `Inquiry on ${property.name}`,
      message: enquiryMessage,
      date: new Date().toLocaleDateString(),
      status: 'New',
      propertyId: property.id
    };
    
    localStorage.setItem('aura_leads', JSON.stringify([newLead, ...existingLeads]));
    
    setEnquirySubmitted(true);
    setEnquiryName('');
    setEnquiryPhone('');
    setTimeout(() => {
      setEnquirySubmitted(false);
    }, 4000);
  };

  // Nearby locations category icon resolver
  const getNearbyIcon = (category: string) => {
    switch (category) {
      case 'School': return <School className="w-4 h-4 text-sky-500" />;
      case 'Hospital': return <Activity className="w-4 h-4 text-rose-500" />;
      case 'Market': return <ShoppingBag className="w-4 h-4 text-emerald-500" />;
      case 'Metro': return <Landmark className="w-4 h-4 text-amber-500" />;
      case 'Airport': return <Plane className="w-4 h-4 text-indigo-500" />;
      default: return <MapPin className="w-4 h-4 text-gray-500" />;
    }
  };

  // Pre-configured room layout data for the SVG interactive floor plan
  const rooms = [
    { name: 'Master Suite', dims: '24\' x 18\'', desc: 'King suite featuring cedar-lined ceilings and a floor-to-ceiling glass wall opening to pool deck.', color: 'rgba(212, 175, 55, 0.15)', coords: 'M 10 10 L 120 10 L 120 80 L 10 80 Z' },
    { name: 'Living Pavilion', dims: '32\' x 24\'', desc: 'Double-volume entertaining zone centered around a raw slate wood fireplace.', color: 'rgba(15, 45, 82, 0.1)', coords: 'M 130 10 L 290 10 L 290 100 L 130 100 Z' },
    { name: 'Chef Galley & Pantry', dims: '18\' x 16\'', desc: 'Calacatta gold marble countertops with integrated high-efficiency smart ovens.', color: 'rgba(52, 211, 153, 0.1)', coords: 'M 10 90 L 120 90 L 120 180 L 10 180 Z' },
    { name: 'Wellness Deck & Pool', dims: '75\' x 20\'', desc: 'Direct access ocean-facing cedar deck with heated saltwater lap lane.', color: 'rgba(56, 189, 248, 0.15)', coords: 'M 130 110 L 290 110 L 290 180 L 130 180 Z' }
  ];

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Back button & quick actions */}
      <div className="flex justify-between items-center mb-8">
        <button
          id="btn-details-back"
          onClick={onBackToHome}
          className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#0F2D52] hover:text-[#D4AF37] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Listings
        </button>

        <div className="flex gap-2 items-center">
          {/* Virtual Tour Button */}
          <button
            id="btn-open-virtual-tour"
            onClick={() => setShowVirtualTourModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0F2D52] bg-[#D4AF37]/15 hover:bg-[#D4AF37] hover:text-white rounded-full transition-all cursor-pointer shadow-sm border border-[#D4AF37]/30 hover:scale-105"
          >
            <Compass className="w-4 h-4 text-[#D4AF37]" />
            Virtual Tour
          </button>

          {/* Compare Toggle */}
          <button
            id={`details-btn-compare-${property.id}`}
            onClick={() => onToggleCompare(property.id)}
            className={`p-2 rounded-full border cursor-pointer transition-all ${
              isCompared 
                ? 'bg-[#0F2D52] border-[#0F2D52] text-white' 
                : 'bg-white border-gray-200 text-gray-500 hover:text-[#0F2D52]'
            }`}
            title={isCompared ? 'Remove from comparison' : 'Add to comparison'}
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          {/* Favorite Toggle */}
          <button
            id={`details-btn-favorite-${property.id}`}
            onClick={() => onToggleFavorite(property.id)}
            className={`p-2 rounded-full border cursor-pointer transition-all ${
              isFavorite 
                ? 'bg-rose-50 border-rose-150 text-rose-500' 
                : 'bg-white border-gray-200 text-gray-500 hover:text-rose-500'
            }`}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Header Information */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
        <div>
          <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white bg-[#0F2D52] rounded-full mr-2">
            {property.status}
          </span>
          <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#0F2D52] bg-[#D4AF37]/10 rounded-full">
            {property.type}
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-sans font-bold text-[#0F2D52] tracking-tight mt-4 mb-2">
            {property.name}
          </h1>
          <p className="text-gray-500 flex items-center gap-1.5 font-sans font-light">
            <MapPin className="w-4 h-4 text-[#D4AF37]" />
            {property.location}
          </p>
        </div>

        <div className="text-left md:text-right">
          <span className="text-sm font-sans font-bold text-gray-400 block uppercase tracking-widest">
            LISTING PRICE
          </span>
          <span className="text-3xl md:text-4xl lg:text-5xl font-sans font-black text-[#D4AF37] leading-none">
            {formatPrice(property.price, property.status)}
          </span>
        </div>
      </div>

      {/* Media & Tabs Showcase Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Left/Middle: Gallery & Tab Visualizer */}
        <div className="lg:col-span-2 space-y-4">
          {/* Main Visualizer Stage */}
          <div className="relative aspect-[16/9] w-full bg-gray-900 rounded-3xl overflow-hidden shadow-xl border border-gray-100">
            {activeTab === 'details' && (
              <div className="relative w-full h-full">
                <img
                  src={property.gallery[activeImage] || property.image}
                  alt={property.name}
                  className="w-full h-full object-cover"
                />
                <button
                  id="btn-image-overlay-virtual-tour"
                  onClick={() => setShowVirtualTourModal(true)}
                  className="absolute bottom-4 right-4 flex items-center gap-2 px-4 py-2.5 bg-black/60 hover:bg-black/80 text-white rounded-xl border border-white/15 text-xs font-extrabold uppercase tracking-widest backdrop-blur-sm transition-all shadow-lg hover:scale-105 cursor-pointer"
                >
                  <Compass className="w-4 h-4 text-[#D4AF37] animate-spin" style={{ animationDuration: '10s' }} />
                  Start Virtual Tour
                </button>
              </div>
            )}

            {activeTab === 'virtual-360' && (
              <div className="relative w-full h-full bg-gray-950 flex flex-col justify-between p-6">
                <div className="text-center">
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 rounded-full">
                    360° Virtual Walkthrough
                  </span>
                  <p className="text-xs text-gray-400 mt-2">
                    Click and drag below to survey the luxury living spaces.
                  </p>
                </div>
                
                {/* Simulated Panorama Sphere Box */}
                <div className="relative flex-grow flex items-center justify-center overflow-hidden my-4 rounded-2xl bg-[#030d19]">
                  <motion.div
                    className="absolute w-[300%] h-full bg-cover bg-center opacity-70 cursor-grab active:cursor-grabbing flex items-center"
                    style={{
                      backgroundImage: `url(${property.gallery[2] || property.image})`,
                      x: `${rotation360}%`
                    }}
                  />
                  {/* Compass / Center indicator overlay */}
                  <div className="relative z-10 p-4 rounded-full bg-black/60 border border-white/20 text-[#D4AF37] pointer-events-none">
                    <Compass className="w-10 h-10 animate-spin" style={{ animationDuration: '20s' }} />
                  </div>
                </div>

                <div className="flex justify-center gap-4">
                  <button
                    id="btn-rotate-left"
                    onClick={() => setRotation360((prev) => Math.max(-100, prev - 10))}
                    className="px-4 py-2 bg-white/15 hover:bg-white/25 rounded-lg text-xs font-semibold text-white uppercase tracking-wider"
                  >
                    ← Pan Left
                  </button>
                  <button
                    id="btn-rotate-right"
                    onClick={() => setRotation360((prev) => Math.min(100, prev + 10))}
                    className="px-4 py-2 bg-white/15 hover:bg-white/25 rounded-lg text-xs font-semibold text-white uppercase tracking-wider"
                  >
                    Pan Right →
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'video' && (
              <div className="relative w-full h-full bg-gray-950 flex flex-col items-center justify-center p-6">
                <AnimatePresence mode="wait">
                  {!isPlayingVideo ? (
                    <motion.div
                      key="play-overlay"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center"
                    >
                      <button
                        id="btn-play-video"
                        onClick={() => setIsPlayingVideo(true)}
                        className="p-5 bg-[#D4AF37] hover:bg-[#bfa032] text-white rounded-full mx-auto mb-4 hover:scale-110 transition-transform shadow-xl flex items-center justify-center cursor-pointer"
                      >
                        <Play className="w-8 h-8 fill-white translate-x-0.5" />
                      </button>
                      <span className="text-sm font-bold uppercase tracking-widest text-white block">
                        Watch Cinematic Drone Tour
                      </span>
                      <span className="text-xs text-gray-400 block mt-1">
                        High-definition 4K aerial mapping of estate boundaries and coastal wings.
                      </span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="video-player"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 bg-cover bg-center flex flex-col justify-between p-6"
                      style={{ backgroundImage: `url(${property.gallery[1] || property.image})` }}
                    >
                      {/* Video simulated timeline overlay */}
                      <div className="flex justify-between items-center bg-black/50 backdrop-blur-md p-3 rounded-xl border border-white/10 w-full text-white">
                        <span className="text-xs font-semibold flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 bg-rose-550 rounded-full animate-ping block" style={{ backgroundColor: '#F43F5E' }} />
                          Cinematic Drone Survey: Active
                        </span>
                        <button
                          id="btn-stop-video"
                          onClick={() => setIsPlayingVideo(false)}
                          className="text-xs font-bold text-[#D4AF37] hover:underline"
                        >
                          Exit Player
                        </button>
                      </div>

                      <div className="w-full bg-black/40 h-1.5 rounded-full overflow-hidden mt-auto mb-2 border border-white/5 relative">
                        <motion.div
                          className="bg-[#D4AF37] h-full"
                          initial={{ width: '0%' }}
                          animate={{ width: '100%' }}
                          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {activeTab === 'floor-plan' && (
              <div className="w-full h-full bg-gray-50 flex flex-col md:flex-row p-6 gap-6 items-center">
                {/* SVG interactive blueprint */}
                <div className="w-full md:w-1/2 flex items-center justify-center">
                  <svg className="w-full max-w-80 aspect-square border border-gray-200 rounded-xl bg-white p-4 shadow-sm" viewBox="0 0 300 200">
                    <rect width="300" height="200" fill="none" />
                    {rooms.map((room) => (
                      <path
                        key={room.name}
                        d={room.coords}
                        fill={hoveredRoom === room.name ? '#D4AF37' : room.color}
                        stroke="#0F2D52"
                        strokeWidth="1.5"
                        className="transition-all duration-300 cursor-pointer"
                        onMouseEnter={() => setHoveredRoom(room.name)}
                        onMouseLeave={() => setHoveredRoom(null)}
                      />
                    ))}
                    {/* SVG labels */}
                    <text x="35" y="45" fontSize="8" fontWeight="bold" fill="#0F2D52" pointerEvents="none">Master Suite</text>
                    <text x="175" y="55" fontSize="8" fontWeight="bold" fill="#0F2D52" pointerEvents="none">Living Pavilion</text>
                    <text x="35" y="135" fontSize="8" fontWeight="bold" fill="#0F2D52" pointerEvents="none">Chef Galley</text>
                    <text x="175" y="145" fontSize="8" fontWeight="bold" fill="#0F2D52" pointerEvents="none">Pool Deck</text>
                  </svg>
                </div>

                <div className="flex-grow space-y-4 text-gray-800">
                  <div className="text-left">
                    <span className="px-2 py-0.5 bg-[#0F2D52]/10 text-[#0F2D52] rounded text-[10px] font-bold uppercase tracking-wider block w-max mb-1">
                      Interactive Layout
                    </span>
                    <h4 className="font-sans font-extrabold text-[#0F2D52] text-lg">
                      Architectural Floor Plan
                    </h4>
                  </div>
                  
                  <div className="p-4 rounded-2xl bg-white border border-gray-100 shadow-sm min-h-24">
                    {hoveredRoom ? (
                      <div>
                        {rooms.filter(r => r.name === hoveredRoom).map((r) => (
                          <div key={r.name}>
                            <div className="flex justify-between items-center mb-1">
                              <span className="font-sans font-bold text-sm text-[#0F2D52]">{r.name}</span>
                              <span className="font-mono text-xs font-semibold text-[#D4AF37]">{r.dims}</span>
                            </div>
                            <p className="text-xs text-gray-500 font-sans leading-relaxed">{r.desc}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-gray-400 font-sans font-light leading-relaxed flex items-center h-full justify-center">
                        Hover over rooms on the blueprint diagram to view dimensions and structural custom specifications.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Media Tabs Selector */}
          <div className="flex border-b border-gray-100 bg-white p-1 rounded-2xl border border-gray-100 shadow-sm">
            {[
              { id: 'details', label: 'Gallery Photo' },
              { id: 'virtual-360', label: '360° Virtual Tour' },
              { id: 'video', label: 'Drone Video' },
              { id: 'floor-plan', label: 'Floor Plan' }
            ].map((tab) => (
              <button
                key={tab.id}
                id={`details-tab-${tab.id}`}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setIsPlayingVideo(false);
                }}
                className={`flex-1 py-2 text-center text-xs font-semibold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#0F2D52] text-white shadow-md'
                    : 'text-gray-500 hover:text-[#0F2D52] hover:bg-gray-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Gallery Thumbnails List */}
          {activeTab === 'details' && (
            <div className="grid grid-cols-4 gap-3">
              {property.gallery.map((img, index) => (
                <button
                  key={index}
                  id={`btn-thumb-img-${index}`}
                  onClick={() => setActiveImage(index)}
                  className={`aspect-[4/3] rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                    activeImage === index ? 'border-[#D4AF37] shadow-lg' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Pane: Agent Contact Card & Booking Form */}
        <div className="space-y-6">
          {/* Active Listing Specifications Box */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl space-y-4">
            <h3 className="text-base font-sans font-extrabold text-[#0F2D52] uppercase tracking-wider">
              Estate Specifications
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm font-sans">
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100/50 flex flex-col">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">
                  Built-up Area
                </span>
                <span className="font-mono font-bold text-gray-800">{property.area}</span>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100/50 flex flex-col">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">
                  Property Status
                </span>
                <span className="font-bold text-[#D4AF37]">{property.status}</span>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100/50 flex flex-col">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">
                  Bedrooms
                </span>
                <span className="font-bold text-gray-800">{property.bedrooms > 0 ? property.bedrooms : '-'}</span>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100/50 flex flex-col">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">
                  Bathrooms
                </span>
                <span className="font-bold text-gray-800">{property.bathrooms > 0 ? property.bathrooms : '-'}</span>
              </div>
            </div>
          </div>

          {/* Assigned Licensed Broker Agent Card */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl text-center">
            <div className="relative w-20 h-20 rounded-full overflow-hidden mx-auto mb-4 border border-gray-200">
              <img src={agent.image} alt={agent.name} className="w-full h-full object-cover" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] px-2 py-0.5 bg-[#D4AF37]/10 rounded">
              Licensed Broker
            </span>
            <h4 className="font-sans font-bold text-lg text-[#0F2D52] mt-2">
              {agent.name}
            </h4>
            <p className="text-xs text-gray-400 mb-4">{agent.experience} Experience</p>

            <div className="flex gap-2 mb-6">
              <a
                id="btn-details-agent-call"
                href={`tel:${agent.phone}`}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-[#0F2D52] hover:bg-[#0F2D52] hover:text-white text-[#0F2D52] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5" />
                Call
              </a>
              <a
                id="btn-details-agent-email"
                href={`mailto:${agent.email}`}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-gray-200 hover:border-gray-300 text-gray-700 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" />
                Email
              </a>
            </div>

            <div className="border-t border-gray-100 my-4" />

            {/* Interaction Selector Tabs */}
            <div className="flex bg-gray-50 p-1 rounded-xl border border-gray-150 mb-4">
              <button
                type="button"
                id="btn-details-tab-chat"
                onClick={() => setAgentInteractionTab('chat')}
                className={`flex-1 py-1.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  agentInteractionTab === 'chat'
                    ? 'bg-[#0F2D52] text-white shadow-sm'
                    : 'text-gray-500 hover:text-[#0F2D52]'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Live Chat
              </button>
              <button
                type="button"
                id="btn-details-tab-inquiry"
                onClick={() => setAgentInteractionTab('inquiry')}
                className={`flex-1 py-1.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  agentInteractionTab === 'inquiry'
                    ? 'bg-[#0F2D52] text-white shadow-sm'
                    : 'text-gray-500 hover:text-[#0F2D52]'
                }`}
              >
                <ClipboardList className="w-3.5 h-3.5" />
                Inquiry Form
              </button>
            </div>

            {agentInteractionTab === 'chat' ? (
              <ChatWidget property={property} agent={agent} />
            ) : (
              /* In-Line Direct Inquiry Form */
              <form id="details-enquiry-form" onSubmit={handleEnquirySubmit} className="space-y-3.5 text-left">
                <h5 className="text-xs font-extrabold uppercase tracking-widest text-gray-400 mb-1 flex items-center gap-1">
                  <ClipboardList className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Enquire or Schedule
                </h5>
                
                <div>
                  <input
                    id="enquiry-input-name"
                    type="text"
                    placeholder="Your Full Name"
                    required
                    value={enquiryName}
                    onChange={(e) => setEnquiryName(e.target.value)}
                    className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 focus:border-[#0F2D52] focus:ring-1 focus:ring-[#0F2D52] outline-none transition-colors"
                  />
                </div>

                <div>
                  <input
                    id="enquiry-input-phone"
                    type="tel"
                    placeholder="Your Phone Number"
                    required
                    value={enquiryPhone}
                    onChange={(e) => setEnquiryPhone(e.target.value)}
                    className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 focus:border-[#0F2D52] focus:ring-1 focus:ring-[#0F2D52] outline-none transition-colors"
                  />
                </div>

                <div>
                  <textarea
                    id="enquiry-textarea-message"
                    rows={3}
                    placeholder="Message/Requirements"
                    value={enquiryMessage}
                    onChange={(e) => setEnquiryMessage(e.target.value)}
                    className="w-full bg-gray-50 text-xs py-2 px-3 rounded-lg border border-gray-200 focus:border-[#0F2D52] focus:ring-1 focus:ring-[#0F2D52] outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  id="enquiry-btn-submit"
                  type="submit"
                  className="w-full py-2.5 bg-[#D4AF37] hover:bg-[#c29e2e] text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer shadow-md flex items-center justify-center gap-1.5"
                >
                  <Calendar className="w-4 h-4" />
                  Submit Inquiry
                </button>

                <AnimatePresence>
                  {enquirySubmitted && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-3 bg-emerald-50 text-emerald-800 text-[11px] font-medium rounded-lg border border-emerald-100 flex gap-1.5 items-start"
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-550 shrink-0" style={{ color: '#10B981' }} />
                      <span>
                        Inquiry logged successfully! {agent.name} will contact you via phone within 2 hours.
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Description & Amenities Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl">
            <h3 className="text-lg font-sans font-extrabold text-[#0F2D52] uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="p-1 rounded bg-[#D4AF37]/10 text-[#D4AF37]">
                <Sparkles className="w-4 h-4" />
              </span>
              Description
            </h3>
            <p className="text-sm text-gray-600 font-sans font-light leading-relaxed whitespace-pre-line">
              {property.description}
            </p>
          </div>

          {/* Amenities Grid */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl">
            <h3 className="text-lg font-sans font-extrabold text-[#0F2D52] uppercase tracking-wider mb-6 flex items-center gap-2">
              <span className="p-1 rounded bg-[#D4AF37]/10 text-[#D4AF37]">
                <CheckCircle className="w-4 h-4" />
              </span>
              Premium Amenities
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {property.amenities.map((amenity, index) => (
                <div key={index} className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl border border-gray-100/50">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="text-xs font-medium text-gray-700">{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Nearby Attractions Map Block */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl h-max space-y-6">
          <div>
            <h3 className="text-lg font-sans font-extrabold text-[#0F2D52] uppercase tracking-wider flex items-center gap-2">
              <span className="p-1 rounded bg-[#D4AF37]/10 text-[#D4AF37]">
                <MapPin className="w-4 h-4" />
              </span>
              Infrastructure & Transit
            </h3>
            <p className="text-xs text-gray-500 font-sans font-light leading-relaxed mt-2">
              Physical distances to regional airports, metro access rings, and essential hospitals.
            </p>
          </div>

          <div className="space-y-4">
            {property.nearbyPlaces.map((place, index) => (
              <div key={index} className="flex justify-between items-center p-3 rounded-xl bg-gray-50 border border-gray-100/50 hover:bg-white hover:shadow-md hover:border-gray-200 transition-all">
                <div className="flex items-center gap-3">
                  <span className="p-2 bg-white rounded-lg border border-gray-100 shadow-sm">
                    {getNearbyIcon(place.category)}
                  </span>
                  <div>
                    <span className="block text-xs font-bold text-gray-800 line-clamp-1">{place.name}</span>
                    <span className="text-[9px] font-bold font-mono text-gray-400 uppercase tracking-widest">{place.category}</span>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-[#0F2D52] bg-white px-2 py-0.5 rounded border border-gray-100 shadow-sm">
                  {place.distance}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related Properties Panel */}
      {relatedProperties.length > 0 && (
        <div className="mt-16 border-t border-gray-100 pt-12">
          <div className="text-left mb-8">
            <span className="text-[10px] tracking-widest uppercase font-mono text-[#D4AF37] block mb-2 font-bold">
              CURATED SELECTIONS
            </span>
            <h3 className="text-2xl md:text-3xl font-sans font-bold text-[#0F2D52] tracking-tight">
              Related Premium Properties
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProperties.slice(0, 3).map((related) => (
              <div
                key={related.id}
                onClick={() => onViewDetails(related.id)}
                className="cursor-pointer group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                  <img src={related.image} alt={related.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4">
                    <span className="px-2.5 py-1 text-[9px] font-bold text-white uppercase tracking-widest bg-[#0F2D52] rounded-full">
                      {related.type}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-mono text-[#D4AF37] font-bold text-sm">
                      {formatPrice(related.price, related.status)}
                    </span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      {related.status}
                    </span>
                  </div>
                  <h4 className="font-sans font-bold text-gray-900 group-hover:text-[#D4AF37] transition-colors line-clamp-1 text-sm">
                    {related.name}
                  </h4>
                  <p className="text-xs text-gray-500 flex items-center gap-1 mt-1 font-sans font-light">
                    <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                    {related.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Virtual Tour Interactive Modal */}
      <AnimatePresence>
        {showVirtualTourModal && (
          <motion.div
            id="virtual-tour-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowVirtualTourModal(false)}
            className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              id="virtual-tour-modal"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 w-full max-w-5xl h-[85vh] flex flex-col relative"
            >
              {/* Modal Header */}
              <div className="px-6 py-4 border-b border-gray-150 bg-slate-50 flex justify-between items-center shrink-0">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#D4AF37]">
                    Walkthrough Experience
                  </span>
                  <h3 className="text-base font-extrabold text-[#0F2D52] font-sans">
                    Virtual Tour of {property.name}
                  </h3>
                </div>
                <button
                  id="btn-close-virtual-tour"
                  onClick={() => setShowVirtualTourModal(false)}
                  className="p-2 rounded-full hover:bg-gray-200/70 text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
                  title="Close virtual tour"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Responsive Iframe Container */}
              <div className="flex-1 w-full bg-slate-950 relative overflow-hidden">
                <iframe
                  id="virtual-tour-iframe"
                  src="https://www.google.com/maps/embed?pb=!4v1625123456789!6m8!1m7!1sCAoSLEFGMVFpcE80NUpPWTlaX0g1N0gtM0hHUV9scEdaY09sN2V3NXVtQ3hSTXNB!2m2!1d34.020479!2d-118.44138!3f134!4f-10!5f2"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  title="Virtual 3D Property Walkthrough"
                />
              </div>

              {/* Modal Footer helper */}
              <div className="px-6 py-3 bg-slate-50 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-2 shrink-0">
                <p className="text-[11px] text-gray-500 font-sans font-medium">
                  💡 Use your mouse to drag and look around, or click arrows to traverse the luxury chambers.
                </p>
                <button
                  id="btn-footer-close-tour"
                  onClick={() => setShowVirtualTourModal(false)}
                  className="px-4 py-1.5 bg-[#0F2D52] hover:bg-[#184578] text-white text-[10px] font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                >
                  End Session
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
