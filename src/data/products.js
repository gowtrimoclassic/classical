export const INITIAL_PRODUCTS = [
  {
    id: "p1",
    name: "Customized Gold Charm Bracelet with Name Lettering",
    slug: "custom-gold-charm-bracelet",
    category: "BRACELETS",
    price: 699,
    originalPrice: 1299,
    discount: "46% OFF",
    rating: 4.9,
    reviews: 84,
    image: "/images/products/bracelet_1.jpg",
    images: ["/images/products/bracelet_1.jpg", "/images/products/acc_1.jpg"],
    description: "Bespoke handcrafted gold-plated chain bracelet featuring personalized initial letters, birthstone accents, and an adjustable lobster clasp. Perfect for anniversary, birthday, or bridesmaid gifts.",
    details: [
      "Material: Premium 18K Anti-Tarnish Gold Plated Alloy",
      "Customization: Up to 8 custom letters or initial charms",
      "Length: 6 inches + 2 inch adjustable extender chain",
      "Packaging: Premium velvet pouch & luxury gift box included"
    ],
    inStock: true,
    isNew: true,
    isBestseller: true,
    isFeatured: true,
    customizationOptions: {
      hasNameInput: true,
      nameLabel: "Name / Initials for Bracelet (Max 8 letters)",
      hasColorSelect: true,
      colorLabel: "Finish Color",
      colors: ["18K Gold Plated", "Rose Gold Plated", "Sterling Silver Finish"],
      hasPhotoUpload: false
    }
  },
  {
    id: "p2",
    name: "Real Preserved Floral Heart Resin Keychain",
    slug: "preserved-floral-resin-keychain",
    category: "RESIN ART",
    price: 349,
    originalPrice: 699,
    discount: "50% OFF",
    rating: 4.8,
    reviews: 142,
    image: "/images/products/resin_1.jpg",
    images: ["/images/products/resin_1.jpg", "/images/products/acc_1.jpg"],
    description: "Hand-poured crystal clear epoxy resin keychain containing real preserved pink dried flower petals and genuine 24K style gold leaf flakes. Each piece is unique and custom crafted with your name embossed inside.",
    details: [
      "Material: UV-Resistant High Transparency Epoxy Resin",
      "Botanicals: Real natural preserved dried flowers & gold foil",
      "Hardware: Gold-finished key ring with tassel attachment",
      "Customization: Custom vinyl gold name lettering inside resin"
    ],
    inStock: true,
    isNew: true,
    isBestseller: true,
    isFeatured: true,
    customizationOptions: {
      hasNameInput: true,
      nameLabel: "Custom Name / Word inside Resin",
      hasColorSelect: true,
      colorLabel: "Flower Color Theme",
      colors: ["Royal Red & Gold Leaf", "Soft Pink & Pearl", "Ocean Blue & Silver Leaf", "Emerald Green & Gold"],
      hasPhotoUpload: false
    }
  },
  {
    id: "p3",
    name: "Preserved Wedding Garland Photo Frame",
    slug: "preserved-wedding-garland-photo-frame",
    category: "FRAMES",
    price: 1899,
    originalPrice: 2999,
    discount: "36% OFF",
    rating: 5.0,
    reviews: 67,
    image: "/images/products/frame_1.jpg",
    images: ["/images/products/frame_1.jpg", "/images/products/resin_1.jpg"],
    description: "Preserve your cherished wedding or special occasion memories forever! Custom deep shadow box wooden frame featuring your photo, actual preserved marriage garland flowers, golden calligraphed names, and wedding date.",
    details: [
      "Frame Size: 9x12 inches Deep Wooden Shadow Box",
      "Preservation: Dried floral resin seal & UV protected acrylic glass",
      "Included: Wedding photo print, custom calligraphy text, LED light backlighting",
      "Customization: Provide couple names, wedding date, and photo"
    ],
    inStock: true,
    isNew: true,
    isBestseller: true,
    isFeatured: true,
    customizationOptions: {
      hasNameInput: true,
      nameLabel: "Couple Names & Date (e.g., Karthik & Priya - 24.11.2025)",
      hasColorSelect: true,
      colorLabel: "Frame Wood Finish",
      colors: ["Dark Teak Wood", "Classic White", "Royal Black"],
      hasPhotoUpload: true,
      photoLabel: "Photo Link / WhatsApp Photo Reference Note"
    }
  },
  {
    id: "p4",
    name: "Handcrafted Kundan & Silk Thread Bridal Bangles Set",
    slug: "kundan-silk-thread-bridal-bangles",
    category: "BANGLES",
    price: 899,
    originalPrice: 1599,
    discount: "43% OFF",
    rating: 4.9,
    reviews: 112,
    image: "/images/products/bangles_1.jpg",
    images: ["/images/products/bangles_1.jpg", "/images/products/bracelet_1.jpg"],
    description: "Royal bridal bangle stack wrapped in rich silk thread and adorned with Kundan stonework, latkan pearl drop charms, and golden metallic divider bangles. Tailored to match your saree or lehenga.",
    details: [
      "Set Includes: 24 pieces complete bangle stack with latkan charms",
      "Craft: Hand-wrapped silk thread with Kundan stone setting",
      "Available Sizes: 2.2, 2.4, 2.6, 2.8",
      "Customization: Outfit matching color combinations available"
    ],
    inStock: true,
    isNew: false,
    isBestseller: true,
    isFeatured: true,
    customizationOptions: {
      hasNameInput: true,
      nameLabel: "Bangle Size & Outfit Color Requirements",
      hasColorSelect: true,
      colorLabel: "Primary Thread Color",
      colors: ["Bridal Red & Gold", "Peacock Green & Gold", "Royal Blue & Kundan", "Magenta Pink & Pearl"],
      hasPhotoUpload: false
    }
  },
  {
    id: "p5",
    name: "Luxury Gilded Resin Coaster Set (Set of 4)",
    slug: "luxury-gilded-resin-coaster-set",
    category: "RESIN ART",
    price: 999,
    originalPrice: 1799,
    discount: "44% OFF",
    rating: 4.9,
    reviews: 58,
    image: "/images/products/resin_2.jpg",
    images: ["/images/products/resin_2.jpg", "/images/products/resin_1.jpg"],
    description: "Exquisite 4-piece alcohol ink resin coasters featuring hand-painted 24K style gilded gold edges and heat-resistant glossy finish. A sophisticated addition to dining tables and modern home decor.",
    details: [
      "Dimensions: 4-inch diameter each coaster",
      "Heat Resistance: Safe up to 80°C hot cups & teapots",
      "Material: Food-safe high-grade resin & metallic pigments",
      "Bottom: Anti-scratch silicone bump stops included"
    ],
    inStock: true,
    isNew: true,
    isBestseller: false,
    isFeatured: true,
    customizationOptions: {
      hasNameInput: true,
      nameLabel: "Monogram Letter or Family Name for Coasters",
      hasColorSelect: true,
      colorLabel: "Shade Palette",
      colors: ["Emerald Teal & Gold", "Marble White & Rose Gold", "Deep Obsidian & Silver", "Royal Violet & Gold"],
      hasPhotoUpload: false
    }
  },
  {
    id: "p6",
    name: "Personalized Monogram Name Keychain & Phone Charm",
    slug: "personalized-monogram-keychain-phone-charm",
    category: "ACCESSORIES",
    price: 399,
    originalPrice: 799,
    discount: "50% OFF",
    rating: 4.8,
    reviews: 96,
    image: "/images/products/acc_1.jpg",
    images: ["/images/products/acc_1.jpg", "/images/products/resin_1.jpg"],
    description: "Custom aesthetic initial letter monogram keychain paired with a matching beaded crystal phone wristlet charm. Handmade with high-gloss resin, crushed crystals, and durable gold hardware.",
    details: [
      "Includes: 1 Resin Letter Keychain + 1 Beaded Phone Strap",
      "Customization: Choose any Initial Letter (A-Z) and custom name tag",
      "Strap Material: Acrylic beads, crystal quartz, and heavy nylon core cord",
      "Compatibility: Attaches to any phone case lanyard hole"
    ],
    inStock: true,
    isNew: true,
    isBestseller: true,
    isFeatured: true,
    customizationOptions: {
      hasNameInput: true,
      nameLabel: "Initial Letter (A-Z) & Name Tag Text",
      hasColorSelect: true,
      colorLabel: "Bead & Resin Theme",
      colors: ["Pastel Pink & Butterfly", "Lavender & Moon Charm", "Gold Pearl & White", "Aesthetic Black & Silver"],
      hasPhotoUpload: false
    }
  },
  {
    id: "p7",
    name: "Custom Beaded Gemstone Initial Bracelet",
    slug: "custom-beaded-gemstone-initial-bracelet",
    category: "BRACELETS",
    price: 499,
    originalPrice: 899,
    discount: "44% OFF",
    rating: 4.7,
    reviews: 41,
    image: "/images/products/bracelet_1.jpg",
    images: ["/images/products/bracelet_1.jpg", "/images/products/acc_1.jpg"],
    description: "Hand-strung natural gemstone bead bracelet featuring personalized gold initial charm. Made with high-stretch durable elastic for comfortable daily wear.",
    details: [
      "Stones: Genuine Rose Quartz, Black Onyx, or Tiger Eye Beads",
      "Charm: Anti-tarnish gold initial letter charm",
      "Size: Stretchable fit for all wrist sizes (approx. 7 inches)"
    ],
    inStock: true,
    isNew: false,
    isBestseller: false,
    isFeatured: false,
    customizationOptions: {
      hasNameInput: true,
      nameLabel: "Initial Letter Charm (A-Z)",
      hasColorSelect: true,
      colorLabel: "Gemstone Type",
      colors: ["Rose Quartz (Love)", "Black Onyx (Protection)", "Amethyst (Peace)", "Tiger Eye (Focus)"],
      hasPhotoUpload: false
    }
  },
  {
    id: "p8",
    name: "Real Dried Flower Resin Bangle Set",
    slug: "real-dried-flower-resin-bangle-set",
    category: "BANGLES",
    price: 799,
    originalPrice: 1399,
    discount: "42% OFF",
    rating: 4.9,
    reviews: 52,
    image: "/images/products/bangles_1.jpg",
    images: ["/images/products/bangles_1.jpg", "/images/products/resin_1.jpg"],
    description: "Translucent handcrafted resin bangles encapsulating real mini preserved marigold and rose blossoms. Lightweight, smooth edges, and endlessly enchanting.",
    details: [
      "Set: 4 Hand-poured floral resin bangles",
      "Material: Ultra-durable crystal resin with real flora",
      "Sizes: 2.4, 2.6, 2.8 available"
    ],
    inStock: true,
    isNew: true,
    isBestseller: false,
    isFeatured: false,
    customizationOptions: {
      hasNameInput: true,
      nameLabel: "Exact Bangle Size (2.4, 2.6, or 2.8)",
      hasColorSelect: true,
      colorLabel: "Flower Colors inside Resin",
      colors: ["Mixed Yellow & Marigold", "Soft Lavender & Gypsophila", "Crimson Rose Petals & Gold"],
      hasPhotoUpload: false
    }
  }
];

export const PRODUCTS = INITIAL_PRODUCTS;
