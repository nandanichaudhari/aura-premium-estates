import React, { useState, useEffect } from 'react';
import { Phone, CheckSquare, Menu, X, ShieldAlert, Award, Compass, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentView: string;
  setView: (view: string) => void;
  compareCount: number;
  onOpenScheduleModal: () => void;
  currentUser: any;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export default function Navbar({ currentView, setView, compareCount, onOpenScheduleModal, currentUser, onOpenAuth, onLogout }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', id: 'home', target: 'hero' },
    { label: 'Properties', id: 'home', target: 'properties' },
    { label: 'Categories', id: 'home', target: 'categories' },
    { label: 'Projects', id: 'home', target: 'projects' },
    { label: 'Services', id: 'home', target: 'services' },
    { label: 'Process', id: 'home', target: 'process' },
    { label: 'Team', id: 'home', target: 'team' },
    { label: 'Blogs', id: 'home', target: 'blogs' },
    { label: 'FAQ', id: 'home', target: 'faq' },
    { label: 'Contact', id: 'home', target: 'contact' }
  ];

  const handleNavClick = (view: string, targetId?: string) => {
    setView(view);
    setIsOpen(false);
    
    if (view === 'home' && targetId) {
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled || currentView !== 'home'
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
          : 'bg-gradient-to-b from-black/60 to-transparent text-white py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            id="nav-logo"
            onClick={() => handleNavClick('home', 'hero')}
            className="flex items-center space-x-2 text-left cursor-pointer group"
          >
            <span className={`p-2 rounded-lg transition-colors ${
              scrolled || currentView !== 'home' ? 'bg-[#0F2D52] text-white' : 'bg-white text-[#0F2D52]'
            }`}>
              <Compass className="w-6 h-6 animate-pulse" />
            </span>
            <div>
              <span className={`block font-sans font-bold text-xl tracking-wider uppercase ${
                scrolled || currentView !== 'home' ? 'text-[#0F2D52]' : 'text-white'
              }`}>
                Aura
              </span>
              <span className={`block text-[9px] tracking-widest uppercase font-mono -mt-1 ${
                scrolled || currentView !== 'home' ? 'text-[#D4AF37]' : 'text-[#D4AF37]'
              }`}>
                Premium Estates
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-5 xl:space-x-6 text-sm font-medium">
            {navItems.map((item, index) => (
              <button
                key={index}
                id={`nav-item-${index}`}
                onClick={() => handleNavClick(item.id, item.target)}
                className={`relative py-1 cursor-pointer hover:text-[#D4AF37] transition-colors ${
                  currentView === 'home'
                    ? scrolled
                      ? 'text-gray-700'
                      : 'text-white hover:text-[#D4AF37]'
                    : 'text-gray-700'
                }`}
              >
                {item.label}
              </button>
            ))}

            <button
              id="nav-compare"
              onClick={() => handleNavClick('compare')}
              className={`relative py-1 cursor-pointer hover:text-[#D4AF37] transition-colors flex items-center gap-1 ${
                currentView === 'compare' ? 'text-[#D4AF37]' : (scrolled || currentView !== 'home' ? 'text-gray-700' : 'text-white')
              }`}
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Compare
              {compareCount > 0 && (
                <span className="absolute -top-1.5 -right-3 px-1.5 py-0.5 text-[9px] bg-[#D4AF37] text-white rounded-full font-bold">
                  {compareCount}
                </span>
              )}
            </button>

            {currentUser && (currentUser.role === 'Admin' || currentUser.role === 'Agent') && (
              <button
                id="nav-admin"
                onClick={() => handleNavClick('admin')}
                className={`flex items-center gap-1.5 py-1 px-3.5 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-white cursor-pointer ${
                  currentView === 'admin'
                    ? 'bg-[#D4AF37] border-[#D4AF37] text-white'
                    : scrolled || currentView !== 'home'
                    ? 'border-[#0F2D52] text-[#0F2D52]'
                    : 'border-white/40 text-white'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                Admin
              </button>
            )}

            {currentUser ? (
              <div className="flex items-center gap-2 bg-[#0F2D52]/10 dark:bg-white/10 px-3 py-1 rounded-full border border-[#D4AF37]/30 text-xs font-medium">
                <span className={`px-1.5 py-0.5 rounded text-[8px] uppercase tracking-wider font-mono font-bold text-white ${
                  currentUser.role === 'Admin' ? 'bg-red-500' : currentUser.role === 'Agent' ? 'bg-[#0F2D52]' : 'bg-amber-500'
                }`}>
                  {currentUser.role}
                </span>
                <span className={scrolled || currentView !== 'home' ? 'text-gray-850 font-bold' : 'text-white font-bold'}>
                  {currentUser.name.split(' ')[0]}
                </span>
                <button
                  onClick={onLogout}
                  className="p-1 text-red-500 hover:text-red-700 font-bold text-[10px] uppercase font-mono tracking-wider cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                id="nav-signin"
                onClick={onOpenAuth}
                className={`flex items-center gap-1 py-1 px-3.5 text-xs font-semibold uppercase tracking-wider border rounded-full transition-all duration-300 hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-white cursor-pointer ${
                  scrolled || currentView !== 'home'
                    ? 'border-[#0F2D52] text-[#0F2D52]'
                    : 'border-white/40 text-white'
                }`}
              >
                Sign In
              </button>
            )}
          </div>

          {/* Desktop Right Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <a
              id="btn-whatsapp"
              href="https://wa.me/15552345678"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white transition-colors cursor-pointer"
              title="Chat on WhatsApp"
            >
              <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.022-.015-.029-.018-.112-.057a15.22 15.22 0 01-.84-.396c-.343-.162-.647-.282-.907-.282-.26 0-.523.12-.76.356-.237.236-.61.765-.747.901-.137.136-.26.15-.49.032-.23-.118-.971-.358-1.85-1.142-.68-.61-1.14-1.363-1.274-1.6a.434.434 0 01.014-.403c.09-.126.23-.298.347-.446.115-.148.156-.25.234-.415.078-.164.04-.31-.02-.44-.06-.129-.533-1.285-.73-1.763-.192-.465-.383-.4-.523-.408-.135-.006-.29-.007-.446-.007-.156 0-.41.058-.624.288-.214.23-.816.797-.816 1.944 0 1.148.833 2.257.949 2.414.116.157 1.64 2.506 3.974 3.513.555.24 1.058.4 1.47.53.557.177 1.062.152 1.462.093.445-.066 1.369-.56 1.561-1.1.192-.54.192-1.004.135-1.1-.057-.095-.213-.15-.445-.264zM12 2C6.48 2 2 6.48 2 12a9.9 9.9 0 002.3 6.3l-1.5 5.5 5.6-1.5A9.9 9.9 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.61 0-3.13-.42-4.46-1.15l-.32-.19-3.32.87.89-3.25-.21-.33A7.95 7.95 0 014 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z" />
              </svg>
            </a>
            <a
              id="btn-call"
              href="tel:+15552345678"
              className="p-2.5 rounded-full bg-[#0F2D52] hover:bg-[#1a3f6d] text-white border border-white/25 transition-colors cursor-pointer"
              title="Call Us Now"
            >
              <Phone className="w-4.5 h-4.5" />
            </a>
            <button
              id="btn-schedule-visit"
              onClick={onOpenScheduleModal}
              className="flex items-center gap-1.5 py-2 px-4 rounded-full bg-[#D4AF37] hover:bg-[#c29e2e] text-white text-xs font-semibold uppercase tracking-wider shadow-md transition-all duration-300 hover:scale-105 cursor-pointer"
            >
              <CheckSquare className="w-3.5 h-3.5" />
              Schedule Visit
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              id="btn-compare-mobile"
              onClick={() => handleNavClick('compare')}
              className="relative p-2 text-current"
            >
              <RefreshCw className="w-5 h-5" />
              {compareCount > 0 && (
                <span className="absolute top-0 right-0 px-1.5 py-0.5 text-[8px] bg-[#D4AF37] text-white rounded-full font-bold">
                  {compareCount}
                </span>
              )}
            </button>
            <button
              id="btn-menu-mobile"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-current"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white text-gray-800 border-t border-gray-100 overflow-hidden shadow-xl"
          >
            <div className="px-4 pt-2 pb-6 space-y-1.5 max-h-[80vh] overflow-y-auto">
              {navItems.map((item, index) => (
                <button
                  key={index}
                  id={`mobile-nav-item-${index}`}
                  onClick={() => handleNavClick(item.id, item.target)}
                  className="block w-full text-left px-3 py-2.5 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-[#D4AF37] rounded-lg transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}

              <div className="border-t border-gray-100 my-2 pt-2"></div>

              <button
                id="mobile-nav-compare"
                onClick={() => handleNavClick('compare')}
                className="flex items-center gap-2 w-full text-left px-3 py-2.5 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-[#D4AF37] rounded-lg cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                Compare Properties ({compareCount})
              </button>

              {currentUser && (currentUser.role === 'Admin' || currentUser.role === 'Agent') && (
                <button
                  id="mobile-nav-admin"
                  onClick={() => handleNavClick('admin')}
                  className="flex items-center gap-2 w-full text-left px-3 py-2.5 text-base font-medium text-[#0F2D52] hover:bg-gray-50 hover:text-[#D4AF37] rounded-lg cursor-pointer"
                >
                  <ShieldAlert className="w-4 h-4 text-[#D4AF37]" />
                  Admin Dashboard
                </button>
              )}

              {currentUser ? (
                <div className="flex flex-col gap-1 p-3 bg-gray-50 rounded-xl border border-gray-150">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500 font-medium">Logged in as {currentUser.name}</span>
                    <span className="px-1.5 py-0.5 rounded text-[8px] bg-[#0F2D52] text-white font-mono font-extrabold uppercase">
                      {currentUser.role}
                    </span>
                  </div>
                  <button
                    onClick={() => { setIsOpen(false); onLogout(); }}
                    className="mt-2 text-left text-xs font-bold text-red-500 uppercase font-mono tracking-wider"
                  >
                    Logout Account
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { setIsOpen(false); onOpenAuth(); }}
                  className="w-full text-left px-3 py-2.5 text-base font-medium text-[#D4AF37] hover:bg-gray-50 rounded-lg cursor-pointer font-bold"
                >
                  Sign In / Create Account
                </button>
              )}

              <div className="pt-4 flex flex-col gap-2">
                <button
                  id="mobile-btn-schedule"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenScheduleModal();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#D4AF37] text-white font-semibold uppercase tracking-wider text-sm cursor-pointer"
                >
                  <CheckSquare className="w-4 h-4" />
                  Schedule Visit
                </button>
                <div className="flex gap-2">
                  <a
                    id="mobile-btn-call"
                    href="tel:+15552345678"
                    className="flex-1 flex items-center justify-center gap-1 py-2.5 px-2 rounded-lg bg-[#0F2D52] text-white font-semibold text-xs sm:text-sm cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call Agency
                  </a>
                  <a
                    id="mobile-btn-whatsapp"
                    href="https://wa.me/15552345678"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-1 py-2.5 px-2 rounded-lg bg-emerald-500 text-white font-semibold text-xs sm:text-sm cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.022-.015-.029-.018-.112-.057a15.22 15.22 0 01-.84-.396c-.343-.162-.647-.282-.907-.282-.26 0-.523.12-.76.356-.237.236-.61.765-.747.901-.137.136-.26.15-.49.032-.23-.118-.971-.358-1.85-1.142-.68-.61-1.14-1.363-1.274-1.6a.434.434 0 01.014-.403c.09-.126.23-.298.347-.446.115-.148.156-.25.234-.415.078-.164.04-.31-.02-.44-.06-.129-.533-1.285-.73-1.763-.192-.465-.383-.4-.523-.408-.135-.006-.29-.007-.446-.007-.156 0-.41.058-.624.288-.214.23-.816.797-.816 1.944 0 1.148.833 2.257.949 2.414.116.157 1.64 2.506 3.974 3.513.555.24 1.058.4 1.47.53.557.177 1.062.152 1.462.093.445-.066 1.369-.56 1.561-1.1.192-.54.192-1.004.135-1.1-.057-.095-.213-.15-.445-.264zM12 2C6.48 2 2 6.48 2 12a9.9 9.9 0 002.3 6.3l-1.5 5.5 5.6-1.5A9.9 9.9 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.61 0-3.13-.42-4.46-1.15l-.32-.19-3.32.87.89-3.25-.21-.33A7.95 7.95 0 014 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z" />
                    </svg>
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
