import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { STORE_CONFIG } from '../../config/store';
import { generateSingleProductWhatsAppUrl } from '../../utils/whatsapp';
import { X, ShoppingBag, MessageCircle, Star, ShieldCheck, Share2, Check, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const QuickViewModal = () => {
  const { quickViewProduct, closeQuickView, addToCart } = useCart();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const whatsappUrl = generateSingleProductWhatsAppUrl(product);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}/product/${product.slug || product.id}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          onClick={closeQuickView}
          className="fixed inset-0 bg-black backdrop-blur-xs"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-[#FAF8F5] rounded-sm shadow-2xl border border-[#D4AF37]/40 z-10 overflow-hidden my-auto"
        >
          {/* Close button */}
          <button
            onClick={closeQuickView}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 text-[#4A0E17] hover:bg-[#4A0E17] hover:text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Gallery Column */}
            <div className="p-6 bg-[#F5EFE6] flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#E8DFD8]">
              <div className="relative aspect-square bg-white rounded-xs overflow-hidden border border-[#D4AF37]/30 shadow-md">
                <img
                  src={(product.images && product.images.length > 0 ? (product.images[selectedImageIndex] || product.images[0]) : null) || product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-all duration-500"
                />
                {product.discount && (
                  <span className="absolute top-3 left-3 bg-[#4A0E17] text-[#F3E5AB] text-xs font-bold px-2.5 py-1 uppercase tracking-wider rounded-xs border border-[#D4AF37]">
                    {product.discount}
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              {product.images && product.images.length > 1 && (
                <div className="flex gap-3 mt-4">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`w-16 h-16 rounded-xs overflow-hidden border-2 transition-all cursor-pointer ${
                        selectedImageIndex === idx ? 'border-[#4A0E17] scale-105 shadow-sm' : 'border-transparent opacity-70'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details Column */}
            <div className="p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#9A7B38]">
                    {product.category} • ID: {product.id}
                  </span>
                  <div className="flex items-center gap-1 text-amber-600 text-xs font-medium ml-auto">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{product.rating || 4.9}</span>
                    <span className="text-gray-400">({product.reviews || 45})</span>
                  </div>
                </div>

                <h2 className="font-serif text-2xl md:text-3xl font-normal text-[#4A0E17] leading-tight mb-3">
                  {product.name}
                </h2>

                <div className="flex items-baseline gap-3 mb-4">
                  <span className="font-serif font-bold text-2xl text-[#4A0E17]">
                    {STORE_CONFIG.currencySymbol}{product.price.toLocaleString('en-IN')}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through">
                      {STORE_CONFIG.currencySymbol}{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                  <span className="text-xs text-[#0F4C3A] font-semibold bg-green-50 px-2 py-0.5 rounded border border-green-200">
                    Customized Creation
                  </span>
                </div>

                <p className="text-xs text-[#1C1917]/80 leading-relaxed mb-6 font-light">
                  {product.description}
                </p>

                {/* Quick specs */}
                {product.details && product.details.length > 0 && (
                  <div className="bg-[#F5EFE6]/70 p-3.5 rounded-xs border border-[#E8DFD8] mb-6 space-y-1 text-xs">
                    <span className="font-bold text-[#4A0E17] block mb-1">Specifications:</span>
                    {product.details.map((dt, i) => (
                      <p key={i} className="text-[#1C1917]/70">• {dt}</p>
                    ))}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5B] text-white py-3.5 px-6 rounded-xs font-bold text-xs uppercase tracking-widest transition-all shadow-md cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>ORDER ON WHATSAPP</span>
                </a>

                <button
                  onClick={() => {
                    addToCart(product);
                    closeQuickView();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-[#4A0E17] hover:bg-[#681A25] text-[#FAF8F5] py-3.5 px-6 rounded-xs font-semibold text-xs uppercase tracking-widest transition-all border border-[#D4AF37]/50 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
                  <span>ADD TO SHOPPING BAG</span>
                </button>

                <div className="flex items-center justify-between pt-3 text-[11px] text-[#1C1917]/60">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#9A7B38]" /> 100% Handmade with Love
                  </span>
                  <button
                    onClick={handleCopyLink}
                    className="flex items-center gap-1 text-[#4A0E17] hover:underline cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Share2 className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Link Copied!' : 'Share Creation'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default QuickViewModal;
