import React, { useState } from 'react';
import { generateGeneralInquiryWhatsAppUrl } from '../../utils/whatsapp';
import { MessageCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const WhatsAppButton = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            className="mb-3 bg-[#1C1917] text-[#FAF8F5] px-4 py-2.5 rounded-2xl shadow-xl border border-[#D4AF37]/40 text-xs flex items-center gap-2 max-w-xs"
          >
            <div className="w-2 h-2 rounded-full bg-[#25D366] animate-ping shrink-0" />
            <div className="leading-snug">
              <span className="font-bold text-[#F3E5AB]">Order on WhatsApp</span>
              <p className="text-[11px] text-[#EFE6D8]/90">Tap to place orders or customize your creation!</p>
            </div>
            <button
              onClick={() => setShowTooltip(false)}
              className="text-[#FAF8F5]/60 hover:text-white ml-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href={generateGeneralInquiryWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="relative group bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center border-2 border-white cursor-pointer"
        aria-label="Contact Gowtrimo Classic on WhatsApp"
      >
        {/* Subtle Green Pulse Wave */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-40 group-hover:opacity-0" />

        <MessageCircle className="w-7 h-7 fill-current relative z-10" />

        {/* Hover Badge */}
        <span className="absolute right-full mr-3 bg-[#1C1917] text-[#FAF8F5] text-xs font-semibold px-3 py-1.5 rounded-md shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Order via WhatsApp
        </span>
      </a>
    </div>
  );
};

export default WhatsAppButton;
