import React, { useState, useEffect } from 'react';
import { dataService } from '../services/dataService';
import Hero from '../components/home/Hero';
import ScrollVideoSection from '../components/home/ScrollVideoSection';
import SilkEdit from '../components/home/SilkEdit';
import CategoryNav from '../components/home/CategoryNav';
import ProductGrid from '../components/product/ProductGrid';
import NewArrivals from '../components/home/NewArrivals';
import BestSellers from '../components/home/BestSellers';
import OccasionSection from '../components/home/OccasionSection';
import AboutBrand from '../components/home/AboutBrand';
import InstagramSection from '../components/home/InstagramSection';
import Testimonials from '../components/home/Testimonials';
import TrustSection from '../components/home/TrustSection';
import FinalCTA from '../components/home/FinalCTA';

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchHomeProducts = async () => {
      const data = await dataService.getProducts();
      setProducts(data || []);
    };
    fetchHomeProducts();
  }, []);

  const filteredProducts = selectedCategory === "ALL"
    ? products
    : products.filter(p => p.category === selectedCategory || 
                           p.category?.toLowerCase() === selectedCategory.toLowerCase() ||
                           (p.categories && p.categories.includes(selectedCategory)));

  return (
    <div className="space-y-0 overflow-x-hidden">
      {/* 1. Hero Showcase */}
      <Hero />

      {/* 2. Interactive Category Filter & Main Grid */}
      <CategoryNav
        activeCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <ProductGrid products={filteredProducts} />
      </div>

      {/* 3. Interactive Creation Process */}
      <ScrollVideoSection />

      {/* 4. Signature Edition Feature */}
      <SilkEdit />

      {/* 5. New Arrivals Horizontal Slider */}
      <NewArrivals products={products} />

      {/* 6. Best Sellers Grid */}
      <BestSellers products={products} />

      {/* 7. Shop By Category */}
      <OccasionSection />

      {/* 8. Gowtrimo Story */}
      <AboutBrand />

      {/* 9. Customer Testimonials */}
      <Testimonials />

      {/* 10. Trust Indicators */}
      <TrustSection />

      {/* 11. Instagram Showcase */}
      <InstagramSection />

      {/* 12. Final Call to Action */}
      <FinalCTA />
    </div>
  );
};

export default Home;
