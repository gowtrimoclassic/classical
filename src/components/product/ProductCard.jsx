import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { STORE_CONFIG } from '../../config/store';
import { generateSingleProductWhatsAppUrl } from '../../utils/whatsapp';
import { ShoppingBag, Eye, MessageCircle, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart, openQuickView } = useCart();

  const whatsappUrl = generateSingleProductWhatsAppUrl(product);
  const mainImage = product.image || (product.images && product.images[0]) || '/images/products/bracelet_1.jpg';
  const hoverImage = (product.images && product.images[1]) || mainImage;

  const isBestseller = product.isBestseller || product.bestSeller;
  const isNewItem = product.isNew || product.newArrival;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.3 }}
      className="group relative flex flex-col bg-white rounded-xs border border-[#E8DFD8] hover:border-[#D4AF37]/60 transition-all duration-300 overflow-hidden shadow-xs hover:shadow-lg max-w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Container */}
      <div className="relative aspect-square max-h-[280px] sm:max-h-[320px] w-full bg-[#F5EFE6] overflow-hidden cursor-pointer">
        <Link to={`/product/${product.slug || product.id}`}>
          <img
            src={isHovered ? hoverImage : mainImage}
            alt={product.name}
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {/* Badges Overlay */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10 pointer-events-none">
          {isBestseller && (
            <span className="bg-[#4A0E17] text-[#F3E5AB] text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-xs border border-[#D4AF37] shadow-xs">
              BESTSELLER
            </span>
          )}
          {product.discount && (
            <span className="bg-[#D4AF37] text-[#4A0E17] text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-xs shadow-xs">
              {product.discount}
            </span>
          )}
          {isNewItem && !isBestseller && (
            <span className="bg-[#0F4C3A] text-white text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-xs shadow-xs">
              HANDMADE
            </span>
          )}
        </div>

        {/* Floating Quick Action Overlay */}
        <div className="absolute inset-x-2 bottom-2 flex items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-20">
          <button
            onClick={() => openQuickView(product)}
            className="flex-1 flex items-center justify-center gap-1 bg-white/95 text-[#4A0E17] hover:bg-[#4A0E17] hover:text-[#FAF8F5] py-1.5 px-2 rounded-xs text-[10px] font-semibold uppercase tracking-wider shadow-md transition-colors cursor-pointer"
          >
            <Eye className="w-3 h-3" />
            <span>Quick View</span>
          </button>
          
          <button
            onClick={() => addToCart(product)}
            className="p-1.5 bg-[#4A0E17] text-[#F3E5AB] hover:bg-[#681A25] rounded-xs shadow-md border border-[#D4AF37]/50 cursor-pointer"
            aria-label="Add to cart"
            title="Add to bag"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-3 sm:p-3.5 flex flex-col flex-1 justify-between bg-white relative">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#D4AF37] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

        <div>
          <div className="flex items-center justify-between text-[10px] text-[#9A7B38] font-medium mb-0.5">
            <span className="uppercase tracking-widest truncate">{product.category}</span>
            {product.rating && (
              <span className="flex items-center gap-0.5 text-amber-700 shrink-0 font-bold">
                <Star className="w-3 h-3 fill-current text-amber-500" />
                {product.rating}
              </span>
            )}
          </div>

          <Link to={`/product/${product.slug || product.id}`} className="group-hover:text-[#4A0E17]">
            <h3 className="font-serif text-sm sm:text-base font-semibold text-[#1C1917] group-hover:text-[#4A0E17] transition-colors leading-snug line-clamp-1">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-2.5 pt-2 border-t border-[#F5EFE6] flex items-center justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="font-serif font-bold text-sm sm:text-base text-[#4A0E17]">
              {STORE_CONFIG.currencySymbol}{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && (
              <span className="text-[11px] text-gray-400 line-through">
                {STORE_CONFIG.currencySymbol}{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {/* Quick WhatsApp Order Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 bg-[#25D366]/10 text-[#0F4C3A] hover:bg-[#25D366] hover:text-white px-2 py-0.5 rounded-xs text-[10px] font-bold uppercase tracking-wider transition-colors border border-[#25D366]/30 shrink-0 cursor-pointer"
            title="Order directly on WhatsApp"
          >
            <MessageCircle className="w-3 h-3" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
