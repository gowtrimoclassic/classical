import React from 'react';
import { CATEGORIES } from '../../data/categories';
import SectionHeading from '../common/SectionHeading';
import { motion } from 'framer-motion';

const CategoryNav = ({ activeCategory, onSelectCategory }) => {
  return (
    <section className="py-12 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <SectionHeading
          subtitle="EXPLORE CREATIONS"
          title="HANDCRAFTED COLLECTIONS"
          description="Bespoke personalized bracelets, crystal resin art keychains, preserved floral photo frames, and handcrafted bridal bangles."
        />

        {/* Category Pill Buttons Horizontal Scroll */}
        <div className="flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto pb-4 no-scrollbar max-w-5xl mx-auto px-2">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`relative px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all whitespace-nowrap border shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#4A0E17] text-[#F3E5AB] border-[#D4AF37] shadow-md scale-105'
                    : 'bg-white text-[#1C1917]/80 border-[#E8DFD8] hover:border-[#D4AF37] hover:text-[#4A0E17]'
                }`}
              >
                {cat.name}
                {isActive && (
                  <motion.div
                    layoutId="activeCategoryDot"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#D4AF37]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoryNav;
