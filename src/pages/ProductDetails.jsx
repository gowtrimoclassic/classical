import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { dataService } from '../services/dataService';
import { useCart } from '../context/CartContext';
import { STORE_CONFIG } from '../config/store';
import ProductGrid from '../components/product/ProductGrid';
import { Star, ShoppingBag, MessageCircle, Share2, Check, Sparkles, Award, Palette, Camera, Edit3 } from 'lucide-react';

const ProductDetails = () => {
  const { slug } = useParams();
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [copied, setCopied] = useState(false);

  // Customization Form state
  const [customName, setCustomName] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [photoNote, setPhotoNote] = useState('');

  useEffect(() => {
    let isMounted = true;
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await dataService.getProducts();
        if (isMounted) {
          setProducts(data || []);
        }
      } catch (err) {
        console.error('Failed to fetch product details:', err);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    fetchProducts();
    return () => {
      isMounted = false;
    };
  }, [slug]);

  const decodedSlug = decodeURIComponent(slug || '');
  const product = products.find(
    (p) =>
      p.slug === decodedSlug ||
      p.slug === slug ||
      String(p.id) === decodedSlug ||
      String(p.id) === slug
  );

  const opts = product?.customizationOptions || {};
  const hasNameOption = Boolean(opts.hasNameInput);
  const hasColorOptions = Boolean(opts.hasColorSelect && Array.isArray(opts.colors) && opts.colors.length > 0);
  const hasPhotoOption = Boolean(opts.hasPhotoUpload);
  const hasCustomization = hasNameOption || hasColorOptions || hasPhotoOption;

  useEffect(() => {
    if (product) {
      const primaryImage =
        (product.images && product.images.length > 0 ? product.images[0] : null) ||
        product.image ||
        '/images/products/bracelet_1.jpg';
      setSelectedImage(primaryImage);
      setQuantity(1);
      setCustomName('');
      setSelectedColor('');
      setPhotoNote('');
      window.scrollTo(0, 0);
    }
  }, [slug, product?.id]);

  if (loading && !product) {
    return (
      <div className="py-24 bg-[#FAF8F5] min-h-screen flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-2 border-[#D4AF37] border-t-[#4A0E17] rounded-full animate-spin mx-auto" />
          <p className="text-xs uppercase tracking-widest text-[#9A7B38]">Loading Creation...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="py-20 bg-[#FAF8F5] min-h-screen text-center">
        <h2 className="font-serif text-2xl text-[#4A0E17]">Product Not Found</h2>
        <Link to="/shop" className="mt-4 inline-block text-xs uppercase tracking-widest text-[#9A7B38] underline">
          Return to Shop
        </Link>
      </div>
    );
  }

  // Generate customized WhatsApp URL
  const generateCustomWhatsAppUrl = () => {
    const waNumber = STORE_CONFIG.whatsappNumber || "919566356694";
    let message = `Hello *${STORE_CONFIG.brandName}*!\n\nI would like to place an order for:\n`;
    message += `🛍️ *Product:* ${product.name}\n`;
    message += `💰 *Price:* ${STORE_CONFIG.currencySymbol}${product.price} (Qty: ${quantity})\n`;
    
    if (customName) {
      message += `✨ *Custom Name / Text:* "${customName}"\n`;
    }
    if (selectedColor) {
      message += `🎨 *Selected Finish / Color:* ${selectedColor}\n`;
    }
    if (photoNote) {
      message += `📸 *Photo Reference:* ${photoNote}\n`;
    }

    message += `\nPlease confirm availability and payment details. Thank you!`;
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
  };

  const handleAddToCart = () => {
    const customizedProductPayload = {
      ...product,
      customName,
      selectedColor,
      photoNote
    };
    addToCart(customizedProductPayload, quantity, selectedColor);
  };

  const relatedProducts = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="py-10 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-[#9A7B38] uppercase tracking-wider mb-8">
          <Link to="/" className="hover:text-[#4A0E17]">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#4A0E17]">Shop</Link>
          <span>/</span>
          <span className="text-[#4A0E17] font-semibold">{product.name}</span>
        </div>

        {/* Product Details Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Gallery Column (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-square w-full bg-[#F5EFE6] rounded-xs border border-[#D4AF37]/40 overflow-hidden shadow-lg group">
              <img
                src={selectedImage || product.image || '/images/products/bracelet_1.jpg'}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {product.discount && (
                <span className="absolute top-4 left-4 bg-[#4A0E17] text-[#F3E5AB] text-xs font-bold px-3 py-1 uppercase tracking-widest rounded-xs border border-[#D4AF37]">
                  {product.discount}
                </span>
              )}
            </div>

            {/* Thumbnails */}
            {product.images && product.images.length > 1 && (
              <div className="flex gap-4">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`w-20 h-20 rounded-xs overflow-hidden border-2 transition-all ${
                      selectedImage === img ? 'border-[#4A0E17] scale-105 shadow-md' : 'border-transparent opacity-70'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details & Ordering Column (5 cols) */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-xs border border-[#E8DFD8] shadow-md space-y-6">
            <div>
              <div className="flex items-center justify-between text-xs text-[#9A7B38] font-semibold uppercase tracking-widest mb-2">
                <span>{product.category} • ID: {product.id}</span>
                <div className="flex items-center gap-1 text-amber-600">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{product.rating || 4.9}</span>
                  <span className="text-gray-400">({product.reviews || 45} reviews)</span>
                </div>
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl font-normal text-[#4A0E17] leading-tight mb-3">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-3 mb-4">
                <span className="font-serif font-bold text-3xl text-[#4A0E17]">
                  {STORE_CONFIG.currencySymbol}{Number(product.price || 0).toLocaleString('en-IN')}
                </span>
                {product.originalPrice && (
                  <span className="text-base text-gray-400 line-through">
                    {STORE_CONFIG.currencySymbol}{Number(product.originalPrice).toLocaleString('en-IN')}
                  </span>
                )}
                <span className="text-xs text-[#0F4C3A] font-semibold bg-green-50 px-2.5 py-1 rounded-xs border border-green-200">
                  Handcrafted & Custom
                </span>
              </div>

              <p className="text-xs text-[#1C1917]/80 font-light leading-relaxed mb-4">
                {product.description}
              </p>
            </div>

            {/* CUSTOMIZATION INPUT FORM BOX */}
            {hasCustomization && (
              <div className="bg-[#FAF8F5] p-4 rounded-xs border border-[#D4AF37]/40 space-y-4">
                <div className="flex items-center gap-2 border-b border-[#E8DFD8] pb-2">
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                  <h4 className="font-serif font-bold text-sm text-[#4A0E17] uppercase tracking-wider">
                    Personalize Your Creation
                  </h4>
                </div>

                {/* Custom Name Input */}
                {hasNameOption && (
                  <div>
                    <label className="block text-xs font-semibold text-[#1C1917] mb-1.5 flex items-center gap-1">
                      <Edit3 className="w-3.5 h-3.5 text-[#D4AF37]" />
                      {opts.nameLabel || "Custom Name / Initials / Word"}
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Priya & Rahul / 'Love Forever'"
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-[#E8DFD8] rounded-xs text-xs text-[#1C1917] outline-none focus:border-[#4A0E17]"
                    />
                  </div>
                )}

                {/* Color Select */}
                {hasColorOptions && (
                  <div>
                    <label className="block text-xs font-semibold text-[#1C1917] mb-1.5 flex items-center gap-1">
                      <Palette className="w-3.5 h-3.5 text-[#D4AF37]" />
                      {opts.colorLabel || "Choose Finish / Color Theme"}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {opts.colors.map(col => (
                        <button
                          key={col}
                          type="button"
                          onClick={() => setSelectedColor(selectedColor === col ? '' : col)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-xs border transition ${
                            selectedColor === col
                              ? 'bg-[#4A0E17] text-white border-[#4A0E17] shadow-xs'
                              : 'bg-white text-stone-700 border-stone-300 hover:border-[#4A0E17]'
                          }`}
                        >
                          {col}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Photo Upload / Link Note */}
                {hasPhotoOption && (
                  <div>
                    <label className="block text-xs font-semibold text-[#1C1917] mb-1.5 flex items-center gap-1">
                      <Camera className="w-3.5 h-3.5 text-[#D4AF37]" />
                      Photo Reference / Google Drive Link Note
                    </label>
                    <input
                      type="text"
                      placeholder="Paste photo link or note 'Will send photo on WhatsApp'"
                      value={photoNote}
                      onChange={(e) => setPhotoNote(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-[#E8DFD8] rounded-xs text-xs text-[#1C1917] outline-none focus:border-[#4A0E17]"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Product Specifications List */}
            {product.details && product.details.length > 0 && (
              <div className="bg-[#FAF8F5] p-3.5 rounded-xs border border-[#E8DFD8] space-y-1.5 text-xs">
                <h4 className="font-serif font-bold text-xs text-[#4A0E17] uppercase tracking-wider mb-1">
                  Crafting Specifications
                </h4>
                {product.details.map((dt, i) => (
                  <div key={i} className="text-[#1C1917]/80 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
                    <span>{dt}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Quantity Selector & Action Buttons */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-4">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#1C1917]">Quantity:</span>
                <div className="flex items-center border border-[#E8DFD8] rounded-xs bg-[#FAF8F5]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1.5 hover:bg-[#E8DFD8] text-[#1C1917] font-bold cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-4 text-xs font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1.5 hover:bg-[#E8DFD8] text-[#1C1917] font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Primary WhatsApp Order Button */}
              <a
                href={generateCustomWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5B] text-white py-4 px-6 rounded-xs font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-[#25D366]/20 cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>ORDER ON WHATSAPP WITH CUSTOM DETAILS</span>
              </a>

              {/* Add to Bag Button */}
              <button
                onClick={handleAddToCart}
                className="w-full flex items-center justify-center gap-2 bg-[#4A0E17] hover:bg-[#681A25] text-[#FAF8F5] py-4 px-6 rounded-xs font-semibold text-xs uppercase tracking-widest transition-all border border-[#D4AF37] cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
                <span>ADD TO SHOPPING BAG</span>
              </button>

              {/* Social Share & Trust */}
              <div className="pt-4 border-t border-[#E8DFD8] flex items-center justify-between text-xs text-[#9A7B38]">
                <div className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#D4AF37]" />
                  <span>100% Quality Handcrafted Guaranteed</span>
                </div>
                <button
                  onClick={handleCopyLink}
                  className="flex items-center gap-1.5 text-[#4A0E17] hover:underline font-medium cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-green-600" /> : <Share2 className="w-4 h-4" />}
                  <span>{copied ? 'Link Copied!' : 'Share Creation'}</span>
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Related Recommendation */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-12 border-t border-[#E8DFD8]">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#4A0E17] font-semibold mb-8 text-center uppercase tracking-wider">
              YOU MAY ALSO ADORE
            </h3>
            <ProductGrid products={relatedProducts} />
          </div>
        )}

      </div>
    </div>
  );
};

export default ProductDetails;
