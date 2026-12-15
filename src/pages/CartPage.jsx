import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { STORE_CONFIG } from '../config/store';
import { dataService } from '../services/dataService';
import SectionHeading from '../components/common/SectionHeading';
import { ShoppingBag, MessageCircle, Trash2, Plus, Minus, ShieldCheck, ArrowRight, ArrowLeft, CheckCircle2, Sparkles, CreditCard, MapPin, User, Phone } from 'lucide-react';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, totalPrice, totalItems } = useCart();
  
  // Checkout Form State
  const [checkoutMode, setCheckoutMode] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash / UPI on Delivery');
  const [orderNotes, setOrderNotes] = useState('');

  // Placed Order Result State
  const [completedOrder, setCompletedOrder] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !shippingAddress) {
      alert('Please fill in your name, phone number, and shipping address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const orderPayload = {
        customerName,
        customerPhone,
        customerEmail,
        shippingAddress,
        city,
        pincode,
        paymentMethod,
        totalAmount: totalPrice,
        items: cartItems.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          customName: item.customName || '',
          selectedColor: item.selectedColor || '',
          photoNote: item.photoNote || ''
        })),
        notes: orderNotes
      };

      const createdOrder = await dataService.createOrder(orderPayload);
      setCompletedOrder(createdOrder);
      clearCart();
    } catch (err) {
      console.error('Order creation failed:', err);
      alert('Order placement failed. Please try again or place order directly on WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ORDER SUCCESS INVOICE VIEW
  if (completedOrder) {
    const receiptWaMessage = `Hello *${STORE_CONFIG.brandName}*! My Order ID is *${completedOrder.id}* placed for total ${STORE_CONFIG.currencySymbol}${completedOrder.totalAmount}. Please confirm dispatch details!`;
    const receiptWaUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(receiptWaMessage)}`;

    return (
      <div className="py-16 bg-[#FAF8F5] min-h-screen">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white border border-[#D4AF37]/50 rounded-lg p-8 shadow-2xl space-y-6">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-emerald-100 border border-emerald-300 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="font-serif text-3xl font-bold text-[#4A0E17]">Order Placed Successfully!</h2>
              <p className="text-xs text-stone-600">Thank you for your order with {STORE_CONFIG.brandName}.</p>
              <div className="inline-block px-4 py-1.5 bg-[#FAF8F5] border border-[#D4AF37]/40 rounded font-mono text-sm font-bold text-[#D4AF37]">
                Order ID: {completedOrder.id}
              </div>
            </div>

            {/* Receipt Summary */}
            <div className="border-t border-b border-[#E8DFD8] py-4 space-y-3 text-xs">
              <div className="flex justify-between text-stone-700">
                <span className="font-semibold">Customer:</span>
                <span>{completedOrder.customerName} ({completedOrder.customerPhone})</span>
              </div>
              <div className="flex justify-between text-stone-700">
                <span className="font-semibold">Shipping Address:</span>
                <span>{completedOrder.shippingAddress}, {completedOrder.city} - {completedOrder.pincode}</span>
              </div>
              <div className="flex justify-between text-stone-700">
                <span className="font-semibold">Payment Mode:</span>
                <span>{completedOrder.paymentMethod}</span>
              </div>
              <div className="flex justify-between font-bold text-sm text-[#4A0E17] pt-2 border-t border-stone-200">
                <span>Total Amount Paid / COD:</span>
                <span>{STORE_CONFIG.currencySymbol}{completedOrder.totalAmount}</span>
              </div>
            </div>

            {/* Items Ordered */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-[#4A0E17] uppercase tracking-wider">Ordered Custom Items:</h4>
              {completedOrder.items?.map((it, idx) => (
                <div key={idx} className="bg-[#FAF8F5] p-3 rounded text-xs border border-stone-200">
                  <div className="flex justify-between font-semibold text-[#4A0E17]">
                    <span>{it.name} x{it.quantity}</span>
                    <span>{STORE_CONFIG.currencySymbol}{it.price * it.quantity}</span>
                  </div>
                  {it.customName && <p className="text-[11px] text-amber-800 font-medium mt-1">✨ Custom Text: "{it.customName}"</p>}
                  {it.selectedColor && <p className="text-[11px] text-stone-600">🎨 Color: {it.selectedColor}</p>}
                </div>
              ))}
            </div>

            {/* WhatsApp Receipt Actions */}
            <div className="space-y-3 pt-2">
              <a
                href={receiptWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5B] text-white py-3.5 px-4 rounded font-bold text-xs uppercase tracking-widest transition shadow"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>Send Order Receipt to WhatsApp</span>
              </a>

              <Link
                to="/shop"
                className="block text-center text-xs text-[#9A7B38] font-semibold hover:underline"
              >
                Return to Shop
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // EMPTY BAG VIEW
  if (cartItems.length === 0) {
    return (
      <div className="py-20 bg-[#FAF8F5] min-h-screen text-center">
        <div className="max-w-md mx-auto px-4 space-y-4">
          <div className="w-20 h-20 rounded-full bg-[#F5EFE6] flex items-center justify-center border border-[#D4AF37]/30 mx-auto">
            <ShoppingBag className="w-9 h-9 text-[#9A7B38]" />
          </div>
          <h2 className="font-serif text-3xl text-[#4A0E17]">Your Bag is Empty</h2>
          <p className="text-xs text-[#1C1917]/70 leading-relaxed">
            Explore our handcrafted custom bracelets, resin art keychains, preserved frames, and bangles!
          </p>
          <Link
            to="/shop"
            className="inline-block bg-[#4A0E17] text-[#FAF8F5] px-8 py-3.5 rounded-xs text-xs font-semibold uppercase tracking-widest hover:bg-[#681A25]"
          >
            Explore Collections
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#9A7B38] font-semibold hover:text-[#4A0E17] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Continue Shopping</span>
        </Link>

        <SectionHeading
          subtitle="YOUR SHOPPING BAG"
          title={`YOUR CUSTOM CREATIONS (${totalItems})`}
          description="Review your customized items and order either via WhatsApp or Standard E-Commerce Checkout."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Items List OR Checkout Form (7-8 cols) */}
          <div className="lg:col-span-7 bg-white p-6 rounded-xs border border-[#E8DFD8] shadow-xs space-y-6">
            {!checkoutMode ? (
              <>
                <div className="flex items-center justify-between pb-3 border-b border-[#E8DFD8] text-xs font-semibold uppercase tracking-wider text-[#9A7B38]">
                  <span>Item Details</span>
                  <button onClick={clearCart} className="text-red-700 hover:underline cursor-pointer">Clear Bag</button>
                </div>

                <div className="space-y-4">
                  {cartItems.map((item, idx) => (
                    <div
                      key={`${item.id}-${idx}`}
                      className="flex flex-col sm:flex-row items-start justify-between gap-4 py-4 border-b border-[#F5EFE6]"
                    >
                      <div className="flex gap-4">
                        <img
                          src={item.image || item.images?.[0] || '/images/products/bracelet_1.jpg'}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-xs border border-[#E8DFD8] bg-[#F5EFE6]"
                        />
                        <div>
                          <h3 className="font-serif font-semibold text-sm text-[#4A0E17]">
                            {item.name}
                          </h3>
                          <p className="text-xs text-[#9A7B38] mt-0.5">Category: {item.category}</p>
                          
                          {item.customName && (
                            <p className="text-xs text-amber-800 font-medium mt-1">
                              ✨ Custom Text: "{item.customName}"
                            </p>
                          )}
                          {item.selectedColor && (
                            <p className="text-xs text-stone-600 mt-0.5">
                              🎨 Finish: {item.selectedColor}
                            </p>
                          )}
                          {item.photoNote && (
                            <p className="text-xs text-blue-700 mt-0.5">
                              📸 Photo Note: {item.photoNote}
                            </p>
                          )}

                          <p className="text-xs font-semibold text-[#4A0E17] mt-1">
                            {STORE_CONFIG.currencySymbol}{item.price.toLocaleString('en-IN')}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
                        <div className="flex items-center border border-[#E8DFD8] rounded-xs bg-[#FAF8F5]">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1.5 hover:bg-[#E8DFD8] text-[#1C1917] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1.5 hover:bg-[#E8DFD8] text-[#1C1917] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-xs text-red-600 hover:underline p-1 cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              /* CHECKOUT ADDRESS FORM */
              <form onSubmit={handlePlaceOrder} className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E8DFD8]">
                  <h3 className="font-serif font-bold text-lg text-[#4A0E17]">Shipping & Delivery Details</h3>
                  <button
                    type="button"
                    onClick={() => setCheckoutMode(false)}
                    className="text-xs text-[#9A7B38] underline cursor-pointer"
                  >
                    Back to Items
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-stone-300 rounded text-xs outline-none focus:border-[#4A0E17]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">WhatsApp / Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="9566356694"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-stone-300 rounded text-xs outline-none focus:border-[#4A0E17]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Email (Optional)</label>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-stone-300 rounded text-xs outline-none focus:border-[#4A0E17]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Shipping Address *</label>
                  <textarea
                    rows="3"
                    required
                    placeholder="Door No, Street Name, Landmark"
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-stone-300 rounded text-xs outline-none focus:border-[#4A0E17]"
                  ></textarea>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">City / Town *</label>
                    <input
                      type="text"
                      required
                      placeholder="Salem / Chennai"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-stone-300 rounded text-xs outline-none focus:border-[#4A0E17]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Pincode *</label>
                    <input
                      type="text"
                      required
                      placeholder="637502"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-stone-300 rounded text-xs outline-none focus:border-[#4A0E17]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Payment Method</label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-stone-300 rounded text-xs outline-none focus:border-[#4A0E17]"
                  >
                    <option value="Cash / UPI on Delivery">Cash / GooglePay / PhonePe on Delivery</option>
                    <option value="WhatsApp Direct Pay">Pay via WhatsApp Link</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#4A0E17] hover:bg-[#681A25] text-[#FAF8F5] font-bold text-xs uppercase tracking-widest rounded transition shadow-lg cursor-pointer"
                >
                  {isSubmitting ? 'Submitting Order...' : 'CONFIRM & PLACE ORDER NOW'}
                </button>
              </form>
            )}
          </div>

          {/* Order Summary Right Panel (5 cols) */}
          <div className="lg:col-span-5 bg-white p-6 rounded-xs border border-[#E8DFD8] shadow-md space-y-6">
            <h3 className="font-serif font-bold text-xl text-[#4A0E17] border-b border-[#E8DFD8] pb-3">
              Order Summary
            </h3>

            <div className="space-y-2 text-xs text-[#1C1917]/80">
              <div className="flex justify-between">
                <span>Items Subtotal ({totalItems})</span>
                <span>{STORE_CONFIG.currencySymbol}{totalPrice.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Protective Handcrafted Packaging</span>
                <span className="text-[#0F4C3A] font-semibold">FREE</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#E8DFD8] font-bold text-sm text-[#4A0E17]">
                <span>Total Amount</span>
                <span>{STORE_CONFIG.currencySymbol}{totalPrice.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* DUAL CHECKOUT BUTTONS */}
            <div className="space-y-3 pt-2">
              <a
                href={generateCartWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5B] text-white py-4 px-6 rounded-xs font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-[#25D366]/20 cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>CHECKOUT VIA WHATSAPP</span>
              </a>

              {!checkoutMode ? (
                <button
                  onClick={() => setCheckoutMode(true)}
                  className="w-full flex items-center justify-center gap-2 bg-[#4A0E17] hover:bg-[#681A25] text-[#FAF8F5] py-4 px-6 rounded-xs font-bold text-xs uppercase tracking-widest transition-all border border-[#D4AF37] cursor-pointer"
                >
                  <CreditCard className="w-5 h-5 text-[#D4AF37]" />
                  <span>DIRECT E-COMMERCE CHECKOUT</span>
                </button>
              ) : null}
            </div>

            <div className="pt-2 text-[11px] text-[#9A7B38] space-y-2">
              <p className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>Live Customization Preview on WhatsApp</span>
              </p>
              <p className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>100% Quality Handcrafted Guaranteed</span>
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CartPage;
