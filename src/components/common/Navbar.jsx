import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { STORE_CONFIG } from '../../config/store';
import { generateGeneralInquiryWhatsAppUrl } from '../../utils/whatsapp';
import { ShoppingBag, Search, Menu, X, MessageCircle, ChevronRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems, openCart, isSearchOpen, setIsSearchOpen, searchQuery, setSearchQuery } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop All', path: '/shop' },
    { name: 'Bracelets', path: '/category/bracelets' },
    { name: 'Resin Art', path: '/category/resin-art' },
    { name: 'Custom Frames', path: '/category/frames' },
    { name: 'Bangles', path: '/category/bangles' },
    { name: 'Accessories', path: '/category/accessories' },
    { name: 'About Us', path: '/about' },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#1C1917] text-[#FAF8F5] py-2 px-4 text-xs font-light tracking-widest text-center border-b border-[#D4AF37]/20 relative z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className="hidden sm:inline-block text-[#D4AF37]">✦ HANDMADE WITH LOVE • CUSTOMIZED • UNIQUE • TIMELESS ✦</span>
          <span className="mx-auto sm:mx-0 font-medium tracking-wider text-xs text-amber-200">
            ✦ HANDMADE WITH LOVE • BESPOKE CUSTOM GIFTS & ACCESSORIES ✦
          </span>
          <a
            href={generateGeneralInquiryWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-1.5 text-[#F3E5AB] hover:text-white transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>WhatsApp Order</span>
          </a>
        </div>
      </div>

      {/* Main Floating Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#FAF8F5]/95 backdrop-blur-md shadow-md py-2 border-b border-[#D4AF37]/30'
            : 'bg-[#FAF8F5] py-2.5 sm:py-3.5 border-b border-[#E8DFD8]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
          {/* Left: Mobile Menu Trigger & Search */}
          <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 shrink-0">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-1.5 sm:p-2 text-[#4A0E17] hover:text-[#D4AF37] transition-colors rounded-lg hover:bg-amber-900/5"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="hidden sm:flex items-center gap-2 text-xs uppercase tracking-widest text-[#1C1917]/70 hover:text-[#4A0E17] transition-colors p-2"
              aria-label="Search Products"
            >
              <Search className="w-4 h-4 text-[#D4AF37]" />
              <span>Search</span>
            </button>
          </div>

          {/* Center: Brand Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group py-0.5 min-w-0 justify-center">
            <img
              src="/images/logo.png"
              alt="Gowtrimo Classic Logo"
              className="w-9 h-9 sm:w-12 sm:h-12 md:w-14 md:h-14 object-contain filter drop-shadow-md group-hover:scale-105 transition-transform duration-300 shrink-0"
            />
            <div className="flex flex-col min-w-0 leading-tight">
              <span className="font-serif text-base sm:text-2xl md:text-3xl font-bold tracking-wider text-[#1C1917] group-hover:text-[#4A0E17] transition-colors truncate">
                GOWTRIMO <span className="italic font-normal text-[#D4AF37]">Classic</span>
              </span>
              <span className="text-[7.5px] sm:text-[9px] md:text-[10px] tracking-[0.16em] sm:tracking-[0.25em] font-medium uppercase text-[#9A7B38] -mt-0.5 sm:-mt-1 truncate">
                HANDMADE WITH LOVE
              </span>
            </div>
          </Link>

          {/* Right: Actions (Search, Admin, WhatsApp, Cart) */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="sm:hidden p-1.5 text-[#1C1917] hover:text-[#4A0E17] rounded-lg hover:bg-amber-900/5"
              aria-label="Search"
            >
              <Search className="w-5 h-5 text-[#1C1917]" />
            </button>

            <Link
              to="/admin"
              className="hidden sm:flex p-2 text-[#4A0E17] hover:text-[#D4AF37] transition-colors items-center gap-1 text-xs font-semibold"
              title="Admin Control Panel"
            >
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span className="hidden xl:inline text-[11px] uppercase tracking-wider text-stone-700">Admin</span>
            </Link>

            <a
              href={generateGeneralInquiryWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 bg-[#25D366]/10 text-[#0F4C3A] hover:bg-[#25D366] hover:text-white px-3.5 py-1.5 rounded-full border border-[#25D366]/30 transition-all text-xs font-semibold tracking-wide"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366] group-hover:text-white" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={openCart}
              className="relative p-2 sm:p-2.5 bg-[#4A0E17] text-[#FAF8F5] rounded-full hover:bg-[#681A25] transition-all shadow-md group border border-[#D4AF37]/40"
              aria-label="Shopping Cart Drawer"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 text-[#F3E5AB] group-hover:scale-110 transition-transform" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#D4AF37] text-[#4A0E17] text-[10px] sm:text-[11px] font-bold w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center border-2 border-[#FAF8F5]">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center justify-center gap-7 pt-2.5 pb-0.5 border-t border-[#E8DFD8]/50 mt-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-xs uppercase tracking-[0.18em] font-medium transition-all relative py-1 hover:text-[#4A0E17] ${
                location.pathname === link.path
                  ? 'text-[#4A0E17] font-semibold'
                  : 'text-[#1C1917]/75'
              }`}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D4AF37]"
                />
              )}
            </Link>
          ))}
        </nav>
      </header>

      {/* Expandable Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-[105px] left-0 right-0 bg-[#FAF8F5] border-b border-[#D4AF37]/40 p-4 shadow-xl z-30"
          >
            <div className="max-w-3xl mx-auto flex items-center gap-3">
              <Search className="w-5 h-5 text-[#D4AF37]" />
              <input
                type="text"
                placeholder="Search for Bracelets, Resin Art, Custom Photo Frames, Bangles, Charms..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-b border-[#1C1917]/20 py-2 text-base text-[#1C1917] focus:outline-none focus:border-[#4A0E17] placeholder:text-[#1C1917]/40"
                autoFocus
              />
              <Link
                to={`/shop?search=${encodeURIComponent(searchQuery)}`}
                onClick={() => setIsSearchOpen(false)}
                className="bg-[#4A0E17] text-[#FAF8F5] px-5 py-2 text-xs uppercase tracking-wider font-semibold rounded-sm hover:bg-[#681A25]"
              >
                Search
              </Link>
              <button
                onClick={() => setIsSearchOpen(false)}
                className="p-2 text-[#1C1917]/60 hover:text-[#4A0E17]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[85%] max-w-sm bg-[#FAF8F5] z-50 p-6 shadow-2xl flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#E8DFD8] pb-4 mb-6">
                  <div className="flex items-center gap-2">
                    <img src="/images/logo.png" alt="Gowtrimo Logo" className="w-8 h-8 object-contain" />
                    <span className="font-serif text-lg font-bold text-[#4A0E17]">
                      {STORE_CONFIG.brandName}
                    </span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 text-[#1C1917]"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="flex flex-col gap-3">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      to={link.path}
                      className="flex items-center justify-between text-sm uppercase tracking-widest font-medium text-[#1C1917] py-2 border-b border-[#E8DFD8]/40 hover:text-[#4A0E17]"
                    >
                      <span>{link.name}</span>
                      <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
                    </Link>
                  ))}
                  <Link
                    to="/admin"
                    className="flex items-center justify-between text-sm uppercase tracking-widest font-semibold text-[#D4AF37] py-2 border-b border-[#E8DFD8]/40 mt-2"
                  >
                    <span className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#D4AF37]" /> Admin Control Panel
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
                  </Link>
                </div>
              </div>

              <div className="pt-6 border-t border-[#E8DFD8] mt-8">
                <a
                  href={generateGeneralInquiryWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 px-4 rounded-sm font-semibold text-xs tracking-wider uppercase shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order Directly on WhatsApp</span>
                </a>
                <p className="text-center text-[11px] text-[#1C1917]/60 mt-4 font-medium">
                  {STORE_CONFIG.address} • Ph: {STORE_CONFIG.phone}
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
