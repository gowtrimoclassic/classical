import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { dataService } from '../services/dataService';
import { CATEGORIES } from '../data/categories';
import ProductGrid from '../components/product/ProductGrid';
import SectionHeading from '../components/common/SectionHeading';
import { ArrowLeft } from 'lucide-react';

const CategoryPage = () => {
  const { category: categorySlug } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProds = async () => {
      const data = await dataService.getProducts();
      setProducts(data || []);
    };
    fetchProds();
  }, [categorySlug]);

  const currentCategory = CATEGORIES.find(
    c => c.slug === categorySlug || c.id.toLowerCase().replace(/['\s]/g, '-') === categorySlug
  ) || { name: categorySlug ? categorySlug.replace(/-/g, ' ').toUpperCase() : 'ALL', id: 'ALL' };

  const categoryProducts = products.filter(product => {
    if (!categorySlug || categorySlug === 'all') return true;
    const catUpper = currentCategory.id.toUpperCase();
    return product.category === catUpper || 
           product.category?.toLowerCase() === categorySlug.toLowerCase() ||
           (product.categories && product.categories.includes(catUpper));
  });

  return (
    <div className="py-12 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#9A7B38] font-semibold hover:text-[#4A0E17] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Collections</span>
        </Link>

        <SectionHeading
          subtitle="EXPLORE CATEGORY"
          title={currentCategory.name}
          description={`Bespoke handcrafted ${currentCategory.name} creations from Gowtrimo Classic. Made with love.`}
        />

        <div className="mb-6 text-xs uppercase tracking-widest text-[#9A7B38]">
          Showing {categoryProducts.length} Custom Creations
        </div>

        <ProductGrid products={categoryProducts} />
      </div>
    </div>
  );
};

export default CategoryPage;
