import React from 'react';
import { TESTIMONIALS } from '../../data/testimonials';
import SectionHeading from '../common/SectionHeading';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

const Testimonials = () => {
  return (
    <section className="py-20 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="VOICES OF ELEGANCE"
          title="LOVED BY BRIDES & CUSTOMERS"
          description="Read genuine experiences from customers who chose VANYA SILKS for their weddings and special celebrations."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white p-6 rounded-xs border border-[#E8DFD8] shadow-xs flex flex-col justify-between relative hover:border-[#D4AF37] transition-all duration-300"
            >
              <div>
                <Quote className="w-8 h-8 text-[#D4AF37]/30 mb-3" />
                <div className="flex items-center gap-1 text-amber-500 mb-3">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-[#1C1917]/80 font-light leading-relaxed italic mb-4">
                  "{t.review}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#F5EFE6]">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif font-bold text-sm text-[#4A0E17]">
                    {t.name}
                  </h4>
                  {t.verified && (
                    <span className="flex items-center gap-1 text-[10px] text-green-700 font-semibold bg-green-50 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3 text-green-600" /> Verified
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#9A7B38] mt-0.5">{t.city}</p>
                <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider">
                  Purchased: {t.sareePurchased}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
