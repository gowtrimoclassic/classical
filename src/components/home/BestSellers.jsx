import React from 'react';
import ProductGrid from '../product/ProductGrid';
import SectionHeading from '../common/SectionHeading';

const BestSellers = ({ products }) => {
  const bestSellersList = products.filter(p => p.isBestseller || p.bestSeller || p.isFeatured).slice(0, 8);

  return (
    <section className="py-20 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="MOST CHERISHED CREATIONS"
          title="BESTSELLING CUSTOM GIFTS"
          description="Our most loved personalized initial charm bracelets, real floral resin keychains, and preserved memory frames."
        />

        <ProductGrid products={bestSellersList.length > 0 ? bestSellersList : products.slice(0, 8)} />
      </div>
    </section>
  );
};

export default BestSellers;
