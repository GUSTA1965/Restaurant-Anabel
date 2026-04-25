/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { Header } from './components/Header';
import { CategoryTabs } from './components/CategoryTabs';
import { MenuCard } from './components/MenuCard';
import { PedidoView } from './components/PedidoView';
import { AdminView } from './components/AdminView';
import { Sidebar } from './components/Sidebar';
import { PRODUCTS, CATEGORIES, RESTAURANT_CONFIG } from './constants';
import { Product, CartItem, CategoryID } from './types';
import { ShoppingBag, ArrowLeft, Clock, MapPin, Youtube, Facebook, Instagram, Music2, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Inicialización de estados desde localStorage para estabilidad
  const [view, setView] = useState<'menu' | 'pedido' | 'admin'>(() => {
    const saved = localStorage.getItem('app_view');
    return (saved as 'menu' | 'pedido' | 'admin') || 'menu';
  });
  
  const [activeCategory, setActiveCategory] = useState<CategoryID>(() => {
    const saved = localStorage.getItem('app_category');
    return (saved as CategoryID) || 'fondos';
  });

  const [searchQuery] = useState('');
  
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('app_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Guardar cambios en localStorage
  useEffect(() => {
    localStorage.setItem('app_view', view);
  }, [view]);

  useEffect(() => {
    localStorage.setItem('app_category', activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    localStorage.setItem('app_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesCategory = p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <AnimatePresence mode="wait">
        {view === 'menu' ? (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Header 
              cartCount={cartCount} 
              onCartClick={() => setView('pedido')} 
              onMenuClick={() => setIsSidebarOpen(true)}
            />

            <Sidebar 
              isOpen={isSidebarOpen}
              onClose={() => setIsSidebarOpen(false)}
              onNavigate={(newView) => setView(newView)}
              currentView={view}
            />

            <div 
              style={{ 
                backgroundImage: `url('https://drive.google.com/thumbnail?id=1AKzp4SRzQCSSBQEYrD52bRZVljMaJQev&sz=w1920')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
              className="relative overflow-hidden"
            >
              <div className="bg-white/30 backdrop-blur-[4px]">
                <div className="w-full flex justify-center relative">
                  <img 
                    src="https://lh3.googleusercontent.com/d/1DxhvWBf-9xU_4yBh9zUiHtYJMOHGAQvk" 
                    alt="Banner" 
                    className="w-full h-auto max-w-7xl object-contain shadow-sm [image-rendering:-webkit-optimize-contrast] brightness-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 left-0 w-full max-w-7xl mx-auto px-4 pointer-events-none">
                    <img 
                      src="https://lh3.googleusercontent.com/d/18HcOkZFpy5Vx5WwPQ2zY5IP8X3gRapGf" 
                      alt="Secondary Logo" 
                      className="h-32 w-auto md:h-48 object-contain translate-y-1/2 drop-shadow-md"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 pt-24 pb-12">
                  {/* Hero / Search */}
                  <div className="mb-10 text-center space-y-6">
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <h1 className="text-2xl md:text-4xl font-black tracking-tight mb-2">
                        Sabor que <span className="text-red-600">te enamora</span>
                      </h1>
                      <p className="text-sm text-gray-900 max-w-md mx-auto font-medium">
                        Explora nuestra selección de los mejores platos peruanos, listos para tu mesa.
                      </p>
                    </motion.div>

                    {/* Horario y Dirección */}
                    <div className="flex flex-col items-center gap-3">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-block"
                      >
                        <div className="bg-red-600 text-white py-2 px-6 rounded-2xl shadow-xl border-4 border-red-500/20 transform hover:scale-105 transition-transform">
                          <p className="font-normal text-sm md:text-base uppercase tracking-[0.2em] flex items-center justify-center gap-3">
                            <Clock size={18} className="animate-pulse" />
                            {RESTAURANT_CONFIG.hours}
                          </p>
                        </div>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex items-center gap-2 text-black mt-1"
                      >
                        <MapPin size={16} className="text-red-600" />
                        <span className="text-[10px] md:text-xs font-black uppercase tracking-widest">
                          {RESTAURANT_CONFIG.address}
                        </span>
                      </motion.div>

                      {/* Redes Sociales (2x2 Grid) */}
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="grid grid-cols-2 gap-3 mt-4 w-full px-4"
                      >
                        {[
                          { text: 'YOUTUBE', icon: Youtube },
                          { text: 'FACEBOOK', icon: Facebook },
                          { text: 'INSTAGRAM', icon: Instagram },
                          { text: 'TIKTOK', icon: Music2 }
                        ].map((item, index) => (
                          <div key={index} className="bg-red-600 text-white py-2 px-3 rounded-2xl shadow-xl border-4 border-red-500/20 transform hover:scale-105 transition-transform flex items-center justify-center gap-2">
                            <item.icon size={12} />
                            <p className="font-black text-[9px] md:text-[10px] uppercase tracking-widest text-center">
                              {item.text}
                            </p>
                          </div>
                        ))}
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 }}
                        className="inline-block mt-4"
                      >
                        <div className="bg-red-600 text-white py-2 px-6 rounded-2xl shadow-xl border-4 border-red-500/20 transform hover:scale-105 transition-transform">
                          <p className="font-normal text-sm md:text-base uppercase tracking-[0.2em] flex items-center justify-center gap-3">
                            <Phone size={18} />
                            {RESTAURANT_CONFIG.whatsapp}
                          </p>
                        </div>
                      </motion.div>

                      {/* Rectángulo de 6.5cm x 3.5cm + 35% con Video de YouTube */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 }}
                        className="flex justify-center mt-4"
                      >
                        <div className="w-[332px] aspect-video bg-black rounded-3xl shadow-xl border-4 border-red-500/20 overflow-hidden transform hover:scale-105 transition-transform flex items-center justify-center">
                          <iframe
                            width="100%"
                            height="100%"
                            src="https://www.youtube.com/embed/1hb58fs71nU?autoplay=1&mute=1&loop=1&playlist=1hb58fs71nU"
                            title="YouTube video player"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            className="w-full h-full"
                          ></iframe>
                        </div>
                      </motion.div>
                    </div>

                    <div className="text-center">
                      <h2 className="text-red-600 text-lg md:text-xl font-black tracking-widest uppercase">
                        CATEGORIAS
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <main className="max-w-7xl mx-auto px-4 pb-8">

              {/* Categories */}
              <CategoryTabs
                categories={CATEGORIES}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
              />

              {/* Menu Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                      <MenuCard
                        key={product.id}
                        product={product}
                        onAddToCart={handleAddToCart}
                      />
                    ))
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="col-span-full py-20 text-center"
                    >
                      <div className="text-5xl mb-4">🔍</div>
                      <h3 className="text-xl font-bold text-gray-800">No encontramos lo que buscas</h3>
                      <p className="text-gray-500 mt-2">Intenta con otra categoría o término de búsqueda.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </main>
          </motion.div>
        ) : view === 'pedido' ? (
          <PedidoView
            items={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemove={handleRemoveFromCart}
            onBack={() => setView('menu')}
          />
        ) : (
          <AdminView onBack={() => setView('menu')} />
        )}
      </AnimatePresence>
    </div>
  );
}
