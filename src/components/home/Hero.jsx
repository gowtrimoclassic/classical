import React from 'react';
import { Link } from 'react-router-dom';
import { STORE_CONFIG } from '../../config/store';
import { generateGeneralInquiryWhatsAppUrl } from '../../utils/whatsapp';
import { Sparkles, ArrowRight, MessageCircle, Heart, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  const whatsappUrl = generateGeneralInquiryWhatsAppUrl();

  return (
    <section className="relative min-h-[70vh] lg:min-h-[80vh] flex items-center justify-center bg-[#2D0B12] text-[#FAF8F5] overflow-hidden">
      {/* Background Visual Layer */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/products/resin_1.jpg"
          alt="Handcrafted Resin Art & Custom Accessories"
          className="w-full h-full object-cover object-center opacity-30 scale-105 filter brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2D0B12] via-[#2D0B12]/80 to-[#2D0B12]/60" />
        <div className="absolute inset-0 silk-shimmer-pattern opacity-15 pointer-events-none" />
      </div>

      {/* Hero Content Layer */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center py-14 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-[#4A0E17]/90 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#D4AF37]/40 mb-4 text-[11px] uppercase tracking-[0.2em] text-[#F3E5AB]"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>BESPOKE HANDCRAFTED CREATIONS & RESIN ART</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal leading-[1.15] tracking-tight text-[#FAF8F5] max-w-3xl mx-auto"
        >
          Customized Keepsakes, <br className="hidden sm:inline" />
          <span className="italic font-light gold-gradient-text">Crafted with Love.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-4 text-sm sm:text-base font-light text-[#EFE6D8]/90 max-w-xl mx-auto leading-relaxed"
        >
          Explore personalized gold charm bracelets, crystal clear resin art keychains, preserved wedding photo frames & bridal bangles.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5"
        >
          <Link
            to="/shop"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#E6C875] text-[#4A0E17] font-bold text-xs uppercase tracking-[0.18em] px-7 py-3.5 rounded-xs shadow-lg transition-all duration-300 hover:scale-105 group border border-[#F3E5AB]"
          >
            <span>Explore Custom Creations</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5B] text-white font-bold text-xs uppercase tracking-[0.18em] px-7 py-3.5 rounded-xs shadow-lg transition-all duration-300 hover:scale-105"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Order via WhatsApp</span>
          </a>
        </motion.div>

        {/* Trust Feature Highlights */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 pt-6 border-t border-[#D4AF37]/20 grid grid-cols-2 md:grid-cols-4 gap-3 text-[11px] text-[#F3E5AB]/80 uppercase tracking-widest font-light"
        >
          <div className="flex items-center justify-center gap-1.5">
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            <span>Custom Name & Lettering</span>
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            <span>Preserved Floral Frames</span>
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            <span>Direct WhatsApp Order</span>
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            <span>Pan-India Safe Dispatch</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Divider */}
      <div className="absolute bottom-0 inset-x-0 h-8 bg-gradient-to-t from-[#FAF8F5] to-transparent pointer-events-none" />
    </section>
  );
};

export default Hero;
