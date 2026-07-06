import React from 'react';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, MessageCircle } from 'lucide-react';
import logoUrl from '../assets/images/burger_house_logo_1783314639804.jpg';

export default function Footer() {
  return (
    <footer className="w-full bg-[#1b100b] border-t border-brand-brown-400/10 mt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 pt-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* About Column */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <img src={logoUrl} alt="Burger House Logo" className="w-10 h-10 rounded-full border border-brand-yellow-500 object-cover" />
            <div className="flex items-baseline gap-1">
              <span className="font-display font-extrabold text-xl tracking-tight text-white">Burger</span>
              <span className="font-display font-extrabold text-xl tracking-tight text-brand-red-500">House</span>
            </div>
          </div>
          <p className="text-xs text-brand-brown-200 leading-relaxed font-light mt-1">
            ร้านเบอร์เกอร์โฮมเมดที่ให้ความสำคัญกับการเสิร์ฟอาหารที่สดใหม่ คุณภาพเยี่ยม คัดสรรเฉพาะวัตถุดิบที่ดีที่สุด ปรุงด้วยใจเพื่อความพึงพอใจสูงสุดของคุณในทุกๆ คำ
          </p>
        </div>

        {/* Hours column */}
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-sm text-white uppercase tracking-wider border-b border-brand-brown-400/10 pb-2">เวลาเปิดให้บริการ</h4>
          <ul className="flex flex-col gap-2.5 text-xs text-brand-brown-100">
            <li className="flex items-center gap-2">
              <Clock size={14} className="text-brand-yellow-500 shrink-0" />
              <span>เปิดให้บริการทุกวัน จันทร์ - อาทิตย์</span>
            </li>
            <li className="flex items-center gap-2 font-bold text-brand-yellow-400 pl-6">
              <span>เวลา 10:00 - 21:00 น.</span>
            </li>
            <li className="text-[10px] text-brand-brown-300 pl-6">
              * รับออเดอร์เดลิเวอรี่สุดท้าย เวลา 20:30 น.
            </li>
          </ul>
        </div>

        {/* Contact info column */}
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-sm text-white uppercase tracking-wider border-b border-brand-brown-400/10 pb-2">ช่องทางการติดต่อเรา</h4>
          <ul className="flex flex-col gap-2.5 text-xs text-brand-brown-100">
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-brand-red-500 shrink-0" />
              <strong className="text-white hover:text-brand-yellow-400 transition-colors">
                <a href="tel:099-123-4567">099-123-4567</a>
              </strong>
            </li>
            <li className="flex items-center gap-2">
              <Facebook size={14} className="text-brand-brown-300 shrink-0" />
              <span className="hover:text-brand-yellow-500 cursor-pointer">เบอร์เกอร์ เฮาส์ (Burger House)</span>
            </li>
            <li className="flex items-center gap-2">
              <Instagram size={14} className="text-brand-brown-300 shrink-0" />
              <span className="hover:text-brand-yellow-500 cursor-pointer">@BurgerHouse</span>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle size={14} className="text-brand-brown-300 shrink-0" />
              <span className="hover:text-brand-yellow-500 cursor-pointer">Line: @BurgerHouse</span>
            </li>
          </ul>
        </div>

        {/* Location column */}
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-sm text-white uppercase tracking-wider border-b border-brand-brown-400/10 pb-2">ที่ตั้งร้านของเรา</h4>
          <div className="flex flex-col gap-2 text-xs text-brand-brown-100">
            <div className="flex items-start gap-2">
              <MapPin size={14} className="text-brand-red-500 shrink-0 mt-0.5" />
              <span className="leading-relaxed">
                เลขที่ 123 ถนนบำรุงเมือง แขวงศาลเจ้าพ่อเสือ เขตพระนคร กรุงเทพมหานคร 10200
              </span>
            </div>
            {/* Embedded static Map of Bangkok mock */}
            <div className="w-full h-24 rounded-xl overflow-hidden border border-brand-brown-400/10 mt-1 opacity-80 hover:opacity-100 transition-opacity">
              <iframe
                title="Burger House Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.4678235282715!2d100.49961131535071!3d13.756330990344445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e2993bf2810fb9%3A0x67db2d58e377bd2d!2z4LiW4LiZ4LiZ4LiX4LmA4LiZ4LiH4LiZ4LmM4LmA4LiK4LiV4LmM4LmA4Lih4Li34LmI4Lih!5e0!3m2!1sth!2sth!4v1688583482012!5m2!1sth!2sth"
                className="w-full h-full border-0"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 border-t border-brand-brown-400/5 mt-12 pt-6 text-center">
        <p className="text-[10px] text-brand-brown-300 font-light tracking-wide">
          © {new Date().getFullYear()} Burger House. อร่อยเต็มคำ ฟินทุก bite! สงวนลิขสิทธิ์ทั้งหมด
        </p>
      </div>
    </footer>
  );
}
