import React, { useState, useMemo } from 'react';
import { Search, Heart, ShoppingCart, SlidersHorizontal, Plus, Minus, Check, Star, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem, qty: number) => void;
  likedItems: Record<string, boolean>;
  onToggleLike: (id: string) => void;
  cartQuantities: Record<string, number>; // current item counts in cart for quick preview
}

const CATEGORIES = [
  { id: 'all', label: 'ทั้งหมด', icon: '🍽' },
  { id: 'beef', label: 'เบอร์เกอร์เนื้อ', icon: '🥩' },
  { id: 'chicken', label: 'เบอร์เกอร์ไก่', icon: '🍗' },
  { id: 'pork', label: 'เบอร์เกอร์หมู', icon: '🐖' },
  { id: 'fish', label: 'เบอร์เกอร์ปลา', icon: '🐟' },
  { id: 'veggie', label: 'มังสวิรัติ', icon: '🌱' },
  { id: 'sides', label: 'ของทานเล่น', icon: '🍟' },
  { id: 'drinks', label: 'เครื่องดื่ม', icon: '🥤' },
  { id: 'desserts', label: 'ของหวาน', icon: '🍰' },
];

export default function MenuSection({
  onAddToCart,
  likedItems,
  onToggleLike,
  cartQuantities,
}: MenuSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState<'default' | 'priceAsc' | 'priceDesc'>('default');
  const [showOnlyLiked, setShowOnlyLiked] = useState(false);

  // Maintain local quantities for custom counter before adding to cart
  const [localQuantities, setLocalQuantities] = useState<Record<string, number>>({});

  const handleQtyChange = (itemId: string, diff: number) => {
    const currentVal = localQuantities[itemId] || 1;
    const newVal = Math.max(1, currentVal + diff);
    setLocalQuantities((prev) => ({ ...prev, [itemId]: newVal }));
  };

  // Filter and sort logic
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesLiked = !showOnlyLiked || likedItems[item.id];
      return matchesSearch && matchesCategory && matchesLiked;
    }).sort((a, b) => {
      if (sortBy === 'priceAsc') return a.price - b.price;
      if (sortBy === 'priceDesc') return b.price - a.price;
      return 0; // default order
    });
  }, [searchQuery, selectedCategory, sortBy, showOnlyLiked, likedItems]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortBy('default');
    setShowOnlyLiked(false);
  };

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Search, Sort and Filter Bar */}
      <div className="glass-panel rounded-2xl p-4 border border-brand-brown-400/20 shadow-xl flex flex-col md:flex-row gap-4 justify-between items-center">
        {/* Search Input */}
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-brown-300" size={18} />
          <input
            type="text"
            placeholder="ค้นหาเมนูเบอร์เกอร์ ของทานเล่น หรือเครื่องดื่ม..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-brand-brown-950/60 border border-brand-brown-400/30 text-white placeholder-brand-brown-300 text-sm focus:outline-none focus:border-brand-yellow-500 transition-colors"
          />
        </div>

        {/* Sorting and Secondary Filter Toggles */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
          {/* Liked Filter toggle */}
          <button
            onClick={() => setShowOnlyLiked(!showOnlyLiked)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              showOnlyLiked
                ? 'bg-brand-red-600/20 border-brand-red-500 text-brand-red-500'
                : 'bg-brand-brown-900/30 border-brand-brown-400/20 text-brand-brown-100 hover:text-white'
            }`}
          >
            <Heart size={14} className={showOnlyLiked ? 'fill-brand-red-500' : ''} />
            {showOnlyLiked ? 'เมนูที่ถูกใจแล้ว' : 'เฉพาะเมนูถูกใจ'}
          </button>

          {/* Sort selection dropdown */}
          <div className="flex items-center gap-2 bg-brand-brown-900/30 border border-brand-brown-400/20 rounded-xl px-2.5 py-1.5">
            <SlidersHorizontal size={14} className="text-brand-brown-300" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent border-none text-xs text-brand-brown-100 font-semibold focus:outline-none pr-3 cursor-pointer"
            >
              <option value="default" className="bg-brand-brown-900 text-white">เรียงลำดับมาตรฐาน</option>
              <option value="priceAsc" className="bg-brand-brown-900 text-white">ราคา: ต่ำไปสูง ฿</option>
              <option value="priceDesc" className="bg-brand-brown-900 text-white">ราคา: สูงไปต่ำ ฿</option>
            </select>
          </div>
        </div>
      </div>

      {/* Horizontal Category Slider (Mobile responsive scroll) */}
      <div className="w-full overflow-x-auto pb-2 -mx-4 px-4 scrollbar-none flex items-center gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer border ${
              selectedCategory === cat.id
                ? 'bg-brand-yellow-500 border-brand-yellow-400 text-brand-brown-950 shadow-md scale-102 font-extrabold'
                : 'bg-brand-brown-900/40 border-brand-brown-400/10 text-brand-brown-200 hover:text-white hover:border-brand-brown-400/30'
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Active Filter Indicators */}
      {(searchQuery || selectedCategory !== 'all' || showOnlyLiked) && (
        <div className="flex items-center justify-between text-xs text-brand-brown-200 px-1">
          <p>
            พบทั้งหมด <strong className="text-white font-bold">{filteredItems.length}</strong> รายการสำหรับตัวกรองของคุณ
          </p>
          <button
            onClick={handleResetFilters}
            className="text-brand-yellow-400 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <RefreshCw size={12} /> รีเซ็ตตัวกรองทั้งหมด
          </button>
        </div>
      )}

      {/* Product Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredItems.map((item) => {
              const localQty = localQuantities[item.id] || 1;
              const inCartQty = cartQuantities[item.id] || 0;
              const isLiked = likedItems[item.id] || false;

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="glass-panel rounded-2xl overflow-hidden border border-brand-brown-400/15 shadow-lg hover:border-brand-yellow-500/25 group flex flex-col justify-between"
                >
                  {/* Image and Badges */}
                  <div className="relative aspect-4/3 w-full bg-brand-brown-900/60 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />

                    {/* Image Gradient Tint */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-brown-950/40 to-transparent pointer-events-none" />

                    {/* Tag Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
                      {item.isBestseller && (
                        <span className="px-2.5 py-1 rounded bg-brand-red-600 text-white text-[10px] font-black uppercase tracking-wide shadow-md flex items-center gap-1">
                          🔥 ยอดนิยม
                        </span>
                      )}
                      {item.isNew && (
                        <span className="px-2.5 py-1 rounded bg-brand-yellow-500 text-brand-brown-950 text-[10px] font-black uppercase tracking-wide shadow-md">
                          ✨ ใหม่
                        </span>
                      )}
                    </div>

                    {/* Like button (หัวใจ) */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleLike(item.id);
                      }}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center bg-brand-brown-950/65 backdrop-blur text-white hover:bg-brand-red-600/90 hover:text-white border border-white/10 transition-colors shadow-md cursor-pointer group-active:scale-95"
                    >
                      <Heart
                        size={15}
                        className={`${isLiked ? 'fill-brand-red-500 text-brand-red-500' : 'text-white'}`}
                      />
                    </button>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-bold text-base text-white group-hover:text-brand-yellow-400 transition-colors">
                        {item.name}
                      </h4>
                      <p className="text-xs text-brand-brown-200 mt-1 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-brand-brown-400/10 flex items-end justify-between">
                      <div>
                        <span className="text-[10px] text-brand-brown-300 block">ราคาพิเศษ</span>
                        <span className="text-lg font-black text-brand-yellow-400">฿{item.price}</span>
                      </div>

                      {/* Display current quantity inside cart if greater than 0 */}
                      {inCartQty > 0 && (
                        <span className="text-[10px] bg-brand-yellow-500/15 border border-brand-yellow-500/30 px-2 py-0.5 rounded text-brand-yellow-400 font-semibold animate-pulse">
                          ในตะกร้า: {inCartQty} ชิ้น
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions Bar (+ and - quantities, plus Add to Cart button) */}
                  <div className="px-4 pb-4 flex gap-2 items-center justify-between">
                    <div className="flex items-center bg-brand-brown-950/60 border border-brand-brown-400/20 rounded-xl px-2.5 py-1">
                      <button
                        onClick={() => handleQtyChange(item.id, -1)}
                        className="text-brand-brown-100 hover:text-brand-yellow-400 p-1 cursor-pointer transition-colors"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="px-3 text-xs font-bold text-white min-w-[20px] text-center select-none">
                        {localQty}
                      </span>
                      <button
                        onClick={() => handleQtyChange(item.id, 1)}
                        className="text-brand-brown-100 hover:text-brand-yellow-400 p-1 cursor-pointer transition-colors"
                      >
                        <Plus size={13} />
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        onAddToCart(item, localQty);
                        // Reset local quantity count
                        setLocalQuantities((prev) => ({ ...prev, [item.id]: 1 }));
                      }}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-brand-yellow-500 hover:bg-brand-yellow-400 text-brand-brown-950 font-extrabold text-xs sm:text-xs.5 rounded-xl shadow active:scale-95 transition-all cursor-pointer"
                    >
                      <ShoppingCart size={14} />
                      ใส่ตะกร้า
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      ) : (
        /* Empty State */
        <div className="w-full text-center py-16 bg-brand-brown-900/20 rounded-2xl border border-brand-brown-400/5">
          <p className="text-brand-brown-200">ไม่พบเมนูอาหารที่คุณต้องการในขณะนี้</p>
          <button
            onClick={handleResetFilters}
            className="mt-4 px-4 py-2 bg-brand-yellow-500 text-brand-brown-950 rounded-xl text-xs font-bold cursor-pointer"
          >
            ล้างตัวกรองและดูทั้งหมด
          </button>
        </div>
      )}
    </div>
  );
}
