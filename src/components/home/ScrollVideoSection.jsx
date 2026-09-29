import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

const SCROLL_STAGES = [
  {
    stage: "01",
    subtitle: "BESPOKE ENGRAVING",
    title: "Personalized Initial Charm Bracelets",
    description: "Anti-tarnish 18K gold plated chains customized with your choice of initial letter charms and sparkling birthstones.",
    image: "/images/products/bracelet_1.jpg"
  },
  {
    stage: "02",
    subtitle: "CRYSTAL RESIN ART",
    title: "Real Floral Resin Keychains",
    description: "Hand-poured crystal clear epoxy resin encapsulating real preserved rose petals and 24K gold foil, customized with your name.",
    image: "/images/products/resin_1.jpg"
  },
  {
    stage: "03",
    subtitle: "WEDDING KEEPSAKES",
    title: "Preserved Garland Photo Frames",
    description: "Transform your marriage garland flowers and wedding photograph into a forever illuminated deep wooden shadow box frame.",
    image: "/images/products/frame_1.jpg"
  },
  {
    stage: "04",
    subtitle: "SILK & KUNDAN BANGLES",
    title: "Handcrafted Bridal Bangle Stacks",
    description: "Rich silk thread bangles embellished with Kundan stones and pearl drops, tailored to match your specific saree outfit color.",
    image: "/images/products/bangles_1.jpg"
  }
];

const ScrollVideoSection = () => {
  const [activeStage, setActiveStage] = useState(0);

  // Auto-play through stages every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % SCROLL_STAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const currentData = SCROLL_STAGES[activeStage];

  return (
    <section className="py-16 sm:py-20 bg-[#33070E] text-[#FAF8F5] relative overflow-hidden border-y border-[#D4AF37]/30">
      {/* Background Silk Texture Overlay */}
      <div className="absolute inset-0 silk-shimmer-pattern opacity-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-b border-[#D4AF37]/30 pb-4 mb-8 gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-widest text-[#FAF8F5]">
              ARTISANAL CREATION PROCESS
            </h2>
          </div>

          {/* Interactive Stage Selector Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {SCROLL_STAGES.map((stg, idx) => (
              <button
                key={stg.stage}
                onClick={() => setActiveStage(idx)}
                className={`px-3 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-semibold transition-all shrink-0 border ${
                  activeStage === idx
                    ? 'bg-[#D4AF37] text-[#4A0E17] border-[#F3E5AB] shadow-md scale-105 cursor-pointer'
                    : 'bg-white/10 text-[#EFE6D8]/70 border-white/10 hover:bg-white/20 hover:text-white cursor-pointer'
                }`}
              >
                {stg.stage} {stg.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Center Grid Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Dynamic Image Display Frame (5 cols) */}
          <div className="lg:col-span-5 relative aspect-square max-h-[360px] sm:max-h-[400px] w-full max-w-sm mx-auto rounded-xs overflow-hidden border-2 border-[#D4AF37]/40 shadow-2xl bg-[#4A0E17]">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentData.stage}
                src={currentData.image}
                alt={currentData.title}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="w-full h-full object-cover object-center"
              />
            </AnimatePresence>

            {/* Ambient Shimmer Badge */}
            <div className="absolute bottom-3 left-3 bg-[#4A0E17]/90 backdrop-blur-md px-3 py-1 rounded-xs border border-[#D4AF37]/40 text-[10px] uppercase tracking-widest text-[#F3E5AB] flex items-center gap-1.5 shadow-md">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{currentData.subtitle}</span>
            </div>
          </div>

          {/* Text Content & Navigation (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentData.stage}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-4"
              >
                <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D4AF37] block">
                  ✦ FEATURE {currentData.stage} — {currentData.subtitle} ✦
                </span>

                <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#FAF8F5]">
                  {currentData.title}
                </h3>

                <p className="text-sm sm:text-base font-light text-[#EFE6D8]/85 leading-relaxed max-w-xl">
                  {currentData.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Progress Bar & Arrow Navigation */}
            <div className="pt-6 border-t border-[#D4AF37]/30 flex items-center justify-between gap-4">
              {/* Progress Indicators */}
              <div className="flex items-center gap-2 flex-1 max-w-xs">
                {SCROLL_STAGES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveStage(idx)}
                    className={`h-1.5 flex-1 rounded-full transition-all duration-300 cursor-pointer ${
                      activeStage === idx ? "bg-[#D4AF37] scale-y-125" : "bg-white/20 hover:bg-white/40"
                    }`}
                    aria-label={`Go to stage ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Prev / Next Arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveStage((activeStage - 1 + SCROLL_STAGES.length) % SCROLL_STAGES.length)}
                  className="w-9 h-9 rounded-full border border-[#D4AF37]/40 bg-white/10 text-white flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#4A0E17] transition-all cursor-pointer"
                  aria-label="Previous Stage"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveStage((activeStage + 1) % SCROLL_STAGES.length)}
                  className="w-9 h-9 rounded-full border border-[#D4AF37]/40 bg-white/10 text-white flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#4A0E17] transition-all cursor-pointer"
                  aria-label="Next Stage"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ScrollVideoSection;
