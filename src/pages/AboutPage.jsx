import React from 'react';
import SectionHeading from '../components/common/SectionHeading';
import TrustSection from '../components/home/TrustSection';
import { STORE_CONFIG } from '../config/store';
import { generateGeneralInquiryWhatsAppUrl } from '../utils/whatsapp';
import { Sparkles, Heart, MessageCircle } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="py-12 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          subtitle="OUR STORY & CRAFT"
          title="HANDMADE WITH LOVE"
          description="Crafting bespoke customized gifts, crystal resin art, preserved memory frames, and personalized jewelry in Hosur, Tamil Nadu."
        />

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-12">
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="flex items-center gap-3 mb-2">
              <img src="/images/logo.png" alt="Gowtrimo Classic Logo" className="w-12 h-12 object-contain" />
              <h3 className="font-serif text-3xl font-normal text-[#4A0E17]">
                Gowtrimo Classic Story
              </h3>
            </div>
            <p className="text-sm font-light leading-relaxed text-[#1C1917]/80">
              At <strong className="font-semibold text-[#4A0E17]">{STORE_CONFIG.fullBrandName}</strong>, located in Hosur, Tamil Nadu, we believe every memory deserves to be preserved in timeless art.
            </p>
            <p className="text-sm font-light leading-relaxed text-[#1C1917]/80">
              We specialize in 18K gold charm bracelets stamped with custom initial letters, crystal clear resin art keychains containing real dried floral petals, preserved marriage garland shadow frames, and handcrafted bridal bangles. Every single piece is handmade with love and tailored to your preferences.
            </p>
            <div className="pt-4">
              <a
                href={generateGeneralInquiryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3.5 rounded-xs font-bold text-xs uppercase tracking-widest hover:bg-[#1EBE5B] transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Chat with Us on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/3] rounded-xs overflow-hidden border-2 border-[#D4AF37]/40 shadow-xl bg-[#4A0E17]">
              <img
                src="/images/products/frame_1.jpg"
                alt="Gowtrimo Classic Handmade Memory Frame"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4 Craft Process Steps */}
        <div className="my-20">
          <h3 className="font-serif text-3xl text-center text-[#4A0E17] font-semibold mb-10 uppercase tracking-wider">
            THE 4 STAGES OF OUR HANDMADE CRAFT
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xs border border-[#E8DFD8] text-center space-y-3">
              <span className="text-2xl font-serif font-bold text-[#D4AF37]">01</span>
              <h4 className="font-serif text-lg font-bold text-[#4A0E17]">Personalized Consultation</h4>
              <p className="text-xs text-[#1C1917]/70 font-light">Discussing custom names, color choices, and photo references directly on WhatsApp.</p>
            </div>
            <div className="bg-white p-6 rounded-xs border border-[#E8DFD8] text-center space-y-3">
              <span className="text-2xl font-serif font-bold text-[#D4AF37]">02</span>
              <h4 className="font-serif text-lg font-bold text-[#4A0E17]">Bespoke Handcrafting</h4>
              <p className="text-xs text-[#1C1917]/70 font-light">Hand-pouring high transparency resin, drying real floral botanicals, and hand-wrapping silk bangles.</p>
            </div>
            <div className="bg-white p-6 rounded-xs border border-[#E8DFD8] text-center space-y-3">
              <span className="text-2xl font-serif font-bold text-[#D4AF37]">03</span>
              <h4 className="font-serif text-lg font-bold text-[#4A0E17]">WhatsApp Proof Approval</h4>
              <p className="text-xs text-[#1C1917]/70 font-light">Sharing live photos of the customized creation before final dispatch for 100% satisfaction.</p>
            </div>
            <div className="bg-white p-6 rounded-xs border border-[#E8DFD8] text-center space-y-3">
              <span className="text-2xl font-serif font-bold text-[#D4AF37]">04</span>
              <h4 className="font-serif text-lg font-bold text-[#4A0E17]">Safe Express Dispatch</h4>
              <p className="text-xs text-[#1C1917]/70 font-light">Carefully packed in protective gift boxes and dispatched pan-India from Hosur.</p>
            </div>
          </div>
        </div>

        <TrustSection />
      </div>
    </div>
  );
};

export default AboutPage;
