import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import { INITIAL_PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { STORE_CONFIG } from '../config/store';

const PRODUCTS_STORAGE_KEY = 'gowtrimo_products_v3';
const CATEGORIES_STORAGE_KEY = 'gowtrimo_categories_v3';
const ORDERS_STORAGE_KEY = 'gowtrimo_orders_v3';
const SETTINGS_STORAGE_KEY = 'gowtrimo_settings_v3';

// Utility for generating unique order IDs
export const generateOrderId = () => {
  const dateStr = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  const randNum = Math.floor(1000 + Math.random() * 9000);
  return `GOW-${dateStr}-${randNum}`;
};

export const dataService = {
  // PRODUCTS
  async getProducts() {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });
        if (!error && data && data.length > 0) {
          // Map DB columns to app schema
          const mapped = data.map(item => ({
            id: item.id,
            name: item.name || item.title,
            slug: item.slug || String(item.id),
            category: item.category,
            price: Number(item.price) || 0,
            originalPrice: item.original_price != null ? Number(item.original_price) : null,
            discount: item.discount || 'Special Price',
            rating: item.rating || 4.9,
            reviews: item.reviews || 25,
            image: item.image,
            images: Array.isArray(item.images) && item.images.length > 0 ? item.images : (item.image ? [item.image] : []),
            description: item.description,
            details: item.details || [],
            inStock: item.in_stock !== false,
            isNew: item.is_new || false,
            isBestseller: item.is_bestseller || false,
            isFeatured: item.is_featured || false,
            customizationOptions:
              item.customization_options && Object.keys(item.customization_options).length > 0
                ? item.customization_options
                : {
                    hasNameInput: false,
                    nameLabel: '',
                    hasColorSelect: false,
                    colorLabel: '',
                    colors: [],
                    hasPhotoUpload: false
                  }
          }));
          localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(mapped));
          return mapped;
        }
      } catch (err) {
        console.warn('Supabase products fetch failed, using local storage:', err);
      }
    }

    // Local Storage Fallback
    const local = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {
        // fallback
      }
    }
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS));
    return INITIAL_PRODUCTS;
  },

  async addProduct(product) {
    const currentProducts = await this.getProducts();
    const productId = product.id || 'p_' + Date.now();
    const baseSlug = (product.slug || product.name || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    let uniqueSlug = baseSlug || productId;
    if (!product.slug && currentProducts.some(p => p.slug === uniqueSlug)) {
      uniqueSlug = `${uniqueSlug}-${productId.slice(-5)}`;
    }

    const newProduct = {
      ...product,
      id: productId,
      slug: uniqueSlug,
      rating: product.rating || 5.0,
      reviews: product.reviews || 1,
      inStock: true,
      images: product.images && product.images.length > 0 ? product.images : (product.image ? [product.image] : [])
    };

    // Update Local Storage
    const updated = [newProduct, ...currentProducts];
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(updated));

    // Update Supabase if connected
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        await supabase.from('products').insert([{
          id: newProduct.id,
          name: newProduct.name,
          title: newProduct.name,
          slug: newProduct.slug,
          category: newProduct.category,
          price: Number(newProduct.price),
          original_price: Number(newProduct.originalPrice || newProduct.price),
          discount: newProduct.discount,
          rating: Number(newProduct.rating),
          reviews: Number(newProduct.reviews),
          image: newProduct.image,
          images: newProduct.images,
          description: newProduct.description,
          details: newProduct.details,
          in_stock: newProduct.inStock,
          is_new: newProduct.isNew || false,
          is_bestseller: newProduct.isBestseller || false,
          is_featured: newProduct.isFeatured || false,
          customization_options: newProduct.customizationOptions
        }]);
      } catch (err) {
        console.error('Failed to sync new product to Supabase:', err);
      }
    }

    return newProduct;
  },

  async updateProduct(id, updates) {
    const currentProducts = await this.getProducts();
    const updated = currentProducts.map(p => p.id === id ? { ...p, ...updates } : p);
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(updated));

    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const dbFields = {};
        if (updates.name !== undefined) dbFields.name = updates.name;
        if (updates.category !== undefined) dbFields.category = updates.category;
        if (updates.price !== undefined) dbFields.price = Number(updates.price);
        if (updates.originalPrice !== undefined) dbFields.original_price = Number(updates.originalPrice);
        if (updates.image !== undefined) dbFields.image = updates.image;
        if (updates.description !== undefined) dbFields.description = updates.description;
        if (updates.inStock !== undefined) dbFields.in_stock = updates.inStock;
        if (updates.isBestseller !== undefined) dbFields.is_bestseller = updates.isBestseller;
        if (updates.isFeatured !== undefined) dbFields.is_featured = updates.isFeatured;
        if (updates.customizationOptions !== undefined) dbFields.customization_options = updates.customizationOptions;

        await supabase.from('products').update(dbFields).eq('id', id);
      } catch (err) {
        console.error('Failed to update product in Supabase:', err);
      }
    }

    return updated;
  },

  async deleteProduct(id) {
    const currentProducts = await this.getProducts();
    const updated = currentProducts.filter(p => p.id !== id);
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(updated));

    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        await supabase.from('products').delete().eq('id', id);
      } catch (err) {
        console.error('Failed to delete product from Supabase:', err);
      }
    }

    return updated;
  },

  // CATEGORIES
  async getCategories() {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase.from('categories').select('*');
        if (!error && data && data.length > 0) {
          const mapped = data.map(c => ({
            id: c.id,
            name: c.name,
            slug: c.slug,
            count: c.count || 'Popular',
            icon: c.icon || 'Sparkles'
          }));
          localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(mapped));
          return mapped;
        }
      } catch (err) {
        console.warn('Supabase categories fetch failed:', err);
      }
    }

    const local = localStorage.getItem(CATEGORIES_STORAGE_KEY);
    if (local) {
      try { return JSON.parse(local); } catch (e) {}
    }
    localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(CATEGORIES));
    return CATEGORIES;
  },

  // ORDERS
  async getOrders() {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
        if (!error && data) {
          const mapped = data.map(o => {
            let parsedItems = [];
            if (typeof o.items === 'string') {
              try { parsedItems = JSON.parse(o.items); } catch (e) { parsedItems = []; }
            } else if (Array.isArray(o.items)) {
              parsedItems = o.items;
            }

            return {
              id: o.id || `GOW-${Date.now()}`,
              orderNumber: o.order_number || o.id,
              customerName: o.customer_name || 'Customer',
              customerEmail: o.customer_email || '',
              customerPhone: o.customer_phone || '',
              shippingAddress: o.shipping_address || 'Address provided via WhatsApp',
              city: o.city || 'Hosur',
              pincode: o.pincode || '635109',
              paymentMethod: o.payment_method || 'WhatsApp / COD',
              totalAmount: Number(o.total_amount) || 0,
              status: o.status || 'Pending',
              items: parsedItems,
              notes: o.notes || '',
              createdAt: o.created_at || o.createdAt || new Date().toISOString()
            };
          });
          localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(mapped));
          return mapped;
        }
      } catch (err) {
        console.warn('Supabase orders fetch failed:', err);
      }
    }

    const local = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (local) {
      try {
        const parsed = JSON.parse(local);
        if (Array.isArray(parsed)) {
          return parsed.map(o => ({
            ...o,
            items: Array.isArray(o?.items)
              ? o.items
              : (typeof o?.items === 'string' ? (() => { try { const p = JSON.parse(o.items); return Array.isArray(p) ? p : []; } catch { return []; } })() : [])
          }));
        }
      } catch (e) {}
    }
    return [];
  },

  async createOrder(orderData) {
    const orderId = generateOrderId();
    const newOrder = {
      id: orderId,
      orderNumber: orderId,
      customerName: orderData.customerName,
      customerEmail: orderData.customerEmail || '',
      customerPhone: orderData.customerPhone,
      shippingAddress: orderData.shippingAddress,
      city: orderData.city || '',
      pincode: orderData.pincode || '',
      paymentMethod: orderData.paymentMethod || 'WhatsApp / COD',
      totalAmount: Number(orderData.totalAmount),
      status: 'Pending',
      items: orderData.items,
      notes: orderData.notes || '',
      createdAt: new Date().toISOString()
    };

    // Save to Local Storage
    const existingOrders = await this.getOrders();
    const updated = [newOrder, ...existingOrders];
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));

    // Save to Supabase if connected
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        await supabase.from('orders').insert([{
          id: newOrder.id,
          order_number: newOrder.orderNumber,
          customer_name: newOrder.customerName,
          customer_email: newOrder.customerEmail,
          customer_phone: newOrder.customerPhone,
          shipping_address: newOrder.shippingAddress,
          city: newOrder.city,
          pincode: newOrder.pincode,
          payment_method: newOrder.paymentMethod,
          total_amount: newOrder.totalAmount,
          status: newOrder.status,
          items: newOrder.items,
          notes: newOrder.notes
        }]);
      } catch (err) {
        console.error('Failed to create order in Supabase:', err);
      }
    }

    return newOrder;
  },

  async updateOrderStatus(orderId, newStatus) {
    const currentOrders = await this.getOrders();
    const updated = currentOrders.map(o => o.id === orderId ? { ...o, status: newStatus } : o);
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));

    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        await supabase.from('orders').update({ status: newStatus }).eq('id', orderId);
      } catch (err) {
        console.error('Failed to update order status in Supabase:', err);
      }
    }

    return updated;
  },

  // STORE SETTINGS
  async getSettings() {
    const local = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (local) {
      try { return JSON.parse(local); } catch (e) {}
    }
    return STORE_CONFIG;
  },

  async saveSettings(settings) {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));

    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        // Upsert setting keys
        for (const [key, val] of Object.entries(settings)) {
          if (typeof val !== 'object') {
            await supabase.from('store_settings').upsert({ key, value: String(val) }, { onConflict: 'key' });
          }
        }
      } catch (err) {
        console.error('Failed to save settings to Supabase:', err);
      }
    }

    return settings;
  },

  // ADMIN AUTHENTICATION
  async authenticateAdmin(emailOrUsername, password) {
    const supabase = getSupabaseClient();
    const cleanInput = (emailOrUsername || '').trim();
    const cleanPass = (password || '').trim();

    if (!cleanInput || !cleanPass) {
      return { success: false, error: 'Please enter both Username/Email and Password.' };
    }

    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('admin_users')
          .select('*')
          .or(`email.ilike.${cleanInput},username.ilike.${cleanInput}`)
          .eq('password', cleanPass);

        if (!error && data && data.length > 0) {
          return { success: true, user: data[0] };
        }
      } catch (err) {
        console.warn('Supabase admin authentication query failed:', err);
      }
    }

    // Default Fallback Admin Accounts (Plaintext passwords)
    const validAdmins = [
      { user: 'gowtrimo', email: 'gowtrimoclassic@gmail.com', pass: 'gowtrimo123' },
      { user: 'admin', email: 'admin@gowtrimoclassic.com', pass: '7639293554' },
      { user: 'admin', email: 'admin@gowtrimoclassic.com', pass: '1234' }
    ];

    const match = validAdmins.find(
      a => (a.user.toLowerCase() === cleanInput.toLowerCase() || a.email.toLowerCase() === cleanInput.toLowerCase()) && a.pass === cleanPass
    );

    if (match) {
      return { success: true, user: { username: match.user, role: 'admin' } };
    }

    return { success: false, error: 'Invalid Email/Username or Password.' };
  },

  // SUPABASE BUCKET IMAGE UPLOAD (DEFAULT BUCKET: classic_images)
  async uploadImage(file, bucketName = 'classic_images') {
    if (!file) return null;

    const supabase = getSupabaseClient();
    const fileExt = file.name.split('.').pop() || 'jpg';
    const fileName = `product_${Date.now()}_${Math.random().toString(36).substring(2, 7)}.${fileExt}`;
    const filePath = `${fileName}`;

    if (supabase) {
      try {
        const { data, error } = await supabase.storage
          .from(bucketName)
          .upload(filePath, file, {
            cacheControl: '3600',
            upsert: true
          });

        if (error) {
          console.warn(`Supabase storage upload to bucket '${bucketName}' failed:`, error);
        } else {
          const { data: publicUrlData } = supabase.storage
            .from(bucketName)
            .getPublicUrl(filePath);

          if (publicUrlData && publicUrlData.publicUrl) {
            return publicUrlData.publicUrl;
          }
        }
      } catch (err) {
        console.warn('Storage upload exception, converting to local preview URL:', err);
      }
    }

    // Local DataURL Fallback if offline or storage bucket missing
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = () => resolve('/images/products/bracelet_1.jpg');
      reader.readAsDataURL(file);
    });
  }
};
