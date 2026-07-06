import React from 'react';
import { Shield, Sparkles, Heart, Award, MapPin, Phone, MessageSquare, Compass } from 'lucide-react';
import logoUrl from '../assets/images/burger_house_logo_1783314639804.jpg';

export default function AboutSection() {
  return (
    <div id="about-us-section" className="w-full flex flex-col gap-10">
      {/* Visual Header banner card */}
      <div className="relative rounded-3xl overflow-hidden py-16 px-6 sm:px-12 border border-brand-brown-400/15 shadow-2xl bg-gradient-to-br from-brand-brown-900 to-brand-brown-950/90 text-center flex flex-col items-center gap-4">
        {/* Logo anchor */}
        <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-brand-yellow-500 shadow-xl mb-2 animate-pulse">
          <img src={logoUrl} alt="Burger House Logo" className="w-full h-full object-cover" />
        </div>
        <h2 className="text-3xl font-extrabold text-white font-display">เกี่ยวกับร้าน เบอร์เกอร์ เฮาส์ (Burger House)</h2>
        <p className="text-sm text-brand-yellow-400 font-bold max-w-xl italic leading-relaxed">
          "อร่อยเต็มคำ ฟินทุก bite! ประสบการณ์เบอร์เกอร์โฮมเมดระดับพรีเมียมเสิร์ฟสดใหม่ทุกออเดอร์"
        </p>
        <p className="text-xs sm:text-sm text-brand-brown-100 max-w-2xl leading-relaxed font-light mt-2">
          ร้าน เบอร์เกอร์ เฮาส์ เป็นร้านเบอร์เกอร์โฮมเมดที่ให้บริการเสิร์ฟความสดใหม่คุณภาพเยี่ยมยอดเยี่ยมชม วัตถุดิบทุกชิ้นถูกคัดสรรมาอย่างประณีตและเอาใจใส่เป็นพิเศษ ตั้งแต่การนวดแป้งบันขนมปังเนยสดทุกเช้า ไปจนถึงการปรุงเนื้อบดโคขุนชั้นเยี่ยมย่างเตาถ่านให้ฉ่ำนุ่มพอดีคำ นำเสนออาหารแสนอร่อยควบคู่ไปกับการบริการลูกค้าที่เป็นเลิศและน่าประทับใจที่สุด
        </p>
      </div>

      {/* CORE VALUE PILLARS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel rounded-2xl p-6 border border-brand-brown-400/10 flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-full bg-brand-yellow-500/15 text-brand-yellow-500 flex items-center justify-center">
            <Sparkles size={22} />
          </div>
          <h4 className="font-bold text-base text-white">วัตถุดิบเกรดพรีเมียม</h4>
          <p className="text-xs text-brand-brown-200 leading-relaxed font-light">
            เราใช้เนื้อโคขุนนำเข้า ผักสดออร์แกนิกส่งตรงจากฟาร์ม และชีสแท้นำเข้ารสเลิศ เพื่อให้แน่ใจว่าเบอร์เกอร์ทุกชิ้นอัดแน่นด้วยคุณภาพที่ดีที่สุด
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-6 border border-brand-brown-400/10 flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-full bg-brand-red-500/15 text-brand-red-400 flex items-center justify-center">
            <Heart size={22} />
          </div>
          <h4 className="font-bold text-base text-white">โฮมเมดทำสดใหม่ทุกชิ้น</h4>
          <p className="text-xs text-brand-brown-200 leading-relaxed font-light">
            เราไม่ใช้เนื้อแช่แข็งหรือส่วนผสมกึ่งสำเร็จรูป แพตตี้เนื้อและหมูของเรานวดและปรุงรสด้วยสูตรลับโฮมเมดทุกวัน ปั้นและย่างสดๆ เมื่อได้รับคำสั่งซื้อเท่านั้น
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-6 border border-brand-brown-400/10 flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
            <Award size={22} />
          </div>
          <h4 className="font-bold text-base text-white">บริการเป็นเลิศและจัดส่งไว</h4>
          <p className="text-xs text-brand-brown-200 leading-relaxed font-light">
            นอกเหนือจากรสชาติที่อร่อยแล้ว เรายังให้ความสำคัญกับการบริการที่รวดเร็ว สุภาพ และการแพ็คเกจรักษาความร้อนเดลิเวอรี่ให้เบอร์เกอร์ยังร้อนกรุ่นเหมือนทานในร้าน
          </p>
        </div>
      </div>

      {/* DETAILED INFORMATION INFO & EMBEDDED MAP BOX */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact details */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h3 className="text-lg font-bold font-display text-white border-b border-brand-brown-400/10 pb-2 flex items-center gap-2">
            <Compass className="text-brand-yellow-500 animate-spin" style={{ animationDuration: '6s' }} size={18} />
            ข้อมูลการติดต่อร้านเรา
          </h3>

          <div className="flex flex-col gap-3">
            {/* Phone */}
            <div className="glass-panel p-4 rounded-xl flex items-center gap-4 hover:border-brand-yellow-500/25 transition-all">
              <div className="w-10 h-10 rounded-full bg-brand-red-600 text-white flex items-center justify-center shrink-0">
                <Phone size={18} />
              </div>
              <div>
                <span className="text-[10px] text-brand-brown-300 uppercase tracking-wider block">เบอร์โทรศัพท์</span>
                <strong className="text-sm text-white hover:text-brand-yellow-400 transition-colors">
                  <a href="tel:099-123-4567">099-123-4567</a>
                </strong>
              </div>
            </div>

            {/* Address */}
            <div className="glass-panel p-4 rounded-xl flex items-start gap-4 hover:border-brand-yellow-500/25 transition-all">
              <div className="w-10 h-10 rounded-full bg-brand-yellow-500 text-brand-brown-950 flex items-center justify-center shrink-0 mt-0.5">
                <MapPin size={18} />
              </div>
              <div>
                <span className="text-[10px] text-brand-brown-300 uppercase tracking-wider block">สถานที่ตั้งร้าน</span>
                <span className="text-xs text-brand-brown-100 leading-relaxed font-medium">
                  เลขที่ 123 ถนนบำรุงเมือง แขวงศาลเจ้าพ่อเสือ เขตพระนคร กรุงเทพมหานคร 10200
                </span>
              </div>
            </div>

            {/* Socials */}
            <div className="glass-panel p-4 rounded-xl flex items-center gap-4 hover:border-brand-yellow-500/25 transition-all">
              <div className="w-10 h-10 rounded-full bg-brand-brown-900 text-brand-yellow-400 flex items-center justify-center shrink-0">
                <MessageSquare size={18} />
              </div>
              <div>
                <span className="text-[10px] text-brand-brown-300 uppercase tracking-wider block">ช่องทางออนไลน์ (Social Media)</span>
                <p className="text-xs text-brand-brown-100 font-medium">
                  เฟซบุ๊ก: <strong className="text-white">เบอร์เกอร์ เฮาส์ (Burger House)</strong>
                  <br />
                  ไอจี: <strong className="text-white">@BurgerHouse</strong> | ไลน์: <strong className="text-white">@BurgerHouse</strong>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic map embed */}
        <div className="lg:col-span-7 h-[280px] rounded-2xl overflow-hidden border border-brand-brown-400/15 shadow-xl">
          <iframe
            title="Burger House Map Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.4678235282715!2d100.49961131535071!3d13.756330990344445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e2993bf2810fb9%3A0x67db2d58e377bd2d!2z4LiW4LiZ4LiZ4LiX4LmA4LiZ4LiH4LiZ4LmM4LmA4LiK4LiV4LmM4LmA4Lih4Li34LmI4Lih!5e0!3m2!1sth!2sth!4v1688583482012!5m2!1sth!2sth"
            className="w-full h-full border-0"
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
