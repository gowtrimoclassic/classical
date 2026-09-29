import React from 'react';
import ProductCard from './ProductCard';
import { PackageSearch } from 'lucide-react';

const ProductGrid = ({ products, title, subtitle }) => {
  if (!products || products.length === 0) {
    return (
      <div className="py-16 text-center bg-white rounded-sm border border-[#E8DFD8] my-8 max-w-2xl mx-auto px-6">
        <PackageSearch className="w-12 h-12 text-[#9A7B38] mx-auto mb-3" />
        <h3 className="font-serif text-2xl text-[#4A0E17] mb-2">No Products Found</h3>
        <p className="text-xs text-[#1C1917]/70 max-w-md mx-auto">
          We couldn't find any items matching your selected filters or search terms. Try clearing your filters or search for another category.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {title && (
        <div className="mb-8">
          <h2 className="font-serif text-2xl md:text-3xl text-[#4A0E17] font-semibold">{title}</h2>
          {subtitle && <p className="text-xs text-[#9A7B38] uppercase tracking-widest mt-1">{subtitle}</p>}
        </div>
      )}

      {/* Grid: Desktop 4, Tablet 3, Mobile 2 */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 md:gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
