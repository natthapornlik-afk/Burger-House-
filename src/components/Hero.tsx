import React, { useState, useEffect } from 'react';
import { ArrowRight, Star, ShoppingCart, Tag, ChevronLeft, ChevronRight, Award, Flame, ThumbsUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { REVIEWS, SPECIAL_BUNDLES } from '../data';
import { MenuItem } from '../types';

interface HeroProps {
  onOrderNow: () => void;
  onSelectBundle: (bundleId: string) => void;
  bestSellers: MenuItem[];
  newArrivals: MenuItem[];
  onAddToCart: (item: MenuItem) => void;
  likedItems: Record<string, boolean>;
  onToggleLike: (id: string) => void;
}

const HERO_SLIDES = [
  {
    title: 'เบอร์เกอร์สดใหม่ฉ่ำนุ่ม ทำเองที่บ้าน',
    subtitle: 'เสิร์ฟร้อนๆ จากเตาถ่านโฮมเมด คัดสรรวัตถุดิบพรีเมียม ชีสเยิ้มเต็มๆ คำ',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=80',
    tagline: '🍔 โฮมเมดแท้ 100%',
    color: 'from-brand-red-700/80 to-brand-brown-950/90',
  },
  {
    title: 'ชุดครอบครัวฟินยกบ้านเพียง ฿699',
    subtitle: 'จัดหนักด้วยเบอร์เกอร์ 4 ชิ้น เฟรนช์ฟรายส์ 4 ที่ และเครื่องดื่มซ่าส์อีก 4 แก้ว คุ้มค่าจุใจ',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=800&auto=format&fit=crop&q=80',
    tagline: '🎉 โปรสุดคุ้มสำหรับปาร์ตี้',
    color: 'from-brand-yellow-600/80 to-brand-brown-950/90',
  },
  {
    title: 'สัมผัสชีสเยิ้มละลายระดับพรีเมียม',
    subtitle: 'ชีสเบอร์เกอร์เนื้อโคขุนเชดด้าชีสหนาพิเศษ ซอสบาร์บีคิวสุดเข้มข้น เข้ากันอย่างสมบูรณ์แบบ',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&auto=format&fit=crop&q=80',
    tagline: '🧀 ดับเบิ้ลชีสคัดสรรพิเศษ',
    color: 'from-brand-brown-700/80 to-brand-brown-950/90',
  },
];

export default function Hero({
  onOrderNow,
  onSelectBundle,
  bestSellers,
  newArrivals,
  onAddToCart,
  likedItems,
  onToggleLike,
}: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <div className="w-full flex flex-col gap-10">
      {/* 1. Slider Main Hero Banner */}
      <div className="relative w-full h-[360px] sm:h-[460px] md:h-[500px] rounded-3xl overflow-hidden border border-brand-brown-400/20 shadow-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Slide Image */}
            <img
              src={HERO_SLIDES[currentSlide].image}
              alt={HERO_SLIDES[currentSlide].title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Visual Tint & Gradient Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-r ${HERO_SLIDES[currentSlide].color} via-brand-brown-950/65 to-brand-brown-950/40`} />

            {/* Slide Content */}
            <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12 md:px-16 max-w-2xl">
              <span className="inline-block self-start px-3 py-1.5 rounded-full bg-brand-yellow-500 text-brand-brown-950 text-xs font-bold mb-4 shadow-md tracking-wide">
                {HERO_SLIDES[currentSlide].tagline}
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight font-display drop-shadow">
                {HERO_SLIDES[currentSlide].title}
              </h1>
              <p className="text-sm sm:text-base text-brand-brown-100 mt-4 leading-relaxed font-light">
                {HERO_SLIDES[currentSlide].subtitle}
              </p>
              <div className="flex items-center gap-4 mt-8">
                <button
                  onClick={onOrderNow}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-red-600 hover:bg-brand-red-500 text-white font-bold text-sm sm:text-base shadow-lg hover:shadow-brand-red-600/30 active:scale-95 transition-all cursor-pointer"
                >
                  <ShoppingCart size={18} />
                  สั่งซื้อตอนนี้
                </button>
                <button
                  onClick={() => {
                    const el = document.getElementById('about-us-section');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/10 font-bold text-sm sm:text-base backdrop-blur active:scale-95 transition-all cursor-pointer"
                >
                  เรียนรู้เพิ่มเติม
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Arrow Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-brand-brown-950/70 border border-brand-brown-400/20 text-white hover:bg-brand-red-600 hover:border-brand-red-500 flex items-center justify-center transition-all cursor-pointer z-20"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-brand-brown-950/70 border border-brand-brown-400/20 text-white hover:bg-brand-red-600 hover:border-brand-red-500 flex items-center justify-center transition-all cursor-pointer z-20"
        >
          <ChevronRight size={20} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                currentSlide === idx ? 'w-6 bg-brand-yellow-500' : 'w-2.5 bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 2. Promo & Discount Cards (Bento-like Promotional Offers Grid!) */}
      <div className="w-full">
        <h3 className="text-xl sm:text-2xl font-bold font-display text-white mb-5 flex items-center gap-2">
          <Tag className="text-brand-yellow-500" size={24} />
          ข้อเสนอสุดพิเศษสำหรับคุณ 🎉
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Offer 1 */}
          <div className="glass-panel rounded-2xl p-5 border-l-4 border-brand-yellow-500 flex flex-col justify-between hover:scale-[1.02] transition-transform">
            <div>
              <span className="text-[10px] font-bold text-brand-yellow-400 uppercase tracking-widest bg-brand-yellow-500/10 px-2 py-0.5 rounded">
                คุ้มสองชั้น
              </span>
              <h4 className="font-bold text-base mt-2">ซื้อเบอร์เกอร์ 2 ชิ้น</h4>
              <p className="text-xs text-brand-brown-200 mt-1">
                รับทันทีส่วนลด <strong className="text-brand-yellow-400">10%</strong> ของเบอร์เกอร์ในบิลนั้น
              </p>
            </div>
            <span className="text-[11px] text-brand-brown-300 mt-4 inline-block italic">
              * คำนวณส่วนลดให้อัตโนมัติในตะกร้า
            </span>
          </div>

          {/* Offer 2 */}
          <div className="glass-panel rounded-2xl p-5 border-l-4 border-brand-red-500 flex flex-col justify-between hover:scale-[1.02] transition-transform">
            <div>
              <span className="text-[10px] font-bold text-brand-red-400 uppercase tracking-widest bg-brand-red-500/10 px-2 py-0.5 rounded">
                ชุดคนโสดสุดฟิน
              </span>
              <h4 className="font-bold text-base mt-2">ชุดสตาร์ตเตอร์ เพียง ฿199</h4>
              <p className="text-xs text-brand-brown-200 mt-1">
                รวม เบอร์เกอร์หมู/ไก่ + เฟรนช์ฟรายส์ดั้งเดิม + โค้ก (ปกติ ฿218)
              </p>
            </div>
            <button
              onClick={onOrderNow}
              className="mt-4 w-full py-1.5 bg-brand-red-600 hover:bg-brand-red-500 text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
            >
              สั่งเลยตอนนี้
            </button>
          </div>

          {/* Offer 3 */}
          <div className="glass-panel rounded-2xl p-5 border-l-4 border-brand-brown-400 flex flex-col justify-between hover:scale-[1.02] transition-transform">
            <div>
              <span className="text-[10px] font-bold text-brand-brown-300 uppercase tracking-widest bg-brand-brown-500/10 px-2 py-0.5 rounded">
                ชุดปาร์ตี้อิ่มใหญ่
              </span>
              <h4 className="font-bold text-base mt-2">ชุดครอบครัว เพียง ฿699</h4>
              <p className="text-xs text-brand-brown-200 mt-1">
                รวมเบอร์เกอร์ 4 ชิ้น + เฟรนช์ฟรายส์ 4 + เครื่องดื่ม 4 (ประหยัด ฿173)
              </p>
            </div>
            <button
              onClick={onOrderNow}
              className="mt-4 w-full py-1.5 bg-brand-brown-600 hover:bg-brand-brown-500 text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
            >
              สั่งเซ็ตครอบครัว
            </button>
          </div>

          {/* Offer 4 */}
          <div className="glass-panel rounded-2xl p-5 border-l-4 border-emerald-500 flex flex-col justify-between hover:scale-[1.02] transition-transform">
            <div>
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-2 py-0.5 rounded">
                ลดพิเศษนักเรียน-นักศึกษา
              </span>
              <h4 className="font-bold text-base mt-2">ส่วนลดนักศึกษา 5%</h4>
              <p className="text-xs text-brand-brown-200 mt-1">
                กรอกรหัสโค้ด <strong className="text-emerald-400 font-mono">STUDENT5</strong> ก่อนชำระเงิน
              </p>
            </div>
            <span className="text-[11px] text-emerald-500/80 mt-4 font-semibold">
              * สั่งครบ ฿500 จัดส่งฟรี!
            </span>
          </div>
        </div>
      </div>

      {/* 3. Bestsellers & New Arrivals Tab highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Bestseller highlights */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold font-display text-white flex items-center gap-2">
              <Flame className="text-brand-red-500" size={20} />
              เมนูยอดนิยม (Best Sellers)
            </h3>
            <button onClick={onOrderNow} className="text-xs text-brand-yellow-400 hover:underline flex items-center gap-1 cursor-pointer">
              ดูเมนูทั้งหมด <ArrowRight size={12} />
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {bestSellers.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="glass-panel rounded-2xl p-3 flex items-center gap-4 hover:border-brand-yellow-500/30 transition-all group"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-brand-brown-900 border border-brand-brown-500/20 shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-sm text-white truncate">{item.name}</h4>
                  <p className="text-xs text-brand-brown-300 truncate mt-0.5">{item.description}</p>
                  <p className="text-sm font-black text-brand-yellow-400 mt-1">฿{item.price}</p>
                </div>
                <button
                  onClick={() => onAddToCart(item)}
                  className="p-2.5 rounded-xl bg-brand-yellow-500 hover:bg-brand-yellow-400 text-brand-brown-950 font-black transition-all cursor-pointer shadow active:scale-90"
                  title="เพิ่มลงตะกร้า"
                >
                  <ShoppingCart size={15} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* New Arrivals highlights */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold font-display text-white flex items-center gap-2">
              <Award className="text-brand-yellow-500" size={20} />
              เมนูใหม่แนะนำ (New Arrivals)
            </h3>
            <button onClick={onOrderNow} className="text-xs text-brand-yellow-400 hover:underline flex items-center gap-1 cursor-pointer">
              ดูเมนูทั้งหมด <ArrowRight size={12} />
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {newArrivals.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="glass-panel rounded-2xl p-3 flex items-center gap-4 hover:border-brand-red-500/30 transition-all group"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-brand-brown-900 border border-brand-brown-500/20 shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-sm text-white truncate">{item.name}</h4>
                  <p className="text-xs text-brand-brown-300 truncate mt-0.5">{item.description}</p>
                  <p className="text-sm font-black text-brand-yellow-400 mt-1">฿{item.price}</p>
                </div>
                <button
                  onClick={() => onAddToCart(item)}
                  className="p-2.5 rounded-xl bg-brand-red-600 hover:bg-brand-red-500 text-white font-black transition-all cursor-pointer shadow active:scale-90"
                  title="เพิ่มลงตะกร้า"
                >
                  <ShoppingCart size={15} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Customer Review Testimonials Carousel (รีวิวจากลูกค้า) */}
      <div className="w-full bg-brand-brown-900/40 rounded-2xl p-6 border border-brand-brown-400/10">
        <h3 className="text-lg font-bold font-display text-white mb-4 flex items-center gap-2">
          <ThumbsUp className="text-brand-yellow-500" size={20} />
          รีวิวจากลูกค้าของเรา (Customer Reviews)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="glass-panel rounded-2xl p-4 border border-brand-brown-400/5 hover:border-brand-yellow-500/20 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Rating stars */}
                <div className="flex gap-1 mb-2.5">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} size={13} className="fill-brand-yellow-500 text-brand-yellow-500" />
                  ))}
                </div>
                <p className="text-xs text-brand-brown-100 italic leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>
              <div className="flex items-center gap-3 mt-4 pt-3 border-t border-brand-brown-400/10">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-8 h-8 rounded-full border border-brand-yellow-500 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h5 className="text-xs font-bold text-white">{rev.name}</h5>
                  <span className="text-[9px] text-brand-brown-300">{rev.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
