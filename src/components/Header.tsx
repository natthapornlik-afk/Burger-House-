import React from 'react';
import { ShoppingBag, Phone, MapPin, Clock, Truck, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';
import logoUrl from '../assets/images/burger_house_logo_1783314639804.jpg';

interface HeaderProps {
  activeTab: 'home' | 'menu' | 'track' | 'about';
  setActiveTab: (tab: 'home' | 'menu' | 'track' | 'about') => void;
  cartCount: number;
  hasActiveOrder: boolean;
  onOpenCart: () => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  cartCount,
  hasActiveOrder,
  onOpenCart,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-brand-brown-400/15">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <div 
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-brand-yellow-500 shadow-lg group-hover:scale-105 transition-all">
            <img 
              src={logoUrl} 
              alt="Burger House Logo" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <div className="flex items-baseline gap-1">
              <span className="font-display font-extrabold text-2xl tracking-tight text-white group-hover:text-brand-yellow-400 transition-colors">
                Burger
              </span>
              <span className="font-display font-extrabold text-2xl tracking-tight text-brand-red-500">
                House
              </span>
            </div>
            <p className="text-[9px] text-brand-brown-300 font-medium tracking-widest uppercase">
              โฮมเมดพรีเมียม
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { id: 'home', label: 'หน้าหลัก' },
            { id: 'menu', label: 'เมนูอาหาร' },
            { id: 'track', label: 'ติดตามออเดอร์', isOrderBadge: true },
            { id: 'about', label: 'เกี่ยวกับเรา' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`relative font-medium text-sm transition-all py-1.5 cursor-pointer ${
                activeTab === item.id 
                  ? 'text-brand-yellow-400 font-semibold' 
                  : 'text-brand-brown-100 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-1.5">
                {item.label}
                {item.isOrderBadge && hasActiveOrder && (
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red-500"></span>
                  </span>
                )}
              </span>
              {activeTab === item.id && (
                <motion.div 
                  layoutId="activeNavLine"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-yellow-400" 
                />
              )}
            </button>
          ))}
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-3">
          {/* Header Info (Hours) */}
          <div className="hidden lg:flex flex-col items-end text-right border-r border-brand-brown-400/20 pr-4 mr-1">
            <span className="text-[10px] text-brand-brown-300 flex items-center gap-1">
              <Clock size={11} className="text-brand-yellow-500" /> เปิดทุกวัน 10:00 - 21:00 น.
            </span>
            <span className="text-xs font-bold text-white flex items-center gap-1 mt-0.5">
              <Phone size={12} className="text-brand-red-500 animate-pulse" /> 099-123-4567
            </span>
          </div>

          {/* Quick Track Mobile Float trigger */}
          {hasActiveOrder && (
            <button 
              onClick={() => setActiveTab('track')}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-brand-red-600/90 text-white animate-bounce border border-brand-red-500/30 cursor-pointer shadow-lg"
              title="ติดตามสถานะส่งอาหาร"
            >
              <Truck size={18} />
            </button>
          )}

          {/* Shopping Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-yellow-500 hover:bg-brand-yellow-400 text-brand-brown-950 font-bold text-sm shadow-md active:scale-95 transition-all cursor-pointer"
          >
            <ShoppingBag size={18} />
            <span className="hidden sm:inline">ตะกร้า</span>
            {cartCount > 0 ? (
              <span className="flex items-center justify-center px-2 py-0.5 text-xs rounded-full bg-brand-red-600 text-white font-black min-w-[20px] animate-pulse">
                {cartCount}
              </span>
            ) : (
              <span className="text-xs opacity-60">0</span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation bar at bottom on screens */}
      <div className="md:hidden flex justify-around items-center border-t border-brand-brown-400/10 py-2.5 glass-panel">
        {[
          { id: 'home', label: 'หน้าหลัก', icon: '🏠' },
          { id: 'menu', label: 'เมนูอาหาร', icon: '🍔' },
          { id: 'track', label: 'ติดตาม', icon: '🚚', isOrderBadge: true },
          { id: 'about', label: 'ติดต่อเรา', icon: '📞' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as any)}
            className={`flex flex-col items-center gap-1 text-[11px] font-medium px-3 py-1 rounded-lg transition-colors cursor-pointer ${
              activeTab === item.id ? 'text-brand-yellow-400 font-bold bg-brand-brown-900/40' : 'text-brand-brown-200'
            }`}
          >
            <span className="text-lg relative">
              {item.icon}
              {item.isOrderBadge && hasActiveOrder && (
                <span className="absolute -top-1.5 -right-1.5 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-red-500"></span>
                </span>
              )}
            </span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </header>
  );
}
