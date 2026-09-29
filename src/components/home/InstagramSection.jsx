import React from 'react';
import { STORE_CONFIG } from '../../config/store';
import SectionHeading from '../common/SectionHeading';
import { ExternalLink } from 'lucide-react';
import { InstagramIcon } from '../common/SocialIcons';

const INSTA_POSTS = [
  { id: 1, title: "Customized Gold Charm Bracelet with Initials", image: "/images/products/bracelet_1.jpg", likes: "1.4k" },
  { id: 2, title: "Real Preserved Floral Heart Resin Keychain", image: "/images/products/resin_1.jpg", likes: "980" },
  { id: 3, title: "Wedding Garland Preserved Memory Frame", image: "/images/products/frame_1.jpg", likes: "2.1k" },
  { id: 4, title: "Handcrafted Kundan Bridal Bangles Set", image: "/images/products/bangles_1.jpg", likes: "1.8k" },
  { id: 5, title: "Luxury Gilded Resin Alcohol Ink Coasters", image: "/images/products/resin_2.jpg", likes: "840" },
  { id: 6, title: "Monogram Letter Keychain & Phone Strap", image: "/images/products/acc_1.jpg", likes: "1.9k" }
];

const InstagramSection = () => {
  return (
    <section className="py-20 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="@GOWTRIMO_CLASSIC ON INSTAGRAM"
          title="FOLLOW OUR HANDMADE STORIES"
          description="Explore customer customization reels, new resin art debuts, and behind-the-scenes studio crafting."
        />

        {/* 6 Visual Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {INSTA_POSTS.map((post) => (
            <a
              key={post.id}
              href={STORE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-xs overflow-hidden border border-[#E8DFD8] shadow-xs bg-[#4A0E17]"
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
              />

              {/* Hover Dark Blur Overlay */}
              <div className="absolute inset-0 bg-[#4A0E17]/80 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-3 text-center text-[#FAF8F5]">
                <InstagramIcon className="w-6 h-6 text-[#D4AF37] mb-2 group-hover:rotate-12 transition-transform" />
                <span className="text-[11px] font-semibold text-[#F3E5AB] line-clamp-2">
                  {post.title}
                </span>
                <span className="text-[10px] text-white/70 mt-1 flex items-center gap-1">
                  ♥ {post.likes} Likes
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={STORE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#4A0E17] hover:bg-[#681A25] text-[#F3E5AB] font-bold text-xs uppercase tracking-[0.2em] px-8 py-3.5 rounded-xs shadow-md border border-[#D4AF37]/50 transition-all hover:scale-105 cursor-pointer"
          >
            <InstagramIcon className="w-4 h-4 text-[#D4AF37]" />
            <span>FOLLOW US ON INSTAGRAM</span>
            <ExternalLink className="w-3.5 h-3.5 ml-1 text-[#D4AF37]" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramSection;
