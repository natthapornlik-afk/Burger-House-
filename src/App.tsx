import React, { useState, useEffect } from 'react';
import { ShoppingBag, ArrowRight, Heart, Star, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Components
import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import CartSection from './components/CartSection';
import OrderTracker from './components/OrderTracker';
import ReviewModal from './components/ReviewModal';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';

// Static Data and Types
import { MENU_ITEMS, REVIEWS } from './data';
import { CartItem, MenuItem, Address } from './types';
import logoUrl from './assets/images/burger_house_logo_1783314639804.jpg';

export default function App() {
  // Navigation & View States
  const [activeTab, setActiveTab] = useState<'home' | 'menu' | 'track' | 'about'>('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Core Data States (Persisted locally via localStorage where suitable)
  const [cart, setCart] = useState<CartItem[]>([]);
  const [likedItems, setLikedItems] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('bh_liked');
    return saved ? JSON.parse(saved) : {};
  });
  const [savedAddress, setSavedAddress] = useState<Address | null>(() => {
    const saved = localStorage.getItem('bh_address');
    return saved ? JSON.parse(saved) : null;
  });
  const [activeOrder, setActiveOrder] = useState<any>(() => {
    const saved = localStorage.getItem('bh_active_order');
    return saved ? JSON.parse(saved) : null;
  });

  // Modals & Popups
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [checkoutSuccessDetails, setCheckoutSuccessDetails] = useState<any | null>(null);

  // App initialization loading simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  // Sync liked items to localStorage
  useEffect(() => {
    localStorage.setItem('bh_liked', JSON.stringify(likedItems));
  }, [likedItems]);

  // Sync saved address to localStorage
  const handleSaveAddress = (addr: Address) => {
    setSavedAddress(addr);
    localStorage.setItem('bh_address', JSON.stringify(addr));
  };

  // Cart Management
  const handleAddToCart = (item: MenuItem, qty: number = 1) => {
    setCart((prevCart) => {
      const existing = prevCart.find((i) => i.menuItem.id === item.id);
      if (existing) {
        return prevCart.map((i) =>
          i.menuItem.id === item.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prevCart, { menuItem: item, quantity: qty }];
    });

    // Simple visual toast or highlight
    const el = document.getElementById('floating-add-indicator');
    if (el) {
      el.classList.remove('hidden');
      el.classList.add('flex');
      setTimeout(() => {
        el.classList.remove('flex');
        el.classList.add('hidden');
      }, 1500);
    }
  };

  const handleUpdateCartQty = (itemId: string, qty: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.menuItem.id === itemId) {
            const newQty = item.quantity + qty;
            return { ...item, quantity: Math.max(1, newQty) };
          }
          return item;
        });
    });
  };

  const handleRemoveCartItem = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((i) => i.menuItem.id !== itemId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Toggle Like items
  const handleToggleLike = (id: string) => {
    setLikedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Submit Order / Checkout complete handler
  const handleCheckoutComplete = (orderDetails: any) => {
    // Save to active order state & persistence
    setActiveOrder(orderDetails);
    localStorage.setItem('bh_active_order', JSON.stringify(orderDetails));

    // Clear cart and close cart modal
    setCart([]);
    setIsCartOpen(false);

    // Show success checkout popup
    setCheckoutSuccessDetails(orderDetails);

    // Redirect view to status tracker
    setActiveTab('track');
  };

  // Post-delivery Review submission
  const handleReviewSubmit = (rating: number, comment: string, photo: string | null) => {
    setIsReviewOpen(false);
    
    // Add review locally to simulation
    const newReview = {
      id: Math.random().toString(),
      name: savedAddress?.name || 'ลูกค้าผู้โชคดี',
      rating,
      comment,
      date: new Date().toLocaleDateString('th-TH'),
      avatar: photo || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    };
    REVIEWS.unshift(newReview); // add to top of lists

    // Clear active order tracking
    setActiveOrder(null);
    localStorage.removeItem('bh_active_order');

    alert(`🎉 ขอบคุณสำหรับการให้คะแนนความอร่อย ${rating} ดาว เเละความคิดเห็นอันมีค่าของคุณครับ!`);
  };

  const handleResetActiveOrder = () => {
    if (confirm('คุณต้องการยกเลิกการติดตามออเดอร์นี้หรือไม่?')) {
      setActiveOrder(null);
      localStorage.removeItem('bh_active_order');
      setActiveTab('home');
    }
  };

  // Get menu subsets
  const bestSellers = MENU_ITEMS.filter((item) => item.isBestseller);
  const newArrivals = MENU_ITEMS.filter((item) => item.isNew);

  // Map quantities for quick view
  const cartQuantities = cart.reduce((acc, item) => {
    acc[item.menuItem.id] = item.quantity;
    return acc;
  }, {} as Record<string, number>);

  const cartTotalCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-brand-brown-950 text-white font-sans overflow-x-hidden flex flex-col justify-between selection:bg-brand-red-500 selection:text-white">
      {/* 1. INITIAL WEBSITE OPEN LOADING ANIMATION */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="web-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-[100] bg-brand-brown-950 flex flex-col items-center justify-center p-6 text-center"
          >
            {/* Spinning glowing outer rings */}
            <div className="relative flex items-center justify-center">
              <div className="w-28 h-28 rounded-full border-4 border-brand-yellow-500/10 border-t-brand-yellow-500 border-r-brand-yellow-500 animate-spin" style={{ animationDuration: '1.2s' }} />
              <div className="absolute w-24 h-24 rounded-full border-4 border-brand-red-500/10 border-b-brand-red-500 border-l-brand-red-500 animate-spin" style={{ animationDuration: '1.8s', animationDirection: 'reverse' }} />
              <div className="absolute w-16 h-16 rounded-full overflow-hidden border border-brand-yellow-500 shadow-2xl animate-pulse">
                <img src={logoUrl} alt="Logo" className="w-full h-full object-cover" />
              </div>
            </div>

            <h2 className="font-display font-extrabold text-2xl tracking-wide mt-8 flex items-baseline gap-1 text-white">
              Burger<span className="text-brand-red-500">House</span>
            </h2>
            <div className="mt-3 flex items-center gap-1.5 justify-center text-xs text-brand-yellow-400 font-semibold uppercase tracking-widest bg-brand-yellow-500/10 border border-brand-yellow-500/25 px-4 py-1.5 rounded-full">
              <span className="inline-block w-2 h-2 rounded-full bg-brand-red-500 animate-ping" />
              <span>ปิ้งขนมปังหอมกรุ่น ปรุงสูตรลับโฮมเมด...</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. MAIN HEADER & ROUTING VIEWPORTS */}
      {!isLoading && (
        <>
          <Header
            activeTab={activeTab}
            setActiveTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            cartCount={cartTotalCount}
            hasActiveOrder={activeOrder !== null}
            onOpenCart={() => setIsCartOpen(true)}
          />

          <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full z-10">
            <AnimatePresence mode="wait">
              {activeTab === 'home' && (
                <motion.div
                  key="home-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <Hero
                    onOrderNow={() => setActiveTab('menu')}
                    onSelectBundle={(bundleId) => {
                      setActiveTab('menu');
                      // Add bundle logic if selected
                    }}
                    bestSellers={bestSellers}
                    newArrivals={newArrivals}
                    onAddToCart={handleAddToCart}
                    likedItems={likedItems}
                    onToggleLike={handleToggleLike}
                  />
                </motion.div>
              )}

              {activeTab === 'menu' && (
                <motion.div
                  key="menu-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-center mb-8 max-w-xl mx-auto">
                    <span className="text-xs font-bold text-brand-yellow-500 bg-brand-yellow-500/10 border border-brand-yellow-500/20 px-3.5 py-1 rounded-full uppercase tracking-widest">
                      📋 เมนูความอร่อยของเรา
                    </span>
                    <h2 className="text-3xl font-extrabold font-display text-white mt-3">คัดสรรแต่วัตถุดิบโฮมเมดชั้นเลิศ</h2>
                    <p className="text-xs text-brand-brown-200 mt-2 leading-relaxed">
                      เลือกเบอร์เกอร์ที่คุณชอบ ปรุงรสตามใจ เพิ่มของทานเล่นกรอบๆ เเละเครื่องดื่มซ่าส์เย็นใจเพื่อเซ็ตอิ่มฟินที่บ้าน
                    </p>
                  </div>
                  <MenuSection
                    onAddToCart={handleAddToCart}
                    likedItems={likedItems}
                    onToggleLike={handleToggleLike}
                    cartQuantities={cartQuantities}
                  />
                </motion.div>
              )}

              {activeTab === 'track' && (
                <motion.div
                  key="track-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  {activeOrder ? (
                    <div className="flex flex-col gap-4">
                      <div className="flex justify-between items-center bg-brand-brown-900/30 border border-brand-brown-400/10 p-4 rounded-xl">
                        <span className="text-xs text-brand-brown-200">หากต้องการเริ่มสั่งออเดอร์ใหม่ สามารถยกเลิกออเดอร์ติดตามได้</span>
                        <button
                          onClick={handleResetActiveOrder}
                          className="px-3 py-1 bg-brand-red-600/20 border border-brand-red-500/40 text-brand-red-400 hover:bg-brand-red-600 hover:text-white rounded-lg text-xs font-bold cursor-pointer"
                        >
                          ยกเลิกการติดตาม
                        </button>
                      </div>
                      <OrderTracker
                        orderData={activeOrder}
                        onOrderDelivered={() => setIsReviewOpen(true)}
                      />
                    </div>
                  ) : (
                    /* Empty tracking state */
                    <div className="w-full text-center py-24 bg-brand-brown-900/10 rounded-3xl border border-brand-brown-400/5 shadow-xl flex flex-col items-center justify-center">
                      <span className="text-5xl mb-4">🛵</span>
                      <h3 className="font-bold text-xl text-white">คุณไม่มีคำสั่งซื้อที่อยู่ระหว่างการจัดส่ง</h3>
                      <p className="text-xs text-brand-brown-300 mt-2 max-w-xs leading-relaxed">
                        ลองกดแอดเบอร์เกอร์โฮมเมดฉ่ำๆ ใส่ตะกร้าเเล้วยืนยันการจัดส่งเพื่อใช้งานระบบติดตามสถานะส่งด่วนได้ทันที!
                      </p>
                      <button
                        onClick={() => setActiveTab('menu')}
                        className="mt-6 px-5 py-2.5 bg-brand-yellow-500 hover:bg-brand-yellow-400 text-brand-brown-950 font-bold text-xs rounded-xl shadow cursor-pointer active:scale-95 transition-all"
                      >
                        สั่งอาหารตอนนี้
                      </button>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === 'about' && (
                <motion.div
                  key="about-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <AboutSection />
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          <Footer />
        </>
      )}

      {/* 3. FULL SCREEN CART & CHECKOUT MODAL DRAWER */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
            {/* Backdrop black overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-brand-brown-950"
            />

            {/* Sliding Panel Content */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              className="relative w-full max-w-4xl bg-brand-brown-950 border-l border-brand-brown-400/15 shadow-2xl h-full flex flex-col justify-between overflow-y-auto p-4 sm:p-6"
            >
              <div className="flex justify-between items-center border-b border-brand-brown-400/10 pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="text-brand-yellow-500 animate-bounce" size={20} />
                  <h3 className="font-bold text-lg text-white">ตะกร้าสินค้าเเละชำระเงิน</h3>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-3.5 py-1.5 rounded-lg bg-brand-brown-900 border border-brand-brown-400/10 hover:text-white text-xs text-brand-brown-100 cursor-pointer"
                >
                  ปิดหน้านี้
                </button>
              </div>

              <div className="flex-1 overflow-y-auto pr-1">
                <CartSection
                  cartItems={cart}
                  onUpdateQty={handleUpdateCartQty}
                  onRemoveItem={handleRemoveCartItem}
                  onClearCart={handleClearCart}
                  onCheckoutComplete={handleCheckoutComplete}
                  savedAddress={savedAddress}
                  onSaveAddress={handleSaveAddress}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 4. POST-DELIVERY RATING REVIEW MODAL */}
      <ReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        onSubmitReview={handleReviewSubmit}
      />

      {/* 5. SUCCESS CHECKOUT ORDER POPUP MODAL (CONFIRMATION) */}
      <AnimatePresence>
        {checkoutSuccessDetails && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            {/* Backdrop black overlay */}
            <div className="absolute inset-0 bg-brand-brown-950/80 backdrop-blur-sm" onClick={() => setCheckoutSuccessDetails(null)} />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-md bg-brand-brown-950 border border-brand-brown-400/25 rounded-3xl p-6 text-center shadow-2xl z-10"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto mb-4 border border-emerald-500/20">
                <span className="text-2xl">🎉</span>
              </div>
              <h3 className="font-bold text-xl text-white">ชำระเงินสำเร็จ 🎉</h3>
              <p className="text-xs text-brand-brown-200 mt-2 leading-relaxed">
                สั่งชื้ออาหารสำเร็จเรียบร้อย! ระบบได้รับคำสั่งซื้อและตัดยอดบัตร/พร้อมเพย์ของคุณแล้ว กำลังส่งออเดอร์ไปที่ห้องครัวเดี๋ยวนี้
              </p>

              <div className="my-5 p-4 rounded-2xl bg-brand-brown-900/40 border border-brand-brown-400/5 text-xs text-left flex flex-col gap-2">
                <p className="text-brand-brown-200"><strong>หมายเลขสั่งชื้อ:</strong> <span className="text-white font-mono">{checkoutSuccessDetails.orderId}</span></p>
                <p className="text-brand-brown-200"><strong>ช่องทางชำระ:</strong> <span className="text-white">{checkoutSuccessDetails.paymentMethod}</span></p>
                <p className="text-brand-brown-200"><strong>ยอดเงินสุทธิ:</strong> <span className="text-brand-yellow-400 font-bold">฿{checkoutSuccessDetails.total}</span></p>
              </div>

              <button
                onClick={() => setCheckoutSuccessDetails(null)}
                className="w-full py-3 rounded-xl bg-brand-yellow-500 hover:bg-brand-yellow-400 text-brand-brown-950 font-black text-sm shadow cursor-pointer active:scale-95 transition-all flex items-center justify-center gap-1.5"
              >
                <span>ติดตามการจัดส่งแบบเรียลไทม์</span>
                <ArrowRight size={14} />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 6. FLOATING ADDED TO CART NOTIFIER INDICATOR BADGE */}
      <div
        id="floating-add-indicator"
        className="hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40 items-center gap-2 px-4 py-2.5 rounded-full bg-brand-yellow-500 border border-brand-yellow-400 text-brand-brown-950 text-xs font-black shadow-lg animate-bounce pointer-events-none"
      >
        <Sparkles size={14} className="animate-spin" />
        <span>เพิ่มเมนูอาหารลงตะกร้าแล้วครับ! 🍔</span>
      </div>
    </div>
  );
}
