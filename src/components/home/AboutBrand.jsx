import React from 'react';
import { STORE_CONFIG } from '../../config/store';
import { Sparkles, CheckCircle2 } from 'lucide-react';

const AboutBrand = () => {
  return (
    <section className="py-24 bg-[#33070E] text-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Narrative Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] font-semibold text-[#D4AF37]">
              <Sparkles className="w-4 h-4" />
              <span>BESPOKE HANDCRAFTED ART &amp; JEWELRY</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-tight text-[#FAF8F5]">
              Handcrafted Memories. <br />
              <span className="italic gold-gradient-text">Preserved For A Lifetime.</span>
            </h2>

            <p className="text-base text-[#EFE6D8]/85 font-light leading-relaxed">
              At <strong className="text-[#F3E5AB] font-semibold">{STORE_CONFIG.brandName}</strong>, we turn special moments into everlasting art. From personalized initial charm bracelets and custom name letterings to real flower preserved resin keepsakes, wedding garland shadow frames, and handcrafted silk bangles.
            </p>

            <p className="text-sm text-[#EFE6D8]/75 font-light leading-relaxed">
              Every creation is individually designed and handcrafted with precision. We offer seamless direct WhatsApp ordering and custom previews so you can personalize colors, names, and photos with total peace of mind.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-xs font-medium text-[#F3E5AB]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>100% Handcrafted &amp; Customized</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Real Flower &amp; Photo Memory Preservation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Direct WhatsApp Proof Verification</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Safe Insured Pan-India Express Delivery</span>
              </div>
            </div>
          </div>

          {/* Right Image Feature (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-square rounded-xs overflow-hidden border-2 border-[#D4AF37]/40 shadow-2xl bg-[#4A0E17]">
              <img
                src="/images/products/frame_1.jpg"
                alt="Customized Memory Frame Art"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 gold-border-glow pointer-events-none" />
            </div>

            {/* Floating Experience Badge */}
            <div className="absolute -bottom-6 -left-6 bg-[#4A0E17] text-[#FAF8F5] p-5 rounded-xs border border-[#D4AF37]/50 shadow-2xl hidden sm:block">
              <span className="font-serif text-3xl font-bold gold-gradient-text block">100%</span>
              <span className="text-[10px] uppercase tracking-widest text-[#EFE6D8]/80 font-semibold">
                Customized Handmade Creations
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutBrand;
