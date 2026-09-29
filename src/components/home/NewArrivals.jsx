import React, { useRef } from 'react';
import ProductCard from '../product/ProductCard';
import SectionHeading from '../common/SectionHeading';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const NewArrivals = ({ products }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const newArrivalsList = products.filter(p => p.isNew || p.newArrival || p.isFeatured).slice(0, 8);

  return (
    <section className="py-12 bg-[#F5EFE6]/50 relative border-t border-[#E8DFD8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6">
          <div>
            <SectionHeading
              subtitle="FRESH FROM OUR STUDIO"
              title="NEW HANDMADE ARRIVALS"
              description="Fresh resin color palettes, new charm designs, and bespoke gift collections."
              align="left"
            />
          </div>

          {/* Navigation Arrows */}
          <div className="hidden md:flex items-center gap-2 mb-8">
            <button
              onClick={() => scroll('left')}
              className="w-9 h-9 rounded-full border border-[#D4AF37]/50 bg-white text-[#4A0E17] flex items-center justify-center hover:bg-[#4A0E17] hover:text-[#FAF8F5] transition-all shadow-xs cursor-pointer"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-9 h-9 rounded-full border border-[#D4AF37]/50 bg-white text-[#4A0E17] flex items-center justify-center hover:bg-[#4A0E17] hover:text-[#FAF8F5] transition-all shadow-xs cursor-pointer"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Compact Horizontal Slider */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 no-scrollbar scroll-smooth snap-x snap-mandatory"
        >
          {(newArrivalsList.length > 0 ? newArrivalsList : products).map((product) => (
            <div
              key={product.id}
              className="w-56 sm:w-64 md:w-72 snap-start shrink-0"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
