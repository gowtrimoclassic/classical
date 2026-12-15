import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, ShoppingBag, ShoppingCart, Settings, Plus, Edit, Trash2, 
  Check, X, Eye, RefreshCw, Lock, Database, Search, ArrowUpRight, CheckCircle2,
  Clock, PackageCheck, AlertCircle, Sparkles, Filter, Phone, MessageSquare, Copy,
  Printer, ArrowLeft, Layers, Upload, MessageCircle
} from 'lucide-react';
import { dataService } from '../services/dataService';
import { isSupabaseConfigured, getSupabaseCredentials } from '../lib/supabase';
import { STORE_CONFIG } from '../config/store';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('gowtrimo_admin_auth') === 'true';
  });
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState('dashboard'); // dashboard | products | orders | categories | settings
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [settings, setSettings] = useState(STORE_CONFIG);
  const [loading, setLoading] = useState(true);

  // Supabase Credentials State
  const [supabaseUrlInput, setSupabaseUrlInput] = useState('');
  const [supabaseKeyInput, setSupabaseKeyInput] = useState('');
  const [dbStatusMsg, setDbStatusMsg] = useState('');

  // Modals & Product Form State
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [selectedOrderModal, setSelectedOrderModal] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('ALL');
  const [orderStatusFilter, setOrderStatusFilter] = useState('ALL');

  const handleImageFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const uploadedUrl = await dataService.uploadImage(file, 'classic_images');
      if (uploadedUrl) {
        setProductForm(prev => ({ ...prev, image: uploadedUrl }));
      }
    } catch (err) {
      console.error('Failed to upload image:', err);
    } finally {
      setUploadingImage(false);
    }
  };

  // Category Modal State
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newCatSlug, setNewCatSlug] = useState('');

  // New Product Form Data
  const [productForm, setProductForm] = useState({
    name: '',
    category: 'BRACELETS',
    price: '',
    originalPrice: '',
    image: '/images/products/bracelet_1.jpg',
    description: '',
    inStock: true,
    isBestseller: false,
    isFeatured: true,
    isNew: true,
    hasNameInput: true,
    nameLabel: 'Custom Name / Initials',
    hasColorSelect: true,
    colorLabel: 'Color Finish Choice',
    colorsText: '18K Gold Plated, Rose Gold, Silver',
    hasPhotoUpload: false
  });

  // Load Initial Data
  const loadData = async () => {
    setLoading(true);
    try {
      const [prodData, catData, orderData, settsData] = await Promise.all([
        dataService.getProducts(),
        dataService.getCategories(),
        dataService.getOrders(),
        dataService.getSettings()
      ]);
      setProducts(Array.isArray(prodData) ? prodData : []);
      setCategories(Array.isArray(catData) ? catData : []);
      setOrders(Array.isArray(orderData) ? orderData : []);
      setSettings(settsData && typeof settsData === 'object' ? settsData : STORE_CONFIG);

      const creds = getSupabaseCredentials();
      setSupabaseUrlInput(creds.supabaseUrl || '');
      setSupabaseKeyInput(creds.supabaseAnonKey || '');
    } catch (err) {
      console.error('Error loading admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError('');

    const res = await dataService.authenticateAdmin(usernameInput, passwordInput);
    if (res.success) {
      localStorage.setItem('gowtrimo_admin_auth', 'true');
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError(res.error || 'Invalid Username/Email or Password.');
    }
    setIsLoggingIn(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('gowtrimo_admin_auth');
    setIsAuthenticated(false);
  };

  // Save Supabase Config
  const handleSaveSupabaseConfig = (e) => {
    e.preventDefault();
    if (supabaseUrlInput.trim()) {
      localStorage.setItem('pattu_supabase_url', supabaseUrlInput.trim());
    } else {
      localStorage.removeItem('pattu_supabase_url');
    }
    if (supabaseKeyInput.trim()) {
      localStorage.setItem('pattu_supabase_key', supabaseKeyInput.trim());
    } else {
      localStorage.removeItem('pattu_supabase_key');
    }
    setDbStatusMsg('Supabase credentials updated! Reloading connection...');
    setTimeout(() => {
      window.location.reload();
    }, 1200);
  };

  // Product Actions
  const handleOpenNewProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      category: 'BRACELETS',
      price: '',
      originalPrice: '',
      image: '/images/products/bracelet_1.jpg',
      description: '',
      inStock: true,
      isBestseller: false,
      isFeatured: true,
      isNew: true,
      hasNameInput: true,
      nameLabel: 'Custom Name / Initials',
      hasColorSelect: true,
      colorLabel: 'Color Finish Choice',
      colorsText: '18K Gold Plated, Rose Gold, Silver',
      hasPhotoUpload: false
    });
    setIsProductModalOpen(true);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    const opts = product.customizationOptions || {};
    setProductForm({
      name: product.name || '',
      category: product.category || 'BRACELETS',
      price: product.price || '',
      originalPrice: product.originalPrice || '',
      image: product.image || '/images/products/bracelet_1.jpg',
      description: product.description || '',
      inStock: product.inStock !== false,
      isBestseller: product.isBestseller || product.bestSeller || false,
      isFeatured: product.isFeatured || false,
      isNew: product.isNew || product.newArrival || false,
      hasNameInput: opts.hasNameInput !== false,
      nameLabel: opts.nameLabel || 'Custom Name / Initials',
      hasColorSelect: opts.hasColorSelect || false,
      colorLabel: opts.colorLabel || 'Color Finish Choice',
      colorsText: opts.colors ? opts.colors.join(', ') : 'Gold, Rose Gold',
      hasPhotoUpload: opts.hasPhotoUpload || false
    });
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const colorsArray = productForm.colorsText
      ? productForm.colorsText.split(',').map(s => s.trim()).filter(Boolean)
      : ['Gold', 'Silver'];

    const customizationOptions = {
      hasNameInput: productForm.hasNameInput,
      nameLabel: productForm.nameLabel,
      hasColorSelect: productForm.hasColorSelect,
      colorLabel: productForm.colorLabel,
      colors: colorsArray,
      hasPhotoUpload: productForm.hasPhotoUpload
    };

    const payload = {
      name: productForm.name,
      category: productForm.category,
      price: Number(productForm.price),
      originalPrice: productForm.originalPrice ? Number(productForm.originalPrice) : Number(productForm.price) * 1.5,
      image: productForm.image,
      description: productForm.description,
      inStock: productForm.inStock,
      isBestseller: productForm.isBestseller,
      isFeatured: productForm.isFeatured,
      isNew: productForm.isNew,
      customizationOptions
    };

    if (editingProduct) {
      await dataService.updateProduct(editingProduct.id, payload);
    } else {
      await dataService.addProduct(payload);
    }

    setIsProductModalOpen(false);
    loadData();
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      await dataService.deleteProduct(id);
      loadData();
    }
  };

  const handleToggleStock = async (product) => {
    await dataService.updateProduct(product.id, { inStock: !product.inStock });
    loadData();
  };

  const handleToggleBestseller = async (product) => {
    await dataService.updateProduct(product.id, { isBestseller: !product.isBestseller });
    loadData();
  };

  // Order Actions
  const handleUpdateOrderStatus = async (orderId, status) => {
    await dataService.updateOrderStatus(orderId, status);
    loadData();
  };

  const handleCreateTestOrder = async () => {
    const testOrder = {
      customerName: "Priya Sharma",
      customerEmail: "priya@gmail.com",
      customerPhone: "+91 98765 43210",
      shippingAddress: "Flat 4B, Emerald Heights, Bagalur Road",
      city: "Hosur",
      pincode: "635109",
      paymentMethod: "WhatsApp / COD",
      totalAmount: 1048,
      notes: "Please pack with extra gift ribbon and personalized card",
      items: [
        {
          id: "p1",
          name: "Customized Gold Charm Bracelet with Name Lettering",
          price: 699,
          quantity: 1,
          customName: "PRIYA",
          selectedColor: "18K Gold Plated"
        },
        {
          id: "p2",
          name: "Real Preserved Floral Heart Resin Keychain",
          price: 349,
          quantity: 1,
          customName: "P & R",
          selectedColor: "Pastel Pink"
        }
      ]
    };

    await dataService.createOrder(testOrder);
    alert('Test Demo Order created & synced successfully!');
    loadData();
  };

  // Category Actions
  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCatName) return;
    const slug = newCatSlug || newCatName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const newCat = {
      id: newCatName.toUpperCase(),
      name: newCatName,
      slug,
      count: 'New Collection',
      icon: 'Sparkles'
    };
    setCategories([...categories, newCat]);
    setNewCatName('');
    setNewCatSlug('');
    setIsCategoryModalOpen(false);
  };

  // Save Settings
  const handleSaveSettings = async (e) => {
    e.preventDefault();
    await dataService.saveSettings(settings);
    alert('Store settings saved successfully!');
    loadData();
  };

  // Calculation Metrics
  const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);
  const pendingOrdersCount = orders.filter(o => o.status === 'Pending').length;

  // Filtered Lists
  const normalizedQuery = (searchQuery || '').toLowerCase();

  const filteredProducts = products.filter(p => {
    const prodName = String(p?.name || '').toLowerCase();
    const prodCategory = String(p?.category || '').toLowerCase();
    const matchesSearch = prodName.includes(normalizedQuery) || prodCategory.includes(normalizedQuery);
    
    if (productCategoryFilter === 'ALL') return matchesSearch;
    return matchesSearch && prodCategory === productCategoryFilter.toLowerCase();
  });

  const filteredOrders = orders.filter(o => {
    const orderId = String(o?.id || '').toLowerCase();
    const custName = String(o?.customerName || '').toLowerCase();
    const custPhone = String(o?.customerPhone || '');
    const matchesSearch = orderId.includes(normalizedQuery) ||
      custName.includes(normalizedQuery) ||
      custPhone.includes(searchQuery || '');
    
    if (orderStatusFilter === 'ALL') return matchesSearch;
    return matchesSearch && o?.status === orderStatusFilter;
  });

  // Email / Username + Password Login View
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-16 bg-[#0F0D0C] text-white font-sans">
        <div className="w-full max-w-md bg-[#1C1917] border border-[#D4AF37]/40 rounded-2xl p-8 shadow-2xl backdrop-blur-md">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-[#D4AF37]/10 border border-[#D4AF37]/40 rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden p-2">
              <img src="/images/logo.png" alt="Gowtrimo Classic Logo" className="w-full h-full object-contain" />
            </div>
            <h1 className="text-2xl font-serif text-[#D4AF37] font-bold">GOWTRIMO CLASSIC ADMIN</h1>
            <p className="text-xs text-stone-400 mt-1">Hosur • Store Management Portal</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {loginError && (
              <div className="p-3.5 bg-red-950/90 border border-red-500/50 text-red-300 text-xs rounded-xl font-medium text-center shadow-lg">
                {loginError}
              </div>
            )}

            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-300 mb-1.5 font-semibold">
                Username or Email
              </label>
              <input
                type="text"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                placeholder="Enter Username or Email"
                className="w-full px-4 py-3 bg-[#0F0D0C] border border-stone-700 rounded-xl text-white text-sm focus:border-[#D4AF37] outline-none transition"
                autoFocus
                required
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-300 mb-1.5 font-semibold">
                Password
              </label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter Password"
                className="w-full px-4 py-3 bg-[#0F0D0C] border border-stone-700 rounded-xl text-white text-sm focus:border-[#D4AF37] outline-none transition"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-3.5 bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#0F0D0C] font-bold text-sm rounded-xl hover:brightness-110 transition cursor-pointer shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isLoggingIn ? 'Authenticating...' : 'Sign In to Dashboard'}
            </button>
          </form>

       
        </div>
      </div>
    );
  }

  const supabaseActive = isSupabaseConfigured();

  return (
    <div className="min-h-screen bg-[#0F0D0C] text-stone-100 font-sans pb-16">
      {/* Top Header Navigation */}
      <header className="sticky top-0 z-40 bg-[#1C1917]/95 border-b border-[#D4AF37]/20 backdrop-blur-md px-4 lg:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src="/images/logo.png" alt="Gowtrimo Classic Logo" className="w-10 h-10 object-contain" />
            <div>
              <h1 className="font-serif text-lg font-bold text-[#D4AF37]">GOWTRIMO CLASSIC ADMIN</h1>
              <p className="text-xs text-stone-400">Hosur, TN • E-Commerce & Custom Gifts Manager</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={loadData}
              className="px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
              title="Refresh All Data"
            >
              <RefreshCw className="w-3.5 h-3.5 text-[#D4AF37]" /> Refresh
            </button>

            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
            >
              <Eye className="w-3.5 h-3.5 text-blue-400" /> View Website
            </a>

            <div className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 border ${
              supabaseActive 
                ? 'bg-emerald-950/60 text-emerald-400 border-emerald-500/30' 
                : 'bg-amber-950/60 text-amber-400 border-amber-500/30'
            }`}>
              <Database className="w-3.5 h-3.5" />
              {supabaseActive ? 'Supabase Live Sync' : 'Local Dynamic Mode'}
            </div>

            <button
              onClick={handleLogout}
              className="px-3 py-1.5 text-xs text-stone-300 hover:text-white bg-stone-800 hover:bg-stone-700 rounded-lg transition cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-6">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 border-b border-stone-800 no-scrollbar mb-8">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-5 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 transition whitespace-nowrap cursor-pointer ${
              activeTab === 'dashboard'
                ? 'bg-[#D4AF37] text-[#0F0D0C] shadow-lg shadow-[#D4AF37]/20 font-semibold'
                : 'bg-[#1C1917] text-stone-400 hover:text-stone-100 hover:bg-stone-800'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard Overview
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`px-5 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 transition whitespace-nowrap cursor-pointer ${
              activeTab === 'products'
                ? 'bg-[#D4AF37] text-[#0F0D0C] shadow-lg shadow-[#D4AF37]/20 font-semibold'
                : 'bg-[#1C1917] text-stone-400 hover:text-stone-100 hover:bg-stone-800'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            Products ({products.length})
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`px-5 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 transition whitespace-nowrap cursor-pointer relative ${
              activeTab === 'orders'
                ? 'bg-[#D4AF37] text-[#0F0D0C] shadow-lg shadow-[#D4AF37]/20 font-semibold'
                : 'bg-[#1C1917] text-stone-400 hover:text-stone-100 hover:bg-stone-800'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            Customer Orders ({orders.length})
            {pendingOrdersCount > 0 && (
              <span className="w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center font-bold">
                {pendingOrdersCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('categories')}
            className={`px-5 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 transition whitespace-nowrap cursor-pointer ${
              activeTab === 'categories'
                ? 'bg-[#D4AF37] text-[#0F0D0C] shadow-lg shadow-[#D4AF37]/20 font-semibold'
                : 'bg-[#1C1917] text-stone-400 hover:text-stone-100 hover:bg-stone-800'
            }`}
          >
            <Layers className="w-4 h-4" />
            Categories ({categories.length})
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`px-5 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 transition whitespace-nowrap cursor-pointer ${
              activeTab === 'settings'
                ? 'bg-[#D4AF37] text-[#0F0D0C] shadow-lg shadow-[#D4AF37]/20 font-semibold'
                : 'bg-[#1C1917] text-stone-400 hover:text-stone-100 hover:bg-stone-800'
            }`}
          >
            <Settings className="w-4 h-4" />
            Settings &amp; Supabase
          </button>
        </div>

        {/* TAB 1: DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Overview Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#1C1917] border border-stone-800 rounded-2xl p-6 shadow-xl">
                <p className="text-xs uppercase tracking-wider text-stone-400 mb-1 font-medium">Total Orders Received</p>
                <div className="flex items-center justify-between">
                  <h3 className="text-3xl font-serif font-bold text-white">{orders.length}</h3>
                  <div className="p-3 bg-amber-500/10 text-[#D4AF37] rounded-xl">
                    <ShoppingCart className="w-6 h-6" />
                  </div>
                </div>
              </div>

              <div className="bg-[#1C1917] border border-stone-800 rounded-2xl p-6 shadow-xl">
                <p className="text-xs uppercase tracking-wider text-stone-400 mb-1 font-medium">Total Store Revenue</p>
                <div className="flex items-center justify-between">
                  <h3 className="text-3xl font-serif font-bold text-[#D4AF37]">₹{totalRevenue.toLocaleString()}</h3>
                  <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
                    <Sparkles className="w-6 h-6" />
                  </div>
                </div>
              </div>

              <div className="bg-[#1C1917] border border-stone-800 rounded-2xl p-6 shadow-xl">
                <p className="text-xs uppercase tracking-wider text-stone-400 mb-1 font-medium">Pending Processing</p>
                <div className="flex items-center justify-between">
                  <h3 className="text-3xl font-serif font-bold text-amber-400">{pendingOrdersCount}</h3>
                  <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl">
                    <Clock className="w-6 h-6" />
                  </div>
                </div>
              </div>

              <div className="bg-[#1C1917] border border-stone-800 rounded-2xl p-6 shadow-xl">
                <p className="text-xs uppercase tracking-wider text-stone-400 mb-1 font-medium">Active Customized Items</p>
                <div className="flex items-center justify-between">
                  <h3 className="text-3xl font-serif font-bold text-white">{products.length}</h3>
                  <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Banner */}
            <div className="bg-gradient-to-r from-[#4A0E17] to-[#1C1917] border border-[#D4AF37]/40 rounded-2xl p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#D4AF37]">Manage Customized Products &amp; WhatsApp Orders</h3>
                <p className="text-xs text-stone-300 mt-1">Add new resin art designs, gold bracelets, or update pricing anytime.</p>
              </div>
              <button
                onClick={handleOpenNewProduct}
                className="px-5 py-3 bg-[#D4AF37] text-[#0F0D0C] font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-[#E6C875] transition cursor-pointer whitespace-nowrap shadow-md"
              >
                + Add New Custom Product
              </button>
            </div>

            {/* Recent Orders Section */}
            <div className="bg-[#1C1917] border border-stone-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#D4AF37]">Recent Customer Orders</h3>
                  <p className="text-xs text-stone-400">Latest e-commerce &amp; WhatsApp orders received</p>
                </div>
                <button
                  onClick={() => setActiveTab('orders')}
                  className="text-xs text-[#D4AF37] hover:underline flex items-center gap-1 cursor-pointer font-semibold"
                >
                  View All Orders <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {orders.length === 0 ? (
                <div className="text-center py-12 text-stone-500 text-sm">
                  No customer orders received yet. Place a test order from the shop!
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-stone-300">
                    <thead className="bg-[#0F0D0C] text-xs uppercase tracking-wider text-stone-400">
                      <tr>
                        <th className="px-4 py-3 rounded-l-lg">Order ID</th>
                        <th className="px-4 py-3">Customer</th>
                        <th className="px-4 py-3">Phone</th>
                        <th className="px-4 py-3">Amount</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 rounded-r-lg">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-800/60">
                      {orders.slice(0, 5).map(o => (
                        <tr key={o.id} className="hover:bg-stone-800/40">
                          <td className="px-4 py-3.5 font-mono font-medium text-[#D4AF37]">{o.id}</td>
                          <td className="px-4 py-3.5 font-medium text-white">{o.customerName}</td>
                          <td className="px-4 py-3.5 text-stone-400">{o.customerPhone}</td>
                          <td className="px-4 py-3.5 font-semibold text-white">₹{o.totalAmount}</td>
                          <td className="px-4 py-3.5">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                              o.status === 'Delivered' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' :
                              o.status === 'Shipped' ? 'bg-blue-950 text-blue-400 border border-blue-500/30' :
                              'bg-amber-950 text-amber-400 border border-amber-500/30'
                            }`}>
                              {o.status}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-xs text-stone-400">
                            {new Date(o.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCTS MANAGEMENT */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3 flex-grow max-w-xl">
                <div className="relative flex-grow">
                  <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-[#1C1917] border border-stone-800 rounded-xl text-sm text-stone-200 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <select
                  value={productCategoryFilter}
                  onChange={(e) => setProductCategoryFilter(e.target.value)}
                  className="bg-[#1C1917] border border-stone-800 rounded-xl px-3 py-2.5 text-xs text-stone-200 outline-none focus:border-[#D4AF37]"
                >
                  <option value="ALL">All Categories</option>
                  <option value="BRACELETS">Bracelets</option>
                  <option value="RESIN ART">Resin Art</option>
                  <option value="FRAMES">Frames</option>
                  <option value="BANGLES">Bangles</option>
                  <option value="ACCESSORIES">Accessories</option>
                </select>
              </div>

              <button
                onClick={handleOpenNewProduct}
                className="px-5 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#0F0D0C] font-bold text-sm rounded-xl hover:brightness-110 flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <Plus className="w-4 h-4" /> Add Customized Product
              </button>
            </div>

            {/* Products Table */}
            <div className="bg-[#1C1917] border border-stone-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-stone-300">
                  <thead className="bg-[#0F0D0C] text-xs uppercase tracking-wider text-stone-400">
                    <tr>
                      <th className="px-4 py-3.5">Product Title</th>
                      <th className="px-4 py-3.5">Category</th>
                      <th className="px-4 py-3.5">Price</th>
                      <th className="px-4 py-3.5">Customization Options</th>
                      <th className="px-4 py-3.5">Stock Status</th>
                      <th className="px-4 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-800/60">
                    {filteredProducts.map(p => (
                      <tr key={p.id} className="hover:bg-stone-800/40 transition">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={p.image}
                              alt={p.name}
                              className="w-12 h-12 object-cover rounded-lg border border-stone-700 bg-stone-900"
                            />
                            <div>
                              <p className="font-semibold text-white line-clamp-1">{p.name}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <button
                                  onClick={() => handleToggleBestseller(p)}
                                  className={`text-[10px] px-2 py-0.5 rounded font-medium cursor-pointer border ${
                                    p.isBestseller
                                      ? 'bg-amber-500/20 text-[#D4AF37] border-amber-500/40'
                                      : 'bg-stone-800 text-stone-500 border-stone-700'
                                  }`}
                                >
                                  {p.isBestseller ? '★ Bestseller' : '+ Set Bestseller'}
                                </button>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <span className="px-2.5 py-1 bg-stone-800 border border-stone-700 rounded-md text-xs text-stone-300 font-medium">
                            {p.category}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <p className="font-bold text-[#D4AF37]">₹{p.price}</p>
                          {p.originalPrice && <p className="text-xs text-stone-500 line-through">₹{p.originalPrice}</p>}
                        </td>
                        <td className="px-4 py-4 text-xs text-stone-400">
                          {p.customizationOptions?.hasNameInput ? '✨ Custom Name ' : ''}
                          {p.customizationOptions?.hasColorSelect ? '🎨 Color ' : ''}
                          {p.customizationOptions?.hasPhotoUpload ? '📸 Photo Note' : ''}
                        </td>
                        <td className="px-4 py-4">
                          <button
                            onClick={() => handleToggleStock(p)}
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer border ${
                              p.inStock
                                ? 'bg-emerald-950 text-emerald-400 border-emerald-500/30'
                                : 'bg-red-950 text-red-400 border-red-500/30'
                            }`}
                          >
                            {p.inStock ? 'In Stock' : 'Out of Stock'}
                          </button>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleEditProduct(p)}
                              className="p-2 text-stone-400 hover:text-white bg-stone-800 hover:bg-stone-700 rounded-lg transition cursor-pointer"
                              title="Edit Product"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p.id)}
                              className="p-2 text-red-400 hover:text-red-300 bg-red-950/40 hover:bg-red-900/60 rounded-lg transition cursor-pointer"
                              title="Delete Product"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ORDERS MANAGEMENT */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            {/* Order Status Filters & Quick Action */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
                {['ALL', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(st => (
                  <button
                    key={st}
                    onClick={() => setOrderStatusFilter(st)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition ${
                      orderStatusFilter === st
                        ? 'bg-[#D4AF37] text-[#0F0D0C]'
                        : 'bg-[#1C1917] text-stone-400 hover:text-white'
                    }`}
                  >
                    {st === 'ALL' ? 'All Orders' : st}
                  </button>
                ))}
              </div>

              <button
                onClick={handleCreateTestOrder}
                className="px-4 py-2 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl transition cursor-pointer shrink-0 flex items-center justify-center gap-1.5 shadow"
              >
                <Plus className="w-4 h-4" /> Create Demo Test Order
              </button>
            </div>

            {/* Orders Table */}
            <div className="bg-[#1C1917] border border-stone-800 rounded-2xl overflow-hidden shadow-xl">
              {filteredOrders.length === 0 ? (
                <div className="text-center py-16 px-4 space-y-4">
                  <div className="w-12 h-12 bg-amber-500/10 text-[#D4AF37] rounded-full flex items-center justify-center mx-auto">
                    <ShoppingCart className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">No Customer Orders Found</h4>
                    <p className="text-xs text-stone-400 mt-1 max-w-sm mx-auto">
                      Orders placed on the website or via WhatsApp will appear here automatically. You can also generate a demo order to test live sync!
                    </p>
                  </div>
                  <button
                    onClick={handleCreateTestOrder}
                    className="px-5 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#0F0D0C] font-bold text-xs rounded-xl hover:brightness-110 transition cursor-pointer shadow-lg inline-flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> Generate Demo Test Order
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-stone-300">
                    <thead className="bg-[#0F0D0C] text-xs uppercase tracking-wider text-stone-400">
                      <tr>
                        <th className="px-4 py-3.5">Order ID &amp; Date</th>
                        <th className="px-4 py-3.5">Customer &amp; Address</th>
                        <th className="px-4 py-3.5">Items &amp; Customization</th>
                        <th className="px-4 py-3.5">Total Amount</th>
                        <th className="px-4 py-3.5">Status</th>
                        <th className="px-4 py-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-800/60">
                      {filteredOrders.map(o => (
                        <tr key={o.id} className="hover:bg-stone-800/40 transition">
                          <td className="px-4 py-4 align-top">
                            <p className="font-mono font-bold text-[#D4AF37] text-sm">{o.id}</p>
                            <p className="text-xs text-stone-400 mt-1">
                              {o.createdAt ? new Date(o.createdAt).toLocaleString() : '—'}
                            </p>
                            <span className="inline-block mt-1 text-[11px] bg-stone-800 px-2 py-0.5 rounded text-stone-300 font-medium">
                              {o.paymentMethod}
                            </span>
                          </td>

                          <td className="px-4 py-4 align-top">
                            <p className="font-bold text-white">{o.customerName}</p>
                            <p className="text-xs text-amber-400 font-medium mt-0.5">{o.customerPhone}</p>
                            <p className="text-xs text-stone-400 mt-1">{o.shippingAddress}, {o.city} - {o.pincode}</p>
                          </td>

                          <td className="px-4 py-4 align-top">
                            <div className="space-y-2">
                              {(Array.isArray(o.items) ? o.items : []).map((item, idx) => (
                                <div key={idx} className="bg-[#0F0D0C] p-2.5 rounded-lg border border-stone-800">
                                  <div className="flex items-center justify-between text-xs font-semibold text-white">
                                    <span>{item?.name || 'Custom Item'} x{Number(item?.quantity) || 1}</span>
                                    <span className="text-[#D4AF37]">₹{(Number(item?.price) || 0) * (Number(item?.quantity) || 1)}</span>
                                  </div>
                                  {item?.customName && (
                                    <p className="text-[11px] text-amber-300 mt-1 font-medium">
                                      ✨ Custom Text: "{item.customName}"
                                    </p>
                                  )}
                                  {item?.selectedColor && (
                                    <p className="text-[11px] text-stone-400 mt-0.5">
                                      🎨 Color: {item.selectedColor}
                                    </p>
                                  )}
                                  {item?.photoNote && (
                                    <p className="text-[11px] text-blue-300 mt-0.5">
                                      📸 Photo Note: {item.photoNote}
                                    </p>
                                  )}
                                </div>
                              ))}
                            </div>
                          </td>

                          <td className="px-4 py-4 align-top">
                            <p className="text-lg font-bold text-[#D4AF37]">₹{o.totalAmount}</p>
                          </td>

                          <td className="px-4 py-4 align-top">
                            <select
                              value={o.status}
                              onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                              className="bg-[#0F0D0C] border border-stone-700 text-xs rounded-lg px-2.5 py-1.5 text-stone-200 outline-none focus:border-[#D4AF37] font-medium"
                            >
                              <option value="Pending">Pending</option>
                              <option value="Processing">Processing</option>
                              <option value="Shipped">Shipped</option>
                              <option value="Delivered">Delivered</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </td>

                          <td className="px-4 py-4 align-top text-right">
                            <button
                              onClick={() => {
                                const msg = `Hello ${o.customerName || 'Customer'}! Your Gowtrimo Classic order ${o.id} status is now: *${o.status}*. Thank you for choosing Gowtrimo Classic!`;
                                const phone = String(o.customerPhone || '').replace(/[^0-9]/g, '');
                                window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank');
                              }}
                              className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg text-xs font-semibold flex items-center gap-1 ml-auto cursor-pointer shadow"
                            >
                              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Customer
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: CATEGORIES MANAGEMENT */}
        {activeTab === 'categories' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-[#D4AF37]">Product Categories</h3>
              <button
                onClick={() => setIsCategoryModalOpen(true)}
                className="px-4 py-2 bg-[#D4AF37] text-[#0F0D0C] font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-[#E6C875] flex items-center gap-1 cursor-pointer shadow"
              >
                <Plus className="w-4 h-4" /> Add Category
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {categories.map(c => (
                <div key={c.id} className="bg-[#1C1917] border border-stone-800 rounded-2xl p-5 shadow-xl flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-white text-base">{c.name}</h4>
                    <p className="text-xs text-stone-400 mt-0.5">ID: {c.id} • Slug: {c.slug}</p>
                    <span className="text-[11px] bg-stone-800 text-[#D4AF37] px-2 py-0.5 rounded mt-2 inline-block font-medium">
                      {c.count}
                    </span>
                  </div>
                  <div className="w-10 h-10 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-xl flex items-center justify-center text-[#D4AF37]">
                    <Sparkles className="w-5 h-5" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: STORE SETTINGS & SUPABASE CONFIG */}
        {activeTab === 'settings' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Supabase Connection Configuration */}
     
            <div className="bg-[#1C1917] border border-stone-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-xl flex items-center justify-center text-[#D4AF37]">
                  <Settings className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-white">Store Branding &amp; WhatsApp</h3>
                  <p className="text-xs text-stone-400">Manage public contact details &amp; WhatsApp numbers</p>
                </div>
              </div>

              <form onSubmit={handleSaveSettings} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                    Store Brand Name
                  </label>
                  <input
                    type="text"
                    value={settings.brandName || ''}
                    onChange={(e) => setSettings({ ...settings, brandName: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#0F0D0C] border border-stone-700 rounded-xl text-sm text-stone-100 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                    Primary WhatsApp Order Number (e.g. 917639293554)
                  </label>
                  <input
                    type="text"
                    value={settings.whatsappNumber || ''}
                    onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#0F0D0C] border border-stone-700 rounded-xl text-sm text-stone-100 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                    Contact Phone Number
                  </label>
                  <input
                    type="text"
                    value={settings.phone || ''}
                    onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#0F0D0C] border border-stone-700 rounded-xl text-sm text-stone-100 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                    Store Studio Address
                  </label>
                  <input
                    type="text"
                    value={settings.address || ''}
                    onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#0F0D0C] border border-stone-700 rounded-xl text-sm text-stone-100 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#0F0D0C] font-bold text-sm rounded-xl hover:brightness-110 transition cursor-pointer"
                  >
                    Save Store Settings
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* ADD / EDIT PRODUCT MODAL */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="bg-[#1C1917] border border-[#D4AF37]/30 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 shadow-2xl text-stone-100 my-8">
            <div className="flex items-center justify-between pb-4 border-b border-stone-800">
              <h3 className="font-serif text-lg font-bold text-[#D4AF37]">
                {editingProduct ? 'Edit Customized Product' : 'Add New Customized Product'}
              </h3>
              <button
                onClick={() => setIsProductModalOpen(false)}
                className="text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 pt-4">
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">Product Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Customized Gold Charm Bracelet"
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#0F0D0C] border border-stone-700 rounded-lg text-sm outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">Category</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#0F0D0C] border border-stone-700 rounded-lg text-sm outline-none focus:border-[#D4AF37]"
                  >
                    <option value="BRACELETS">Custom Bracelets</option>
                    <option value="RESIN ART">Resin Art &amp; Decor</option>
                    <option value="FRAMES">Custom Frames</option>
                    <option value="BANGLES">Handcrafted Bangles</option>
                    <option value="ACCESSORIES">Custom Accessories</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    required
                    placeholder="699"
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#0F0D0C] border border-stone-700 rounded-lg text-sm outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              {/* Product Image File Upload (Target Bucket: classic_images) */}
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1.5">
                  Product Main Image (Upload to <span className="text-[#D4AF37] font-mono font-bold">classic_images</span>)
                </label>
                
                <div className="bg-[#0F0D0C] p-4 rounded-xl border border-dashed border-stone-700 hover:border-[#D4AF37]/60 transition">
                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    {/* Image Preview Box */}
                    <div className="w-24 h-24 bg-stone-900 border border-stone-700 rounded-xl overflow-hidden flex items-center justify-center shrink-0 shadow-inner">
                      {productForm.image ? (
                        <img src={productForm.image} alt="Product Preview" className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-[11px] text-stone-500 text-center px-2">No Image Uploaded</span>
                      )}
                    </div>

                    <div className="flex-1 text-center sm:text-left space-y-2.5 w-full">
                      <div>
                        <p className="text-xs font-bold text-stone-200">Select Image File from Device</p>
                        <p className="text-[11px] text-stone-400">Supports JPG, PNG, WEBP. Uploads directly to Supabase storage bucket.</p>
                      </div>

                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                        <label className="px-4 py-2 bg-[#D4AF37] hover:bg-[#b8972e] text-[#0F0D0C] font-bold text-xs rounded-lg cursor-pointer transition shadow-md inline-flex items-center gap-2">
                          <Upload className="w-4 h-4" />
                          <span>{uploadingImage ? 'Uploading Image...' : (productForm.image ? 'Change Uploaded Image' : 'Upload Image File')}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageFileUpload}
                            disabled={uploadingImage}
                            className="hidden"
                          />
                        </label>

                        {productForm.image && (
                          <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/70 border border-emerald-500/30 px-2.5 py-1 rounded-md flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" /> Ready for Product
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">Description</label>
                <textarea
                  rows="3"
                  placeholder="Enter detailed description of materials and customization details..."
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#0F0D0C] border border-stone-700 rounded-lg text-sm outline-none focus:border-[#D4AF37]"
                ></textarea>
              </div>

              {/* Customization Options Box */}
              <div className="bg-[#0F0D0C] p-4 rounded-xl border border-[#D4AF37]/30 space-y-3">
                <p className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Product Customization Fields</p>
                
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="hasNameInput"
                    checked={productForm.hasNameInput}
                    onChange={(e) => setProductForm({ ...productForm, hasNameInput: e.target.checked })}
                    className="rounded accent-[#D4AF37]"
                  />
                  <label htmlFor="hasNameInput" className="text-xs text-stone-200">Requires Custom Name / Text Input</label>
                </div>

                {productForm.hasNameInput && (
                  <input
                    type="text"
                    placeholder="Custom Text Label (e.g. Enter Name to Engrave)"
                    value={productForm.nameLabel}
                    onChange={(e) => setProductForm({ ...productForm, nameLabel: e.target.value })}
                    className="w-full px-3 py-1.5 bg-[#1C1917] border border-stone-700 rounded text-xs outline-none focus:border-[#D4AF37]"
                  />
                )}

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="hasColorSelect"
                    checked={productForm.hasColorSelect}
                    onChange={(e) => setProductForm({ ...productForm, hasColorSelect: e.target.checked })}
                    className="rounded accent-[#D4AF37]"
                  />
                  <label htmlFor="hasColorSelect" className="text-xs text-stone-200">Includes Color / Finish Selection</label>
                </div>

                {productForm.hasColorSelect && (
                  <input
                    type="text"
                    placeholder="Comma separated colors (e.g. Gold, Rose Gold, Silver)"
                    value={productForm.colorsText}
                    onChange={(e) => setProductForm({ ...productForm, colorsText: e.target.value })}
                    className="w-full px-3 py-1.5 bg-[#1C1917] border border-stone-700 rounded text-xs outline-none focus:border-[#D4AF37]"
                  />
                )}

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="hasPhotoUpload"
                    checked={productForm.hasPhotoUpload}
                    onChange={(e) => setProductForm({ ...productForm, hasPhotoUpload: e.target.checked })}
                    className="rounded accent-[#D4AF37]"
                  />
                  <label htmlFor="hasPhotoUpload" className="text-xs text-stone-200">Allows Photo Reference for Frames / Keepsakes</label>
                </div>
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap gap-4 pt-2">
                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.inStock}
                    onChange={(e) => setProductForm({ ...productForm, inStock: e.target.checked })}
                    className="accent-[#D4AF37]"
                  />
                  In Stock
                </label>

                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.isBestseller}
                    onChange={(e) => setProductForm({ ...productForm, isBestseller: e.target.checked })}
                    className="accent-[#D4AF37]"
                  />
                  Bestseller Tag
                </label>

                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.isFeatured}
                    onChange={(e) => setProductForm({ ...productForm, isFeatured: e.target.checked })}
                    className="accent-[#D4AF37]"
                  />
                  Feature on Homepage
                </label>
              </div>

              <div className="pt-4 border-t border-stone-800 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-4 py-2 bg-stone-800 text-stone-300 text-xs font-semibold rounded-lg hover:bg-stone-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#0F0D0C] text-xs font-bold rounded-lg hover:brightness-110 cursor-pointer"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD CATEGORY MODAL */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#1C1917] border border-[#D4AF37]/30 rounded-2xl w-full max-w-md p-6 shadow-2xl text-stone-100 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-stone-800">
              <h3 className="font-serif text-lg font-bold text-[#D4AF37]">Add New Category</h3>
              <button onClick={() => setIsCategoryModalOpen(false)} className="text-stone-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddCategory} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">Category Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Resin Clock"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#0F0D0C] border border-stone-700 rounded-lg text-sm outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsCategoryModalOpen(false)}
                  className="px-4 py-2 bg-stone-800 text-stone-300 text-xs font-semibold rounded-lg hover:bg-stone-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#D4AF37] text-[#0F0D0C] text-xs font-bold rounded-lg hover:bg-[#E6C875] cursor-pointer"
                >
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
