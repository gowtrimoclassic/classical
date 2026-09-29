import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { dataService } from '../services/dataService';
import { CATEGORIES } from '../data/categories';
import ProductGrid from '../components/product/ProductGrid';
import SectionHeading from '../components/common/SectionHeading';
import { SlidersHorizontal, ArrowUpDown, X, Search } from 'lucide-react';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'ALL';
  const initialSearch = searchParams.get('search') || '';

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(CATEGORIES);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedPriceRange, setSelectedPriceRange] = useState('ALL');
  const [sortBy, setSortBy] = useState('featured');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const prodList = await dataService.getProducts();
      const catList = await dataService.getCategories();
      setProducts(prodList || []);
      setCategories(catList || CATEGORIES);
    };
    fetchData();
  }, []);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category Match
      if (selectedCategory !== 'ALL') {
        const catMatch = product.category === selectedCategory || 
                         product.category?.toLowerCase() === selectedCategory.toLowerCase() ||
                         (product.categories && product.categories.includes(selectedCategory));
        if (!catMatch) return false;
      }

      // Search Query
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const searchMatch = product.name.toLowerCase().includes(query) ||
          (product.category && product.category.toLowerCase().includes(query)) ||
          (product.description && product.description.toLowerCase().includes(query));
        if (!searchMatch) return false;
      }

      // Price Range Filter
      if (selectedPriceRange === 'UNDER_500' && product.price >= 500) return false;
      if (selectedPriceRange === '500_1000' && (product.price < 500 || product.price > 1000)) return false;
      if (selectedPriceRange === 'ABOVE_1000' && product.price <= 1000) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      return 0;
    });
  }, [products, selectedCategory, searchQuery, selectedPriceRange, sortBy]);

  const clearFilters = () => {
    setSelectedCategory('ALL');
    setSearchQuery('');
    setSelectedPriceRange('ALL');
    setSortBy('featured');
    setSearchParams({});
  };

  return (
    <div className="py-12 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="COMPLETE CATALOGUE"
          title="CUSTOM CREATIONS CATALOGUE"
          description="Browse our bespoke collection of customized gold bracelets, crystal resin art, preserved memory frames, and bridal bangles."
        />

        {/* Filter Controls Bar */}
        <div className="bg-white p-4 rounded-xs border border-[#E8DFD8] shadow-xs mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#9A7B38] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search bracelets, resin art, frames, bangles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-[#E8DFD8] rounded-xs pl-9 pr-8 py-2 text-xs text-[#1C1917] focus:outline-none focus:border-[#4A0E17]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Desktop Filters */}
          <div className="hidden lg:flex items-center gap-4 text-xs">
            {/* Category Select */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-[#FAF8F5] border border-[#E8DFD8] rounded-xs px-3 py-2 text-[#1C1917] focus:outline-none focus:border-[#4A0E17]"
            >
              <option value="ALL">All Categories</option>
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>

            {/* Price Select */}
            <select
              value={selectedPriceRange}
              onChange={(e) => setSelectedPriceRange(e.target.value)}
              className="bg-[#FAF8F5] border border-[#E8DFD8] rounded-xs px-3 py-2 text-[#1C1917] focus:outline-none focus:border-[#4A0E17]"
            >
              <option value="ALL">All Prices</option>
              <option value="UNDER_500">Under ₹500</option>
              <option value="500_1000">₹500 – ₹1,000</option>
              <option value="ABOVE_1000">Above ₹1,000</option>
            </select>
          </div>

          {/* Sorting & Mobile Filter Trigger */}
          <div className="w-full md:w-auto flex items-center justify-between md:justify-end gap-3">
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 bg-[#4A0E17] text-[#FAF8F5] px-4 py-2 rounded-xs text-xs font-semibold uppercase tracking-wider cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#D4AF37]" />
              <span>Filters</span>
            </button>

            <div className="flex items-center gap-2 text-xs">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#9A7B38]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#FAF8F5] border border-[#E8DFD8] rounded-xs px-3 py-2 text-[#1C1917] focus:outline-none focus:border-[#4A0E17] font-medium"
              >
                <option value="featured">Featured Items</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Filter Tags */}
        {(selectedCategory !== 'ALL' || selectedPriceRange !== 'ALL' || searchQuery !== '') && (
          <div className="flex items-center flex-wrap gap-2 mb-6 text-xs">
            <span className="text-[#9A7B38] font-semibold uppercase tracking-wider">Active Filters:</span>
            {selectedCategory !== 'ALL' && (
              <span className="bg-[#4A0E17] text-[#F3E5AB] px-3 py-1 rounded-full flex items-center gap-1">
                Category: {selectedCategory}
                <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedCategory('ALL')} />
              </span>
            )}
            {selectedPriceRange !== 'ALL' && (
              <span className="bg-[#4A0E17] text-[#F3E5AB] px-3 py-1 rounded-full flex items-center gap-1">
                Price: {selectedPriceRange}
                <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedPriceRange('ALL')} />
              </span>
            )}
            <button onClick={clearFilters} className="text-[#4A0E17] underline ml-2 cursor-pointer font-medium">Clear All</button>
          </div>
        )}

        {/* Results Counter */}
        <div className="mb-6 text-xs uppercase tracking-widest text-[#9A7B38] font-medium">
          Showing {filteredProducts.length} Custom Creations
        </div>

        {/* Main Product Grid */}
        <ProductGrid products={filteredProducts} />
      </div>

      {/* Mobile Filter Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-white p-6 overflow-y-auto">
          <div className="flex items-center justify-between border-b pb-4 mb-6">
            <h3 className="font-serif text-xl font-bold text-[#4A0E17]">Filter Creations</h3>
            <button onClick={() => setIsMobileFilterOpen(false)}>
              <X className="w-6 h-6 text-[#1C1917]" />
            </button>
          </div>

          <div className="space-y-6 text-sm">
            <div>
              <label className="font-bold text-[#4A0E17] block mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full border p-2.5 rounded-xs"
              >
                <option value="ALL">All Categories</option>
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-bold text-[#4A0E17] block mb-2">Price Range</label>
              <select
                value={selectedPriceRange}
                onChange={(e) => setSelectedPriceRange(e.target.value)}
                className="w-full border p-2.5 rounded-xs"
              >
                <option value="ALL">All Prices</option>
                <option value="UNDER_500">Under ₹500</option>
                <option value="500_1000">₹500 – ₹1,000</option>
                <option value="ABOVE_1000">Above ₹1,000</option>
              </select>
            </div>
          </div>

          <div className="mt-auto pt-6 border-t flex gap-4">
            <button
              onClick={clearFilters}
              className="w-1/2 py-3 border border-[#4A0E17] text-[#4A0E17] font-bold text-xs uppercase"
            >
              Reset
            </button>
            <button
              onClick={() => setIsMobileFilterOpen(false)}
              className="w-1/2 py-3 bg-[#4A0E17] text-[#FAF8F5] font-bold text-xs uppercase"
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Shop;
