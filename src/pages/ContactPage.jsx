import React, { useState } from 'react';
import SectionHeading from '../components/common/SectionHeading';
import { STORE_CONFIG } from '../config/store';
import { generateGeneralInquiryWhatsAppUrl } from '../utils/whatsapp';
import { MapPin, Phone, Mail, MessageCircle, Clock, Sparkles } from 'lucide-react';

const ContactPage = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [categoryChoice, setCategoryChoice] = useState('Custom Bracelets');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const formattedMsg = `Hello ${STORE_CONFIG.brandName},

I would like to request a custom creation order inquiry:

• *Name*: ${name}
• *Phone*: ${phone}
• *Category*: ${categoryChoice}
• *Customization Details*: ${message}

Please confirm availability and custom proof timeline. Thank you!`;

    window.open(`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(formattedMsg)}`, '_blank');
  };

  return (
    <div className="py-12 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          subtitle="CONNECT WITH GOWTRIMO CLASSIC"
          title="CUSTOM CREATION INQUIRY"
          description="Send your custom gift requirements or connect directly on WhatsApp with our Hosur studio team."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-xs border border-[#E8DFD8] shadow-md space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-1">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span>Handmade With Love</span>
              </div>
              <h3 className="font-serif text-2xl text-[#4A0E17] font-semibold">
                Submit Customization Requirements
              </h3>
              <p className="text-xs text-[#1C1917]/70 font-light mt-1">
                Fill out the form below to connect directly with Gowtrimo Classic via WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-1">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Priya Sundaram"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#FAF8F5] border border-[#E8DFD8] rounded-xs px-4 py-2.5 text-xs text-[#1C1917] focus:outline-none focus:border-[#4A0E17]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-1">
                    WhatsApp Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="7639293554"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#FAF8F5] border border-[#E8DFD8] rounded-xs px-4 py-2.5 text-xs text-[#1C1917] focus:outline-none focus:border-[#4A0E17]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-1">
                    Creation Category
                  </label>
                  <select
                    value={categoryChoice}
                    onChange={(e) => setCategoryChoice(e.target.value)}
                    className="w-full bg-[#FAF8F5] border border-[#E8DFD8] rounded-xs px-4 py-2.5 text-xs text-[#1C1917] focus:outline-none focus:border-[#4A0E17]"
                  >
                    <option value="Custom Bracelets">Custom Gold Charm Bracelets</option>
                    <option value="Resin Art">Resin Art &amp; Keychains</option>
                    <option value="Custom Frames">Preserved Floral Memory Frames</option>
                    <option value="Handmade Bangles">Handcrafted Kundan/Silk Bangles</option>
                    <option value="General Inquiry">General Gift Inquiry</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-1">
                  Customization Details / Text &amp; Color
                </label>
                <textarea
                  rows="4"
                  placeholder="Mention names to engrave, preferred resin colors, or wedding date..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#FAF8F5] border border-[#E8DFD8] rounded-xs px-4 py-2.5 text-xs text-[#1C1917] focus:outline-none focus:border-[#4A0E17]"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5B] text-white py-4 px-6 rounded-xs font-bold text-xs uppercase tracking-widest transition-all shadow-md cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>SEND INQUIRY TO WHATSAPP</span>
              </button>
            </form>
          </div>

          {/* Contact Details & Studio (5 cols) */}
          <div className="lg:col-span-5 bg-[#1C1917] text-[#FAF8F5] p-6 sm:p-8 rounded-xs border border-[#D4AF37]/40 shadow-xl space-y-6">
            <div className="flex items-center gap-3 border-b border-[#D4AF37]/30 pb-3">
              <img src="/images/logo.png" alt="Gowtrimo Classic Logo" className="w-10 h-10 object-contain" />
              <h3 className="font-serif text-2xl font-normal text-[#FAF8F5]">
                Studio Details
              </h3>
            </div>

            <div className="space-y-4 text-xs text-[#EFE6D8]/85">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#F3E5AB] font-semibold block mb-0.5">Studio Location:</strong>
                  <p>{STORE_CONFIG.address}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <div>
                  <strong className="text-[#F3E5AB] font-semibold block mb-0.5">Phone / WhatsApp:</strong>
                  <p>{STORE_CONFIG.phone}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <div>
                  <strong className="text-[#F3E5AB] font-semibold block mb-0.5">Email Support:</strong>
                  <p>{STORE_CONFIG.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#F3E5AB] font-semibold block mb-0.5">Studio Hours:</strong>
                  <p>Monday – Sunday: 9:00 AM – 9:00 PM IST</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#D4AF37]/30">
              <a
                href={generateGeneralInquiryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#E6C875] text-[#4A0E17] py-3.5 px-6 rounded-xs font-bold text-xs uppercase tracking-widest transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>INSTANT WHATSAPP CHAT</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;
