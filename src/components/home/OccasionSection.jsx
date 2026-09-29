import React from 'react';
import { Link } from 'react-router-dom';
import { OCCASIONS } from '../../data/categories';
import SectionHeading from '../common/SectionHeading';
import { ArrowUpRight } from 'lucide-react';

const OccasionSection = () => {
  return (
    <section className="py-14 bg-[#F5EFE6]/60 border-t border-[#E8DFD8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="GIFTS & KEEPSAKES"
          title="SHOP BY CATEGORY"
          description="Bespoke handcrafted resin art, custom garland memory frames, personalized initial bracelets, and bridal bangles."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {OCCASIONS.map((occ) => (
            <Link
              key={occ.id}
              to={`/category/${occ.categoryFilter.toLowerCase().replace(/['\s]/g, '-')}`}
              className="group relative h-[300px] sm:h-[340px] rounded-xs overflow-hidden border border-[#D4AF37]/30 shadow-md block bg-[#4A0E17]"
            >
              {/* Background Image */}
              <img
                src={occ.image}
                alt={occ.title}
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105 opacity-85"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#33070E] via-[#33070E]/40 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

              {/* Text Card Content */}
              <div className="absolute inset-0 p-5 flex flex-col justify-between z-10">
                <div className="flex justify-end">
                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-[#F3E5AB] group-hover:bg-[#D4AF37] group-hover:text-[#4A0E17] transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <div className="transform transition-transform duration-300 group-hover:-translate-y-1 space-y-1.5">
                  <span className="text-[9px] uppercase tracking-[0.2em] font-semibold text-[#D4AF37] block">
                    ✦ HANDMADE WITH LOVE ✦
                  </span>
                  <h3 className="font-serif text-xl font-normal text-[#FAF8F5]">
                    {occ.title}
                  </h3>
                  <p className="text-[11px] text-[#EFE6D8]/80 font-light leading-relaxed line-clamp-2">
                    {occ.subtitle}
                  </p>
                  <div className="pt-1 flex items-center gap-2">
                    <span className="text-[11px] uppercase tracking-wider text-[#F3E5AB] font-semibold">
                      Explore Collection
                    </span>
                    <div className="h-[1px] w-6 bg-[#D4AF37] group-hover:w-10 transition-all" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OccasionSection;
