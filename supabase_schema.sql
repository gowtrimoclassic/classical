-- ====================================================================
-- GOWTRIMO CLASSIC - SUPABASE E-COMMERCE DATABASE SCHEMA
-- Custom Gifts & Accessories, Resin Art, Frames & Bangles Store
-- ====================================================================

-- Enable UUID extension if needed
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- --------------------------------------------------------------------
-- 1. CATEGORIES TABLE
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS categories (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    count VARCHAR(50) DEFAULT 'Popular',
    icon VARCHAR(50) DEFAULT 'Sparkles',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert Default Categories
INSERT INTO categories (id, name, slug, count, icon) VALUES
('ALL', 'All Collections', 'all', '50+ Creations', 'Sparkles'),
('BRACELETS', 'Custom Bracelets', 'bracelets', 'Charm & Beaded', 'Sparkles'),
('RESIN ART', 'Resin Art & Decor', 'resin-art', 'Keychains & Coasters', 'Palette'),
('FRAMES', 'Custom Frames', 'frames', 'Preserved Keepsakes', 'Frame'),
('BANGLES', 'Handcrafted Bangles', 'bangles', 'Silk & Resin Bangles', 'Gem'),
('ACCESSORIES', 'Custom Accessories', 'accessories', 'Phone Charms & Gifts', 'Gift')
ON CONFLICT (id) DO UPDATE SET 
    name = EXCLUDED.name,
    slug = EXCLUDED.slug,
    count = EXCLUDED.count,
    icon = EXCLUDED.icon;


-- --------------------------------------------------------------------
-- 2. PRODUCTS TABLE
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS products (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    title VARCHAR(255),
    slug VARCHAR(255) UNIQUE NOT NULL,
    category VARCHAR(50) NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    original_price NUMERIC(10, 2),
    discount VARCHAR(50),
    rating NUMERIC(3, 2) DEFAULT 4.9,
    reviews INT DEFAULT 1,
    image TEXT NOT NULL,
    images JSONB DEFAULT '[]'::jsonb,
    description TEXT,
    details JSONB DEFAULT '[]'::jsonb,
    in_stock BOOLEAN DEFAULT true,
    is_new BOOLEAN DEFAULT false,
    is_bestseller BOOLEAN DEFAULT false,
    is_featured BOOLEAN DEFAULT false,
    customization_options JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert Default Customized Products
INSERT INTO products (
    id, name, title, slug, category, price, original_price, discount, rating, reviews, 
    image, images, description, details, in_stock, is_new, is_bestseller, is_featured, customization_options
) VALUES
(
    'p1', 
    'Customized Gold Charm Bracelet with Name Lettering', 
    'Customized Gold Charm Bracelet with Name Lettering',
    'custom-gold-charm-bracelet', 
    'BRACELETS', 
    699.00, 1299.00, '46% OFF', 4.90, 84,
    '/images/products/bracelet_1.jpg',
    '["/images/products/bracelet_1.jpg", "/images/products/acc_1.jpg"]'::jsonb,
    'Bespoke handcrafted gold-plated chain bracelet featuring personalized initial letters, birthstone accents, and an adjustable lobster clasp.',
    '["Material: Premium 18K Anti-Tarnish Gold Plated Alloy", "Customization: Up to 8 custom letters or initial charms", "Length: 6 inches + 2 inch extender"]'::jsonb,
    true, true, true, true,
    '{"hasNameInput": true, "nameLabel": "Name / Initials (Max 8 letters)", "hasColorSelect": true, "colorLabel": "Finish Color", "colors": ["18K Gold Plated", "Rose Gold Plated", "Sterling Silver Finish"]}'::jsonb
),
(
    'p2', 
    'Real Preserved Floral Heart Resin Keychain', 
    'Real Preserved Floral Heart Resin Keychain',
    'preserved-floral-resin-keychain', 
    'RESIN ART', 
    349.00, 699.00, '50% OFF', 4.80, 142,
    '/images/products/resin_1.jpg',
    '["/images/products/resin_1.jpg", "/images/products/acc_1.jpg"]'::jsonb,
    'Hand-poured crystal clear epoxy resin keychain containing real preserved pink dried flower petals and genuine gold leaf flakes.',
    '["Material: High Transparency Epoxy Resin", "Botanicals: Real natural preserved dried flowers & gold foil", "Hardware: Gold key ring with tassel"]'::jsonb,
    true, true, true, true,
    '{"hasNameInput": true, "nameLabel": "Custom Name inside Resin", "hasColorSelect": true, "colorLabel": "Flower Theme", "colors": ["Royal Red & Gold Leaf", "Soft Pink & Pearl", "Ocean Blue & Silver Leaf", "Emerald Green & Gold"]}'::jsonb
),
(
    'p3', 
    'Preserved Wedding Garland Photo Frame', 
    'Preserved Wedding Garland Photo Frame',
    'preserved-wedding-garland-photo-frame', 
    'FRAMES', 
    1899.00, 2999.00, '36% OFF', 5.00, 67,
    '/images/products/frame_1.jpg',
    '["/images/products/frame_1.jpg", "/images/products/resin_1.jpg"]'::jsonb,
    'Preserve your cherished wedding or special occasion memories forever! Custom deep shadow box wooden frame with preserved marriage flowers.',
    '["Frame Size: 9x12 inches Deep Wooden Shadow Box", "Includes: Wedding photo print, custom calligraphy text, LED light backlighting"]'::jsonb,
    true, true, true, true,
    '{"hasNameInput": true, "nameLabel": "Couple Names & Wedding Date", "hasColorSelect": true, "colorLabel": "Frame Wood Finish", "colors": ["Dark Teak Wood", "Classic White", "Royal Black"], "hasPhotoUpload": true}'::jsonb
),
(
    'p4', 
    'Handcrafted Kundan & Silk Thread Bridal Bangles Set', 
    'Handcrafted Kundan & Silk Thread Bridal Bangles Set',
    'kundan-silk-thread-bridal-bangles', 
    'BANGLES', 
    899.00, 1599.00, '43% OFF', 4.90, 112,
    '/images/products/bangles_1.jpg',
    '["/images/products/bangles_1.jpg", "/images/products/bracelet_1.jpg"]'::jsonb,
    'Royal bridal bangle stack wrapped in rich silk thread and adorned with Kundan stonework and latkan pearl drop charms.',
    '["Set Includes: 24 pieces complete bangle stack", "Craft: Hand-wrapped silk thread with Kundan stones", "Sizes: 2.2, 2.4, 2.6, 2.8"]'::jsonb,
    true, false, true, true,
    '{"hasNameInput": true, "nameLabel": "Bangle Size & Custom Notes", "hasColorSelect": true, "colorLabel": "Primary Thread Color", "colors": ["Bridal Red & Gold", "Peacock Green & Gold", "Royal Blue & Kundan", "Magenta Pink & Pearl"]}'::jsonb
),
(
    'p5', 
    'Luxury Gilded Resin Coaster Set (Set of 4)', 
    'Luxury Gilded Resin Coaster Set (Set of 4)',
    'luxury-gilded-resin-coaster-set', 
    'RESIN ART', 
    999.00, 1799.00, '44% OFF', 4.90, 58,
    '/images/products/resin_2.jpg',
    '["/images/products/resin_2.jpg", "/images/products/resin_1.jpg"]'::jsonb,
    'Exquisite 4-piece alcohol ink resin coasters featuring hand-painted 24K style gilded gold edges and heat-resistant glossy finish.',
    '["Dimensions: 4-inch diameter each", "Heat Resistance: Safe up to 80°C", "Material: Food-safe high-grade resin & metallic pigments"]'::jsonb,
    true, true, false, true,
    '{"hasNameInput": true, "nameLabel": "Monogram Letter or Family Name", "hasColorSelect": true, "colorLabel": "Shade Palette", "colors": ["Emerald Teal & Gold", "Marble White & Rose Gold", "Deep Obsidian & Silver"]}'::jsonb
),
(
    'p6', 
    'Personalized Monogram Name Keychain & Phone Charm', 
    'Personalized Monogram Name Keychain & Phone Charm',
    'personalized-monogram-keychain-phone-charm', 
    'ACCESSORIES', 
    399.00, 799.00, '50% OFF', 4.80, 96,
    '/images/products/acc_1.jpg',
    '["/images/products/acc_1.jpg", "/images/products/resin_1.jpg"]'::jsonb,
    'Custom aesthetic initial letter monogram keychain paired with a matching beaded crystal phone wristlet charm.',
    '["Includes: 1 Resin Letter Keychain + 1 Beaded Phone Strap", "Customization: Any Initial (A-Z) and custom name tag"]'::jsonb,
    true, true, true, true,
    '{"hasNameInput": true, "nameLabel": "Initial Letter (A-Z) & Custom Name Tag", "hasColorSelect": true, "colorLabel": "Bead Theme", "colors": ["Pastel Pink & Butterfly", "Lavender & Moon Charm", "Gold Pearl & White"]}'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    category = EXCLUDED.category,
    price = EXCLUDED.price,
    original_price = EXCLUDED.original_price,
    image = EXCLUDED.image,
    customization_options = EXCLUDED.customization_options;


-- --------------------------------------------------------------------
-- 3. ORDERS TABLE
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS orders (
    id VARCHAR(100) PRIMARY KEY,
    order_number VARCHAR(100) UNIQUE NOT NULL,
    customer_name VARCHAR(150) NOT NULL,
    customer_email VARCHAR(150),
    customer_phone VARCHAR(50) NOT NULL,
    shipping_address TEXT NOT NULL,
    city VARCHAR(100),
    pincode VARCHAR(20),
    payment_method VARCHAR(50) DEFAULT 'WhatsApp / COD',
    total_amount NUMERIC(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'Pending',
    items JSONB NOT NULL DEFAULT '[]'::jsonb,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);


-- --------------------------------------------------------------------
-- 4. STORE SETTINGS TABLE
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS store_settings (
    key VARCHAR(100) PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert Default Store Settings
INSERT INTO store_settings (key, value) VALUES
('brandName', 'GOWTRIMO CLASSIC'),
('fullBrandName', 'Gowtrimo Classic - Handmade with Love | Custom Gifts & Accessories'),
('tagline', 'Handmade with Love'),
('whatsappNumber', '917639293554'),
('phone', '+91 76392 93554'),
('email', 'orders@gowtrimoclassic.com'),
('address', 'Hosur, Tamil Nadu - 635109, India'),
('freeShippingThreshold', '999')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;


-- --------------------------------------------------------------------
-- 6. ADMIN USERS TABLE (PLAIN TEXT PASSWORDS AS REQUESTED)
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS admin_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL, -- Plaintext password
    role VARCHAR(50) DEFAULT 'admin',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert Default Admin Users
INSERT INTO admin_users (username, email, password, role) VALUES
('gowtrimo', 'gowtrimoclassic@gmail.com', 'gowtrimo123', 'admin'),
('admin', 'admin@gowtrimoclassic.com', '7639293554', 'admin')
ON CONFLICT (username) DO UPDATE SET 
    email = EXCLUDED.email,
    password = EXCLUDED.password;


-- --------------------------------------------------------------------
-- 5. ROW LEVEL SECURITY (RLS) POLICIES
-- --------------------------------------------------------------------
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE store_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if re-running to prevent ERROR 42710
DROP POLICY IF EXISTS "Public Read Categories" ON categories;
DROP POLICY IF EXISTS "Public Read Products" ON products;
DROP POLICY IF EXISTS "Public Read Settings" ON store_settings;
DROP POLICY IF EXISTS "Public Read Admin Users" ON admin_users;

DROP POLICY IF EXISTS "Public Insert Orders" ON orders;

DROP POLICY IF EXISTS "Admin Full Products" ON products;
DROP POLICY IF EXISTS "Admin Full Categories" ON categories;
DROP POLICY IF EXISTS "Admin Full Orders" ON orders;
DROP POLICY IF EXISTS "Admin Full Settings" ON store_settings;
DROP POLICY IF EXISTS "Admin Full Users" ON admin_users;

-- Public Select Policies
CREATE POLICY "Public Read Categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Public Read Products" ON products FOR SELECT USING (true);
CREATE POLICY "Public Read Settings" ON store_settings FOR SELECT USING (true);
CREATE POLICY "Public Read Admin Users" ON admin_users FOR SELECT USING (true);

-- Public Order Placement
CREATE POLICY "Public Insert Orders" ON orders FOR INSERT WITH CHECK (true);

-- Admin Full Access Policies
CREATE POLICY "Admin Full Products" ON products FOR ALL USING (true);
CREATE POLICY "Admin Full Categories" ON categories FOR ALL USING (true);
CREATE POLICY "Admin Full Orders" ON orders FOR ALL USING (true);
CREATE POLICY "Admin Full Settings" ON store_settings FOR ALL USING (true);
CREATE POLICY "Admin Full Users" ON admin_users FOR ALL USING (true);

-- --------------------------------------------------------------------
-- INDEXES FOR SPEED
-- --------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_admin_users_email ON admin_users(email);
CREATE INDEX IF NOT EXISTS idx_admin_users_username ON admin_users(username);
