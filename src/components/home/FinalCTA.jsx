import React from 'react';
import { Link } from 'react-router-dom';
import { generateGeneralInquiryWhatsAppUrl } from '../../utils/whatsapp';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const FinalCTA = () => {
  const whatsappUrl = generateGeneralInquiryWhatsAppUrl("Hi GOWTRIMO CLASSIC, I would like to explore your custom gift options and order on WhatsApp.");

  return (
    <section className="relative py-28 bg-[#2A060B] text-[#FAF8F5] overflow-hidden text-center">
      {/* Background Visual Layer */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/products/frame_1.jpg"
          alt="Gowtrimo Classic Handmade Gifts"
          className="w-full h-full object-cover filter brightness-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2A060B] via-[#2A060B]/80 to-[#2A060B]/90" />
        <div className="absolute inset-0 silk-shimmer-pattern opacity-15 pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] font-semibold text-[#D4AF37]">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>HANDMADE WITH LOVE</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl font-normal text-[#FAF8F5] leading-tight">
            GIVE A GIFT <br className="hidden sm:inline" />
            <span className="italic gold-gradient-text">THAT LASTS FOREVER.</span>
          </h2>

          <p className="text-base sm:text-xl text-[#EFE6D8]/85 font-light max-w-2xl mx-auto leading-relaxed">
            Explore our handcrafted custom bracelets, resin art, preserved wedding frames & bangles, or connect directly on WhatsApp to personalize your order.
          </p>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link
              to="/shop"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#D4AF37] hover:bg-[#E6C875] text-[#4A0E17] font-bold text-xs uppercase tracking-[0.2em] px-8 py-4 rounded-xs shadow-2xl transition-all duration-300 hover:scale-105 group border border-[#F3E5AB]"
            >
              <span>EXPLORE CREATIONS</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1EBE5B] text-white font-bold text-xs uppercase tracking-[0.2em] px-8 py-4 rounded-xs shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>ORDER VIA WHATSAPP</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
