import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { STORE_CONFIG } from '../../config/store';
import { ShoppingBag, X, Plus, Minus, Trash2, MessageCircle, ShieldCheck, ArrowRight, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CartDrawer = () => {
  const { cartItems, isCartOpen, closeCart, removeFromCart, updateQuantity, clearCart, totalPrice, totalItems } = useCart();

  // Generate customized WhatsApp Cart URL
  const generateCartWhatsAppUrl = () => {
    const waNumber = STORE_CONFIG.whatsappNumber || "919566356694";
    let message = `Hello *${STORE_CONFIG.brandName}*!\n\nI want to place an order for the following items in my bag:\n\n`;
    
    cartItems.forEach((item, idx) => {
      message += `*${idx + 1}. ${item.name}*\n`;
      message += `   • Price: ${STORE_CONFIG.currencySymbol}${item.price} x ${item.quantity}\n`;
      if (item.customName) message += `   • Custom Text: "${item.customName}"\n`;
      if (item.selectedColor) message += `   • Color Finish: ${item.selectedColor}\n`;
      if (item.photoNote) message += `   • Photo Note: ${item.photoNote}\n`;
      message += `\n`;
    });

    message += `💰 *Total Amount:* ${STORE_CONFIG.currencySymbol}${totalPrice}\n\n`;
    message += `Please confirm availability and dispatch timeline. Thank you!`;
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
  };

  const whatsappCheckoutUrl = generateCartWhatsAppUrl();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black z-50 backdrop-blur-xs"
          />

          {/* Cart Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[450px] bg-[#FAF8F5] z-50 shadow-2xl flex flex-col justify-between border-l border-[#D4AF37]/30"
          >
            {/* Drawer Header */}
            <div className="p-5 border-b border-[#E8DFD8] flex items-center justify-between bg-[#4A0E17] text-[#FAF8F5]">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
                <h2 className="font-serif text-xl font-bold tracking-wide">
                  Your Creation Bag ({totalItems})
                </h2>
              </div>
              <button
                onClick={closeCart}
                className="p-1.5 rounded-full hover:bg-white/10 text-[#FAF8F5] transition-colors cursor-pointer"
                aria-label="Close Bag"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                  <div className="w-20 h-20 rounded-full bg-[#F5EFE6] flex items-center justify-center border border-[#D4AF37]/30">
                    <ShoppingBag className="w-9 h-9 text-[#9A7B38]" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#4A0E17]">Your Bag is Empty</h3>
                  <p className="text-xs text-[#1C1917]/70 max-w-xs leading-relaxed">
                    Explore our handcrafted custom bracelets, resin art keychains, preserved frames, and bangles!
                  </p>
                  <button
                    onClick={closeCart}
                    className="mt-2 bg-[#4A0E17] text-[#FAF8F5] px-6 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-widest hover:bg-[#681A25] cursor-pointer"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between pb-2 border-b border-[#E8DFD8]">
                    <span className="text-xs uppercase tracking-wider font-semibold text-[#9A7B38]">
                      Selected Custom Items
                    </span>
                    <button
                      onClick={clearCart}
                      className="text-xs text-red-700 hover:underline cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>

                  {cartItems.map((item, idx) => (
                    <div
                      key={`${item.id}-${idx}`}
                      className="flex gap-4 bg-white p-3.5 rounded-sm border border-[#E8DFD8] shadow-xs group"
                    >
                      <img
                        src={item.image || item.images?.[0] || '/images/products/bracelet_1.jpg'}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-xs border border-[#E8DFD8] bg-[#F5EFE6]"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-serif font-semibold text-xs text-[#4A0E17] line-clamp-1">
                              {item.name}
                            </h4>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-[#1C1917]/40 hover:text-red-600 p-1 cursor-pointer"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {item.category && (
                            <p className="text-[10px] uppercase tracking-wider text-[#9A7B38] mt-0.5">
                              {item.category}
                            </p>
                          )}
                          {item.customName && (
                            <p className="text-[11px] text-amber-800 font-medium">✨ Text: "{item.customName}"</p>
                          )}
                          {item.selectedColor && (
                            <p className="text-[11px] text-stone-600">🎨 Color: {item.selectedColor}</p>
                          )}
                          {item.photoNote && (
                            <p className="text-[11px] text-blue-700">📸 Photo: {item.photoNote}</p>
                          )}
                        </div>

                        <div className="flex items-center justify-between mt-2 pt-1 border-t border-[#FAF8F5]">
                          <div className="flex items-center border border-[#E8DFD8] rounded-xs bg-[#FAF8F5]">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1 hover:bg-[#E8DFD8] text-[#1C1917] cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs font-semibold text-[#1C1917]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1 hover:bg-[#E8DFD8] text-[#1C1917] cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="text-right">
                            <span className="font-serif font-bold text-xs text-[#4A0E17]">
                              {STORE_CONFIG.currencySymbol}{(item.price * item.quantity).toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>

            {/* Drawer Footer & Actions */}
            {cartItems.length > 0 && (
              <div className="p-5 border-t border-[#E8DFD8] bg-[#F5EFE6]/60 space-y-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-[#1C1917]/70">
                    <span>Subtotal</span>
                    <span>{STORE_CONFIG.currencySymbol}{totalPrice.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-xs text-[#1C1917]/70">
                    <span>Handcrafted Dispatch</span>
                    <span className="text-[#0F4C3A] font-semibold">FREE</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-2 border-t border-[#E8DFD8]">
                    <span className="font-serif font-bold text-sm text-[#4A0E17]">Total Amount</span>
                    <span className="font-serif font-bold text-lg text-[#4A0E17]">
                      {STORE_CONFIG.currencySymbol}{totalPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <a
                  href={whatsappCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5B] text-white py-3.5 px-4 rounded-xs font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-[#25D366]/20 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>ORDER VIA WHATSAPP</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <Link
                  to="/cart"
                  onClick={closeCart}
                  className="w-full flex items-center justify-center gap-2 bg-[#4A0E17] hover:bg-[#681A25] text-[#FAF8F5] py-3.5 px-4 rounded-xs font-bold text-xs uppercase tracking-widest transition-all border border-[#D4AF37]"
                >
                  <CreditCard className="w-4 h-4 text-[#D4AF37]" />
                  <span>VIEW BAG & E-COMMERCE CHECKOUT</span>
                </Link>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#9A7B38] pt-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Direct WhatsApp Order • Live Customization Proof</span>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
