import React from 'react';
import { Award, ShieldCheck, MessageCircle, Truck } from 'lucide-react';

const TrustSection = () => {
  const trustItems = [
    {
      icon: Award,
      title: "HANDMADE WITH LOVE",
      subtitle: "100% Bespoke custom handcrafted items"
    },
    {
      icon: ShieldCheck,
      title: "CUSTOM PROOF PROOFED",
      subtitle: "Live photo verification on WhatsApp before dispatch"
    },
    {
      icon: MessageCircle,
      title: "DIRECT WHATSAPP ORDER",
      subtitle: "Quick order placement & live assistance"
    },
    {
      icon: Truck,
      title: "PAN-INDIA SAFE DELIVERY",
      subtitle: "Insured express shipping from Hosur, Tamil Nadu"
    }
  ];

  return (
    <section className="py-12 bg-[#F5EFE6] border-y border-[#E8DFD8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-4 p-4 bg-white/70 rounded-xs border border-[#D4AF37]/20 shadow-xs"
              >
                <div className="w-12 h-12 rounded-full bg-[#4A0E17] text-[#F3E5AB] flex items-center justify-center shrink-0 border border-[#D4AF37]">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <h4 className="font-serif text-sm font-bold text-[#4A0E17] tracking-wider uppercase">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-[#1C1917]/70 font-light mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
