import React, { useState } from 'react';
import { Heart, Share2, Eye, Calendar, BedDouble, Bath, Car, Maximize, Copy, Check, Plus, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Property } from '../types';

interface PropertyCardProps {
  key?: string;
  property: Property;
  isFavorite: boolean;
  isCompared: boolean;
  onToggleFavorite: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onViewDetails: (id: string) => void;
  onBookVisit: (property: Property) => void;
}

export default function PropertyCard({
  property,
  isFavorite,
  isCompared,
  onToggleFavorite,
  onToggleCompare,
  onViewDetails,
  onBookVisit
}: PropertyCardProps) {
  const [showShare, setShowShare] = useState(false);
  const [copied, setCopied] = useState(false);

  const formatPrice = (price: number, status: string) => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
    return status === 'For Rent' ? `${formatted}/mo` : formatted;
  };

  const handleShareClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowShare(!showShare);
  };

  const handleCopyLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${window.location.origin}/#property-${property.id}`);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      setShowShare(false);
    }, 1500);
  };

  const handleShareSocial = (e: React.MouseEvent, platform: string) => {
    e.stopPropagation();
    let url = '';
    const shareUrl = encodeURIComponent(`${window.location.origin}/#property-${property.id}`);
    const shareText = encodeURIComponent(`Check out this beautiful property: ${property.name}`);
    if (platform === 'whatsapp') {
      url = `https://wa.me/?text=${shareText}%20${shareUrl}`;
    } else if (platform === 'facebook') {
      url = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`;
    } else if (platform === 'linkedin') {
      url = `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`;
    }
    window.open(url, '_blank');
    setShowShare(false);
  };

  return (
    <motion.div
      id={`property-card-${property.id}`}
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-2xl transition-all duration-300 flex flex-col h-full relative group"
    >
      {/* Property Image & Status Badges */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
        <img
          src={property.image}
          alt={property.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        
        {/* Status Badge */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          <span className={`px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white rounded-full ${
            property.status === 'For Sale' ? 'bg-[#D4AF37]' : 'bg-[#0F2D52]'
          }`}>
            {property.status}
          </span>
          <span className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#0F2D52] bg-white rounded-full shadow-sm">
            {property.type}
          </span>
        </div>

        {/* Top Right Action Overlay (Favorite & Compare) */}
        <div className="absolute top-4 right-4 z-10 flex gap-2">
          {/* Compare Button */}
          <button
            id={`btn-compare-prop-${property.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare(property.id);
            }}
            className={`p-2 rounded-full cursor-pointer transition-colors shadow-md ${
              isCompared 
                ? 'bg-[#0F2D52] text-white hover:bg-[#0c233f]' 
                : 'bg-white text-gray-700 hover:text-[#0F2D52]'
            }`}
            title={isCompared ? 'Remove from Compare' : 'Add to Compare'}
          >
            {isCompared ? <CheckCircle className="w-4.5 h-4.5 text-[#D4AF37]" /> : <Plus className="w-4.5 h-4.5" />}
          </button>

          {/* Favorite Button */}
          <button
            id={`btn-favorite-prop-${property.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(property.id);
            }}
            className={`p-2 rounded-full cursor-pointer transition-colors shadow-md ${
              isFavorite 
                ? 'bg-rose-550 text-white' 
                : 'bg-white text-gray-500 hover:text-rose-500'
            }`}
            style={{ backgroundColor: isFavorite ? '#F43F5E' : 'white' }}
            title={isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
          >
            <Heart className={`w-4.5 h-4.5 ${isFavorite ? 'fill-white' : ''}`} />
          </button>
        </div>

        {/* Floating Share Menu Anchor */}
        <div className="absolute bottom-4 right-4 z-20">
          <button
            id={`btn-share-prop-${property.id}`}
            onClick={handleShareClick}
            className="p-2.5 rounded-full bg-black/50 hover:bg-black/75 backdrop-blur-md text-white transition-all cursor-pointer shadow-md"
            title="Share Property"
          >
            <Share2 className="w-4 h-4" />
          </button>

          {/* Share Dropdown */}
          <AnimatePresence>
            {showShare && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 10 }}
                className="absolute right-0 bottom-12 bg-white rounded-xl shadow-xl border border-gray-100 p-2 min-w-40 z-30"
              >
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-2 py-1 mb-1">
                  Share Listing
                </div>
                <button
                  id={`btn-copy-link-prop-${property.id}`}
                  onClick={handleCopyLink}
                  className="w-full text-left text-xs px-3 py-2 hover:bg-gray-50 rounded-lg flex items-center justify-between text-gray-700 cursor-pointer"
                >
                  <span className="flex items-center gap-1.5">
                    <Copy className="w-3.5 h-3.5" />
                    Copy Link
                  </span>
                  {copied ? <Check className="w-3 h-3 text-emerald-500" /> : null}
                </button>
                <button
                  id={`btn-share-wa-prop-${property.id}`}
                  onClick={(e) => handleShareSocial(e, 'whatsapp')}
                  className="w-full text-left text-xs px-3 py-2 hover:bg-emerald-50 rounded-lg flex items-center gap-1.5 text-gray-700 hover:text-emerald-700 cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.022-.015-.029-.018-.112-.057a15.22 15.22 0 01-.84-.396c-.343-.162-.647-.282-.907-.282-.26 0-.523.12-.76.356-.237.236-.61.765-.747.901-.137.136-.26.15-.49.032-.23-.118-.971-.358-1.85-1.142-.68-.61-1.14-1.363-1.274-1.6a.434.434 0 01.014-.403c.09-.126.23-.298.347-.446.115-.148.156-.25.234-.415.078-.164.04-.31-.02-.44-.06-.129-.533-1.285-.73-1.763-.192-.465-.383-.4-.523-.408-.135-.006-.29-.007-.446-.007-.156 0-.41.058-.624.288-.214.23-.816.797-.816 1.944 0 1.148.833 2.257.949 2.414.116.157 1.64 2.506 3.974 3.513.555.24 1.058.4 1.47.53.557.177 1.062.152 1.462.093.445-.066 1.369-.56 1.561-1.1.192-.54.192-1.004.135-1.1-.057-.095-.213-.15-.445-.264zM12 2C6.48 2 2 6.48 2 12a9.9 9.9 0 002.3 6.3l-1.5 5.5 5.6-1.5A9.9 9.9 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.61 0-3.13-.42-4.46-1.15l-.32-.19-3.32.87.89-3.25-.21-.33A7.95 7.95 0 014 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z" />
                  </svg>
                  WhatsApp
                </button>
                <button
                  id={`btn-share-fb-prop-${property.id}`}
                  onClick={(e) => handleShareSocial(e, 'facebook')}
                  className="w-full text-left text-xs px-3 py-2 hover:bg-blue-50 rounded-lg flex items-center gap-1.5 text-gray-700 hover:text-blue-700 cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                  </svg>
                  Facebook
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Property Details Content Area */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Price & Rating */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xl font-sans font-bold text-[#0F2D52]">
            {formatPrice(property.price, property.status)}
          </span>
          {property.rating && (
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-700 flex items-center gap-1">
              ★ {property.rating}
            </span>
          )}
        </div>

        {/* Property Name */}
        <h3 className="text-lg font-sans font-bold text-gray-950 mb-1 group-hover:text-[#D4AF37] transition-colors line-clamp-1">
          {property.name}
        </h3>

        {/* Location */}
        <p className="text-xs font-medium text-gray-400 flex items-center gap-1 mb-4 line-clamp-1">
          <svg className="w-3.5 h-3.5 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {property.location}
        </p>

        {/* Short Description */}
        <p className="text-xs text-gray-500 font-sans font-light leading-relaxed mb-5 line-clamp-2">
          {property.description}
        </p>

        {/* Divider */}
        <div className="border-t border-gray-100 my-auto pt-4" />

        {/* Specifications Icons */}
        <div className="grid grid-cols-4 gap-2 mb-5 text-center bg-gray-50/50 p-2.5 rounded-xl border border-gray-100/50">
          <div className="flex flex-col items-center">
            <Maximize className="w-4 h-4 text-gray-400 mb-1" />
            <span className="text-[10px] font-bold text-gray-700 leading-none">{property.area}</span>
            <span className="text-[8px] font-medium text-gray-400 mt-1 uppercase tracking-widest">Area</span>
          </div>

          <div className="flex flex-col items-center">
            <BedDouble className="w-4 h-4 text-gray-400 mb-1" />
            <span className="text-[10px] font-bold text-gray-700 leading-none">{property.bedrooms > 0 ? property.bedrooms : '-'}</span>
            <span className="text-[8px] font-medium text-gray-400 mt-1 uppercase tracking-widest">Beds</span>
          </div>

          <div className="flex flex-col items-center">
            <Bath className="w-4 h-4 text-gray-400 mb-1" />
            <span className="text-[10px] font-bold text-gray-700 leading-none">{property.bathrooms > 0 ? property.bathrooms : '-'}</span>
            <span className="text-[8px] font-medium text-gray-400 mt-1 uppercase tracking-widest">Baths</span>
          </div>

          <div className="flex flex-col items-center">
            <Car className="w-4 h-4 text-gray-400 mb-1" />
            <span className="text-[10px] font-bold text-gray-700 leading-none">{property.parking > 0 ? property.parking : '-'}</span>
            <span className="text-[8px] font-medium text-gray-400 mt-1 uppercase tracking-widest">Parking</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 mt-auto">
          <button
            id={`btn-view-details-prop-${property.id}`}
            onClick={() => onViewDetails(property.id)}
            className="py-2.5 rounded-lg border border-[#0F2D52] hover:bg-[#0F2D52] hover:text-white text-[#0F2D52] text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            View Details
          </button>
          <button
            id={`btn-book-visit-prop-${property.id}`}
            onClick={() => onBookVisit(property)}
            className="py-2.5 rounded-lg bg-[#D4AF37] hover:bg-[#bfa032] text-white text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm shadow-[#D4AF37]/20"
          >
            <Calendar className="w-3.5 h-3.5" />
            Book Visit
          </button>
        </div>
      </div>
    </motion.div>
  );
}
