import React from 'react';
import { Link } from 'react-router-dom';
import { generateGeneralInquiryWhatsAppUrl } from '../../utils/whatsapp';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';

const SilkEdit = () => {
  return (
    <section className="py-12 sm:py-16 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Split Container */}
        <div className="bg-[#4A0E17] text-[#FAF8F5] rounded-xs border border-[#D4AF37]/40 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          
          {/* Visual Side (7 cols) */}
          <div className="lg:col-span-7 relative min-h-[280px] lg:min-h-[400px] max-h-[420px] bg-[#33070E] overflow-hidden group">
            <img
              src="/images/products/resin_1.jpg"
              alt="Gowtrimo Classic Signature Collection"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-[#4A0E17] lg:to-transparent" />
            
            {/* Editorial Badge */}
            <div className="absolute top-4 left-4 bg-[#4A0E17]/90 backdrop-blur-md px-3 py-1.5 rounded-xs border border-[#D4AF37]/50 text-[11px] uppercase tracking-widest text-[#F3E5AB] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>GOWTRIMO EDIT 2026</span>
            </div>
          </div>

          {/* Copy Side (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 space-y-4 text-left">
            <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#D4AF37] block">
              ✦ HANDMADE WITH LOVE ✦
            </span>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal leading-tight text-[#FAF8F5]">
              Personalized Gifts &amp; Resin Art.
            </h2>

            <p className="text-xs sm:text-sm font-light text-[#EFE6D8]/85 leading-relaxed">
              Bespoke crystal clear resin keychains, 18K gold initial charm bracelets, preserved floral shadow frames, and bridal bangle stacks. Customized to express your unique love story.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#E6C875] text-[#4A0E17] font-bold text-xs uppercase tracking-[0.18em] px-5 py-3 rounded-xs transition-all shadow-md group"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href={generateGeneralInquiryWhatsAppUrl("Hi GOWTRIMO CLASSIC, I would like to inquire about your custom gift creations.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5B] text-white font-bold text-xs uppercase tracking-[0.18em] px-5 py-3 rounded-xs transition-all shadow-md"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-current" />
                <span>WhatsApp Order</span>
              </a>
            </div>

            <div className="pt-3 border-t border-[#D4AF37]/30 text-[11px] text-[#F3E5AB]/80 uppercase tracking-widest flex items-center justify-between">
              <span>From ₹349</span>
              <span className="font-semibold text-[#D4AF37]">✦ Free Shipping over ₹999</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default SilkEdit;
