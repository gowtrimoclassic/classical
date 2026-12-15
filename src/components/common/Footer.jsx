import React from 'react';
import { Link } from 'react-router-dom';
import { STORE_CONFIG } from '../../config/store';
import { generateGeneralInquiryWhatsAppUrl } from '../../utils/whatsapp';
import { MessageCircle, Phone, Mail, MapPin, ArrowUpRight, Sparkles, Heart } from 'lucide-react';
import { InstagramIcon, FacebookIcon } from './SocialIcons';

const Footer = () => {
  return (
    <footer className="bg-[#1C1917] text-[#FAF8F5] pt-16 pb-12 border-t border-[#D4AF37]/30 relative overflow-hidden">
      {/* Background Subtle Shimmer */}
      <div className="absolute inset-0 silk-shimmer-pattern opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#D4AF37]/20">
          
          {/* Brand Info (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img src="/images/logo.png" alt="Gowtrimo Logo" className="w-10 h-10 object-contain" />
              <span className="font-serif text-3xl font-bold tracking-wider text-[#FAF8F5]">
                {STORE_CONFIG.brandName}
              </span>
            </div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">
              HANDMADE WITH LOVE • CUSTOMIZED • UNIQUE • TIMELESS
            </p>
            <p className="text-sm font-light leading-relaxed text-[#EFE6D8]/80 max-w-md pt-2">
              Dedicated to creating bespoke handcrafted gifts, crystal clear resin art keychains, preserved floral memory shadow frames, personalized initial bracelets, and artisanal bangles. Crafted with love in Hosur, Tamil Nadu.
            </p>

            <div className="pt-2 flex items-center gap-4">
              <a
                href={STORE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#D4AF37]/40 flex items-center justify-center text-[#F3E5AB] hover:bg-[#D4AF37] hover:text-[#4A0E17] transition-all"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href={generateGeneralInquiryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#D4AF37]/40 flex items-center justify-center text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href={STORE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#D4AF37]/40 flex items-center justify-center text-[#F3E5AB] hover:bg-[#D4AF37] hover:text-[#4A0E17] transition-all"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Shop Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold tracking-wider text-[#D4AF37] mb-4 uppercase">
              Custom Collections
            </h3>
            <ul className="space-y-2.5 text-xs tracking-wider uppercase">
              <li><Link to="/category/bracelets" className="hover:text-[#D4AF37] transition-colors">Custom Bracelets</Link></li>
              <li><Link to="/category/resin-art" className="hover:text-[#D4AF37] transition-colors">Resin Art &amp; Coasters</Link></li>
              <li><Link to="/category/frames" className="hover:text-[#D4AF37] transition-colors">Custom Photo Frames</Link></li>
              <li><Link to="/category/bangles" className="hover:text-[#D4AF37] transition-colors">Handcrafted Bangles</Link></li>
              <li><Link to="/category/accessories" className="hover:text-[#D4AF37] transition-colors">Keychains &amp; Accessories</Link></li>
              <li><Link to="/shop" className="hover:text-[#D4AF37] transition-colors">Shop All Creations</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-serif text-lg font-semibold tracking-wider text-[#D4AF37] mb-4 uppercase">
              Help &amp; Orders
            </h3>
            <ul className="space-y-2.5 text-xs tracking-wider uppercase">
              <li><a href={generateGeneralInquiryWhatsAppUrl()} target="_blank" rel="noreferrer" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1">WhatsApp Live Order <ArrowUpRight className="w-3 h-3 text-[#D4AF37]" /></a></li>
              <li><Link to="/about" className="hover:text-[#D4AF37] transition-colors">Our Crafting Story</Link></li>
              <li><Link to="/contact" className="hover:text-[#D4AF37] transition-colors">Customization Inquiry</Link></li>
              <li><Link to="/admin" className="hover:text-[#D4AF37] transition-colors text-amber-300">Admin Control Panel</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-serif text-lg font-semibold tracking-wider text-[#D4AF37] mb-4 uppercase">
              Studio Address
            </h3>
            <div className="space-y-3 text-xs text-[#EFE6D8]/80">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{STORE_CONFIG.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{STORE_CONFIG.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{STORE_CONFIG.email}</span>
              </p>
              <div className="pt-2">
                <a
                  href={generateGeneralInquiryWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider shadow-md hover:bg-[#1EBE5B]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EFE6D8]/60">
          <p>© 2026 {STORE_CONFIG.fullBrandName}. All Rights Reserved.</p>
          <div className="flex items-center gap-4 text-[#D4AF37]">
            <span>✦ Handmade with Love</span>
            <span>✦ 100% Customized &amp; Unique</span>
            <span>✦ Pan-India Delivery</span>
          </div>
        </div>

        <div className="pt-4 mt-4 border-t border-[#D4AF37]/10 text-center text-xs text-[#EFE6D8]/60">
          Developed and maintained by{' '}
          <a
            href="https://zeonytechnologies.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D4AF37] hover:text-[#F3E5AB] underline underline-offset-2 transition-colors font-medium"
          >
            Zeony Technologies
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
