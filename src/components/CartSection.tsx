import React, { useState, useEffect } from 'react';
import { ShoppingBag, Trash2, Tag, Percent, ArrowLeft, ArrowRight, Truck, Store, MapPin, CreditCard, CheckCircle, Ticket } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, Address, Coupon, OrderStatus } from '../types';
import { COUPONS } from '../data';
import MapPicker from './MapPicker';

interface CartSectionProps {
  cartItems: CartItem[];
  onUpdateQty: (itemId: string, qty: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onCheckoutComplete: (orderDetails: {
    orderId: string;
    items: CartItem[];
    subtotal: number;
    deliveryFee: number;
    vat: number;
    discount: number;
    total: number;
    paymentMethod: string;
    address: Address | null;
    deliveryType: 'delivery' | 'pickup';
    distance: number;
    eta: number;
  }) => void;
  savedAddress: Address | null;
  onSaveAddress: (addr: Address) => void;
}

export default function CartSection({
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onCheckoutComplete,
  savedAddress,
  onSaveAddress,
}: CartSectionProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Cart, 2: Address/Map, 3: Payment/Summary
  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('delivery');
  
  // Form State
  const [name, setName] = useState(savedAddress?.name || '');
  const [phone, setPhone] = useState(savedAddress?.phone || '');
  const [houseNo, setHouseNo] = useState(savedAddress?.houseNo || '');
  const [street, setStreet] = useState(savedAddress?.street || '');
  const [subdistrict, setSubdistrict] = useState(savedAddress?.subdistrict || '');
  const [district, setDistrict] = useState(savedAddress?.district || '');
  const [province, setProvince] = useState(savedAddress?.province || '');
  const [zipcode, setZipcode] = useState(savedAddress?.zipcode || '');
  const [note, setNote] = useState(savedAddress?.note || '');

  // Map state
  const [distance, setDistance] = useState(1.5); // Default nearby

  // Coupon code
  const [couponCodeInput, setCouponCodeInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState('');

  // Payment method
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'promptpay' | 'card' | 'mobile'>('cash');

  // Trigger auto-saving state back to parent if updated
  useEffect(() => {
    if (savedAddress) {
      setName(savedAddress.name);
      setPhone(savedAddress.phone);
      setHouseNo(savedAddress.houseNo);
      setStreet(savedAddress.street);
      setSubdistrict(savedAddress.subdistrict);
      setDistrict(savedAddress.district);
      setProvince(savedAddress.province);
      setZipcode(savedAddress.zipcode);
      setNote(savedAddress.note);
    }
  }, [savedAddress]);

  // Pricing calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.menuItem.price * item.quantity, 0);

  // Buy any 2 burgers, get 10% off the burgers automatic promotion!
  const getBogoDiscount = () => {
    const burgerCount = cartItems.reduce((acc, item) => {
      const isBurger = ['beef', 'chicken', 'pork', 'fish', 'veggie'].includes(item.menuItem.category);
      return isBurger ? acc + item.quantity : acc;
    }, 0);

    if (burgerCount >= 2) {
      // 10% off burger items only
      const burgerTotal = cartItems.reduce((acc, item) => {
        const isBurger = ['beef', 'chicken', 'pork', 'fish', 'veggie'].includes(item.menuItem.category);
        return isBurger ? acc + item.menuItem.price * item.quantity : acc;
      }, 0);
      return Math.round(burgerTotal * 0.1);
    }
    return 0;
  };

  const autoPromotionDiscount = getBogoDiscount();

  // Delivery Fee
  const rawDeliveryFee = () => {
    if (deliveryType === 'pickup') return 0;
    if (subtotal >= 500) return 0; // Free delivery for orders over ฿500
    if (distance <= 3) return 30;
    if (distance <= 5) return 40;
    if (distance <= 8) return 60;
    return 80;
  };
  const deliveryFee = rawDeliveryFee();

  // Apply coupons
  const getCouponDiscountValue = () => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.discountType === 'percentage') {
      return Math.round(subtotal * (appliedCoupon.value / 100));
    }
    if (appliedCoupon.discountType === 'fixed') {
      return appliedCoupon.value;
    }
    if (appliedCoupon.discountType === 'freeship') {
      return 0; // Handled in shipping calculations or zeroed out
    }
    return 0;
  };

  const couponDiscount = getCouponDiscountValue();

  // If coupon code is FREESHIP, reduce delivery fee to zero
  const isFreeshipCoupon = appliedCoupon?.discountType === 'freeship';
  const actualDeliveryFee = isFreeshipCoupon ? 0 : deliveryFee;

  // Totals
  const totalDiscount = autoPromotionDiscount + couponDiscount;
  const taxableSubtotal = Math.max(0, subtotal - totalDiscount);
  const vat = Math.round(taxableSubtotal * 0.07);
  const finalTotal = taxableSubtotal + vat + actualDeliveryFee;

  const handleApplyCoupon = () => {
    setCouponError('');
    const coupon = COUPONS.find((c) => c.code.toUpperCase() === couponCodeInput.toUpperCase());
    if (coupon) {
      setAppliedCoupon(coupon);
      setCouponCodeInput('');
    } else {
      setCouponError('รหัสคูปองไม่ถูกต้อง หรือหมดเขตใช้งานแล้ว');
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
  };

  const handleNextStep = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      // Validate address fields if delivery
      if (deliveryType === 'delivery') {
        if (!name || !phone || !houseNo || !subdistrict || !district || !province || !zipcode) {
          alert('กรุณากรอกข้อมูลที่อยู่จัดส่งที่สำคัญให้ครบถ้วนเพื่อดำเนินการต่อ');
          return;
        }
        // Save Address
        const currentAddr: Address = {
          name, phone, houseNo, street, subdistrict, district, province, zipcode, note
        };
        onSaveAddress(currentAddr);
      }
      setStep(3);
    }
  };

  const handlePrevStep = () => {
    if (step === 3) setStep(2);
    else if (step === 2) setStep(1);
  };

  const handleCheckoutSubmit = () => {
    // Submit order
    const orderId = 'BH-' + Math.floor(100000 + Math.random() * 900000);
    const etaMinutes = deliveryType === 'pickup' ? 15 : Math.round(25 + distance * 1.5);

    const addressDetails: Address | null = deliveryType === 'delivery' ? {
      name, phone, houseNo, street, subdistrict, district, province, zipcode, note
    } : null;

    onCheckoutComplete({
      orderId,
      items: cartItems,
      subtotal,
      deliveryFee: actualDeliveryFee,
      vat,
      discount: totalDiscount,
      total: finalTotal,
      paymentMethod: paymentMethod === 'cash' ? 'เงินสดปลายทาง' : 
                     paymentMethod === 'promptpay' ? 'พร้อมเพย์ QR' : 
                     paymentMethod === 'card' ? 'บัตรเครดิต/เดบิต' : 'โมบายแบงก์กิ้ง',
      address: addressDetails,
      deliveryType,
      distance: deliveryType === 'delivery' ? distance : 0,
      eta: etaMinutes,
    });
  };

  // Helper to determine ETA
  const getEtaRange = () => {
    if (deliveryType === 'pickup') {
      return 'พร้อมรับภายใน 15 นาที';
    }
    const startRange = Math.round(25 + distance * 1.5);
    const endRange = startRange + 15;
    return `${startRange}–${endRange} นาที`;
  };

  if (cartItems.length === 0) {
    return (
      <div className="w-full text-center py-20 bg-brand-brown-900/10 rounded-3xl border border-brand-brown-400/5 shadow-xl flex flex-col items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-brand-brown-900 flex items-center justify-center text-brand-yellow-400 mb-4 animate-bounce">
          <ShoppingBag size={28} />
        </div>
        <h3 className="font-bold text-xl text-white">ตะกร้าสินค้าของคุณยังว่างอยู่</h3>
        <p className="text-xs text-brand-brown-300 mt-2 max-w-xs leading-relaxed">
          ความสุขที่แท้จริงคือการมีเบอร์เกอร์โฮมเมดแสนอร่อยอยู่ในมือ ลองเลือกชมเมนูสุดพิเศษของเราได้เลย!
        </p>
      </div>
    );
  }

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* LEFT PANEL (Responsive workflow Steps) */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        {/* Step Timeline Progress */}
        <div className="flex items-center justify-between glass-panel px-6 py-4 rounded-2xl border border-brand-brown-400/15">
          {[
            { s: 1, label: 'ตรวจสอบตะกร้า' },
            { s: 2, label: 'ระบุที่อยู่จัดส่ง' },
            { s: 3, label: 'ชำระเงิน & ทานอาหาร' },
          ].map((timeline) => (
            <React.Fragment key={timeline.s}>
              <div className="flex items-center gap-2">
                <span className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center transition-colors ${
                  step === timeline.s 
                    ? 'bg-brand-yellow-500 text-brand-brown-950 font-black scale-105' 
                    : step > timeline.s 
                      ? 'bg-emerald-500 text-white' 
                      : 'bg-brand-brown-900 text-brand-brown-300'
                }`}>
                  {step > timeline.s ? '✓' : timeline.s}
                </span>
                <span className={`hidden sm:inline text-xs font-bold ${
                  step === timeline.s ? 'text-brand-yellow-400' : 'text-brand-brown-200'
                }`}>
                  {timeline.label}
                </span>
              </div>
              {timeline.s < 3 && (
                <div className={`flex-1 h-0.5 mx-4 ${
                  step > timeline.s ? 'bg-emerald-500' : 'bg-brand-brown-900'
                }`} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* STEP Content Panels */}
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="flex flex-col gap-4"
            >
              {/* CART ITEMS LIST */}
              <div className="glass-panel rounded-2xl p-4 sm:p-6 border border-brand-brown-400/15">
                <div className="flex justify-between items-center mb-6">
                  <h4 className="font-bold text-lg text-white">รายการสั่งซื้อของคุณ ({cartItems.length})</h4>
                  <button
                    onClick={onClearCart}
                    className="text-xs text-brand-red-500 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 size={13} /> ล้างตะกร้าทั้งหมด
                  </button>
                </div>

                <div className="flex flex-col gap-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.menuItem.id}
                      className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-3 border-b border-brand-brown-400/10 last:border-0"
                    >
                      {/* Product details */}
                      <div className="flex items-center gap-4">
                        <img
                          src={item.menuItem.image}
                          alt={item.menuItem.name}
                          className="w-14 h-14 rounded-xl object-cover shrink-0 border border-brand-brown-400/10"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <h5 className="font-bold text-sm text-white">{item.menuItem.name}</h5>
                          <p className="text-xs text-brand-brown-300 mt-0.5">฿{item.menuItem.price} / ชิ้น</p>
                        </div>
                      </div>

                      {/* Quantity selector and actions */}
                      <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                        <div className="flex items-center bg-brand-brown-950/60 border border-brand-brown-400/15 rounded-xl px-2.5 py-1">
                          <button
                            onClick={() => onUpdateQty(item.menuItem.id, -1)}
                            className="text-brand-brown-200 hover:text-brand-yellow-400 p-1 cursor-pointer"
                          >
                            -
                          </button>
                          <span className="px-3 text-xs font-bold text-white min-w-[20px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQty(item.menuItem.id, 1)}
                            className="text-brand-brown-200 hover:text-brand-yellow-400 p-1 cursor-pointer"
                          >
                            +
                          </button>
                        </div>

                        <div className="flex items-center gap-4">
                          <span className="font-black text-sm text-brand-yellow-400 min-w-[60px] text-right">
                            ฿{item.menuItem.price * item.quantity}
                          </span>
                          <button
                            onClick={() => onRemoveItem(item.menuItem.id)}
                            className="text-brand-brown-300 hover:text-brand-red-500 p-1 cursor-pointer transition-colors"
                            title="ลบรายการ"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* AUTOMATIC PROMOTION BADGE */}
              {autoPromotionDiscount > 0 && (
                <div className="px-5 py-4 bg-brand-yellow-500/10 border border-brand-yellow-500/30 rounded-2xl flex items-center justify-between text-xs text-brand-yellow-400">
                  <div className="flex items-center gap-2">
                    <span className="text-base">🎉</span>
                    <p>
                      <strong>โปรโมชั่นซื้อเบอร์เกอร์ 2 ชิ้น:</strong> คุณได้รับส่วนลดเบอร์เกอร์เพิ่มทันที 10% !
                    </p>
                  </div>
                  <strong className="text-sm font-black">-฿{autoPromotionDiscount}</strong>
                </div>
              )}

              {/* NEXT BUTTON */}
              <button
                onClick={handleNextStep}
                className="w-full py-4 rounded-xl bg-brand-yellow-500 hover:bg-brand-yellow-400 text-brand-brown-950 font-black text-base flex items-center justify-center gap-2 shadow-lg active:scale-98 transition-all cursor-pointer"
              >
                ระบุที่อยู่จัดส่งและแผนที่ <ArrowRight size={18} />
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="flex flex-col gap-6"
            >
              {/* CHOOSE DELIVERY METHOD */}
              <div className="glass-panel rounded-2xl p-4 sm:p-5 border border-brand-brown-400/15">
                <h4 className="font-bold text-base text-white mb-4">ช่องทางรับสินค้า</h4>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setDeliveryType('delivery')}
                    className={`flex flex-col items-center gap-2 py-4 rounded-xl border font-bold transition-all cursor-pointer ${
                      deliveryType === 'delivery'
                        ? 'bg-brand-red-600/10 border-brand-red-500 text-brand-red-400 shadow'
                        : 'bg-brand-brown-900/20 border-brand-brown-400/10 text-brand-brown-200 hover:text-white'
                    }`}
                  >
                    <Truck size={24} />
                    <span className="text-sm">บริการเดลิเวอรี่ (Delivery)</span>
                  </button>

                  <button
                    onClick={() => setDeliveryType('pickup')}
                    className={`flex flex-col items-center gap-2 py-4 rounded-xl border font-bold transition-all cursor-pointer ${
                      deliveryType === 'pickup'
                        ? 'bg-brand-yellow-500/10 border-brand-yellow-400 text-brand-yellow-400 shadow'
                        : 'bg-brand-brown-900/20 border-brand-brown-400/10 text-brand-brown-200 hover:text-white'
                    }`}
                  >
                    <Store size={24} />
                    <span className="text-sm">รับเองที่ร้าน (Self Pickup)</span>
                  </button>
                </div>
              </div>

              {/* ADDRESS DETAILS & MAP */}
              {deliveryType === 'delivery' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* MAP PICKER */}
                  <div className="w-full">
                    <MapPicker 
                      onLocationSelected={(dist) => setDistance(dist)}
                      selectedDistance={distance}
                    />
                  </div>

                  {/* ADDRESS FORM FIELDS */}
                  <div className="glass-panel rounded-2xl p-5 border border-brand-brown-400/15 flex flex-col gap-4">
                    <h4 className="font-bold text-base text-brand-yellow-400">กรอกที่อยู่จัดส่งเดลิเวอรี่</h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] text-brand-brown-200 uppercase tracking-wider block mb-1">ชื่อผู้รับ *</label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-3 py-2 bg-brand-brown-950/60 border border-brand-brown-400/30 text-white rounded-lg text-sm focus:outline-none focus:border-brand-yellow-500 placeholder-brand-brown-400/50"
                          placeholder="ชื่อ-นามสกุล ของคุณ"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-brand-brown-200 uppercase tracking-wider block mb-1">เบอร์โทรศัพท์ *</label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-3 py-2 bg-brand-brown-950/60 border border-brand-brown-400/30 text-white rounded-lg text-sm focus:outline-none focus:border-brand-yellow-500 placeholder-brand-brown-400/50"
                          placeholder="เช่น 0991234567"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-1">
                        <label className="text-[10px] text-brand-brown-200 uppercase tracking-wider block mb-1">บ้านเลขที่/ชั้น *</label>
                        <input
                          type="text"
                          required
                          value={houseNo}
                          onChange={(e) => setHouseNo(e.target.value)}
                          className="w-full px-3 py-2 bg-brand-brown-950/60 border border-brand-brown-400/30 text-white rounded-lg text-sm focus:outline-none focus:border-brand-yellow-500"
                          placeholder="เช่น 123/45"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-[10px] text-brand-brown-200 uppercase tracking-wider block mb-1">ซอย / ถนน</label>
                        <input
                          type="text"
                          value={street}
                          onChange={(e) => setStreet(e.target.value)}
                          className="w-full px-3 py-2 bg-brand-brown-950/60 border border-brand-brown-400/30 text-white rounded-lg text-sm focus:outline-none focus:border-brand-yellow-500"
                          placeholder="ถนนเพชรบุรี ซอย 5"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] text-brand-brown-200 uppercase tracking-wider block mb-1">แขวง/ตำบล *</label>
                        <input
                          type="text"
                          required
                          value={subdistrict}
                          onChange={(e) => setSubdistrict(e.target.value)}
                          className="w-full px-3 py-2 bg-brand-brown-950/60 border border-brand-brown-400/30 text-white rounded-lg text-sm focus:outline-none focus:border-brand-yellow-500"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-brand-brown-200 uppercase tracking-wider block mb-1">เขต/อำเภอ *</label>
                        <input
                          type="text"
                          required
                          value={district}
                          onChange={(e) => setDistrict(e.target.value)}
                          className="w-full px-3 py-2 bg-brand-brown-950/60 border border-brand-brown-400/30 text-white rounded-lg text-sm focus:outline-none focus:border-brand-yellow-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] text-brand-brown-200 uppercase tracking-wider block mb-1">จังหวัด *</label>
                        <input
                          type="text"
                          required
                          value={province}
                          onChange={(e) => setProvince(e.target.value)}
                          className="w-full px-3 py-2 bg-brand-brown-950/60 border border-brand-brown-400/30 text-white rounded-lg text-sm focus:outline-none focus:border-brand-yellow-500"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-brand-brown-200 uppercase tracking-wider block mb-1">รหัสไปรษณีย์ *</label>
                        <input
                          type="text"
                          required
                          value={zipcode}
                          onChange={(e) => setZipcode(e.target.value)}
                          className="w-full px-3 py-2 bg-brand-brown-950/60 border border-brand-brown-400/30 text-white rounded-lg text-sm focus:outline-none focus:border-brand-yellow-500"
                          placeholder="10400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] text-brand-brown-200 uppercase tracking-wider block mb-1">หมายเหตุสำหรับไรเดอร์</label>
                      <textarea
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        className="w-full px-3 py-2 bg-brand-brown-950/60 border border-brand-brown-400/30 text-white rounded-lg text-sm focus:outline-none focus:border-brand-yellow-500 h-16 resize-none"
                        placeholder="เช่น แขวนอาหารไว้ที่ป้อมยาม, โทรหาก่อนถึง 5 นาที"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                /* SELF PICKUP DETAILS */
                <div className="glass-panel rounded-2xl p-6 border border-brand-brown-400/15 text-center flex flex-col items-center">
                  <Store className="text-brand-yellow-500 mb-3" size={32} />
                  <h4 className="font-bold text-base text-white">รับสินค้าด้วยตนเองที่ร้าน</h4>
                  <p className="text-xs text-brand-brown-200 mt-2 max-w-md leading-relaxed">
                    คุณสามารถรับอาหารแสนอร่อยของคุณได้โดยตรงที่ร้านโชว์รูมของเรา:
                    <br />
                    <strong className="text-brand-yellow-400">Burger House (สำนักงานใหญ่)</strong>
                    <br />
                    เลขที่ 123 ถนนบำรุงเมือง แขวงศาลเจ้าพ่อเสือ เขตพระนคร กรุงเทพฯ 10200
                  </p>
                  <p className="text-[11px] bg-brand-yellow-500/10 border border-brand-yellow-500/30 px-3.5 py-1.5 rounded-lg text-brand-yellow-400 mt-4 font-semibold">
                    ⏱️ อาหารจะเสร็จพร้อมรับภายใน 15 นาที
                  </p>
                </div>
              )}

              {/* PREV & NEXT BUTTONS */}
              <div className="flex gap-4">
                <button
                  onClick={handlePrevStep}
                  className="flex items-center justify-center gap-1.5 px-6 py-4 rounded-xl bg-brand-brown-900 border border-brand-brown-400/15 text-brand-brown-100 font-bold hover:text-white cursor-pointer"
                >
                  <ArrowLeft size={16} /> ย้อนกลับ
                </button>
                <button
                  onClick={handleNextStep}
                  className="flex-1 py-4 rounded-xl bg-brand-yellow-500 hover:bg-brand-yellow-400 text-brand-brown-950 font-black text-base flex items-center justify-center gap-2 shadow-lg active:scale-98 transition-all cursor-pointer"
                >
                  เลือกวิธีการชำระเงิน <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="flex flex-col gap-6"
            >
              {/* CHOOSE PAYMENT METHOD */}
              <div className="glass-panel rounded-2xl p-5 border border-brand-brown-400/15">
                <h4 className="font-bold text-base text-white mb-4">วิธีการชำระเงิน</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { id: 'cash', label: 'เงินสดปลายทาง (Cash on Delivery)', icon: '💵' },
                    { id: 'promptpay', label: 'พร้อมเพย์ QR (PromptPay)', icon: '📱' },
                    { id: 'card', label: 'บัตรเครดิต/เดบิต (Credit/Debit)', icon: '💳' },
                    { id: 'mobile', label: 'โมบายแบงก์กิ้ง (Mobile Banking)', icon: '🏦' },
                  ].map((pay) => (
                    <button
                      key={pay.id}
                      onClick={() => setPaymentMethod(pay.id as any)}
                      className={`flex items-center gap-3 p-4 rounded-xl border text-left font-bold text-sm transition-all cursor-pointer ${
                        paymentMethod === pay.id
                          ? 'bg-brand-yellow-500/10 border-brand-yellow-500 text-brand-yellow-400 shadow'
                          : 'bg-brand-brown-900/20 border-brand-brown-400/10 text-brand-brown-100 hover:text-white'
                      }`}
                    >
                      <span className="text-xl">{pay.icon}</span>
                      <span>{pay.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* REVIEW CONFIRMATION RECEIPT */}
              <div className="glass-panel rounded-2xl p-5 border border-brand-brown-400/15">
                <h4 className="font-bold text-base text-white mb-4">สรุปข้อมูลการสั่งซื้อและช่องทางรับของ</h4>
                <div className="flex flex-col gap-2.5 text-xs text-brand-brown-100 border-b border-brand-brown-400/10 pb-4">
                  <div className="flex justify-between">
                    <span>ช่องทางการรับ:</span>
                    <strong className="text-white">
                      {deliveryType === 'delivery' ? `🛵 เดลิเวอรี่ (ระยะทาง ${distance} กม.)` : '🍽️ รับเองที่ร้าน'}
                    </strong>
                  </div>
                  {deliveryType === 'delivery' && (
                    <div className="flex justify-between items-start">
                      <span>จัดส่งที่อยู่:</span>
                      <strong className="text-white text-right max-w-[200px] truncate-2-lines">
                        {houseNo} {street} ต.{subdistrict} อ.{district} จ.{province} {zipcode}
                      </strong>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>ระยะเวลาดำเนินการ:</span>
                    <strong className="text-brand-yellow-400 flex items-center gap-1 font-bold">
                      {getEtaRange()}
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>วิธีชำระเงิน:</span>
                    <strong className="text-white">
                      {paymentMethod === 'cash' ? '💵 เงินสดปลายทาง' : 
                       paymentMethod === 'promptpay' ? '📱 พร้อมเพย์ QR' : 
                       paymentMethod === 'card' ? '💳 บัตรเครดิต/เดบิต' : '🏦 โมบายแบงก์กิ้ง'}
                    </strong>
                  </div>
                </div>

                <div className="pt-4 flex flex-col gap-2.5 text-xs text-brand-brown-100">
                  <p className="text-brand-brown-300">กรุณาตรวจสอบรายละเอียดทุกอย่างให้เรียบร้อยก่อนทำการกดสั่งชื้อ</p>
                </div>
              </div>

              {/* PREV & FINALIZE BUTTONS */}
              <div className="flex gap-4">
                <button
                  onClick={handlePrevStep}
                  className="flex items-center justify-center gap-1.5 px-6 py-4 rounded-xl bg-brand-brown-900 border border-brand-brown-400/15 text-brand-brown-100 font-bold hover:text-white cursor-pointer"
                >
                  <ArrowLeft size={16} /> ย้อนกลับ
                </button>
                <button
                  onClick={handleCheckoutSubmit}
                  className="flex-1 py-4 rounded-xl bg-brand-red-600 hover:bg-brand-red-500 text-white font-black text-base flex items-center justify-center gap-2 shadow-lg active:scale-98 transition-all cursor-pointer"
                >
                  <CheckCircle size={18} /> ยืนยันการสั่งชื้อ (สั่งเลย!)
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* RIGHT PANEL (Always Visible Sticky Receipt Calculations) */}
      <div className="lg:col-span-4 sticky top-24">
        <div className="glass-panel rounded-2xl p-5 border border-brand-brown-400/15 shadow-xl">
          <h4 className="font-bold text-base text-white border-b border-brand-brown-400/10 pb-3 mb-4 flex items-center gap-2">
            <ShoppingBag size={18} className="text-brand-yellow-500" />
            สรุปยอดเงินทั้งหมด
          </h4>

          {/* Pricing calculations details */}
          <div className="flex flex-col gap-3 text-xs text-brand-brown-100 border-b border-brand-brown-400/10 pb-4 mb-4">
            <div className="flex justify-between text-brand-brown-200">
              <span>ราคารวมอาหาร</span>
              <span className="font-bold">฿{subtotal}</span>
            </div>

            {autoPromotionDiscount > 0 && (
              <div className="flex justify-between text-brand-yellow-400">
                <span>ส่วนลดเบอร์เกอร์ 10% (โปร 2 ชิ้น)</span>
                <span className="font-black">-฿{autoPromotionDiscount}</span>
              </div>
            )}

            {appliedCoupon && (
              <div className="flex justify-between text-emerald-400">
                <span>คูปองส่วนลด ({appliedCoupon.code})</span>
                <span className="font-black">
                  {appliedCoupon.discountType === 'freeship' ? 'ส่งฟรี' : `-฿${couponDiscount}`}
                </span>
              </div>
            )}

            <div className="flex justify-between text-brand-brown-200">
              <span>ภาษีมูลค่าเพิ่ม (VAT 7%)</span>
              <span className="font-bold">฿{vat}</span>
            </div>

            <div className="flex justify-between text-brand-brown-200">
              <span>ค่าจัดส่ง</span>
              <span className={`font-bold ${actualDeliveryFee === 0 && subtotal > 0 ? 'text-emerald-400' : ''}`}>
                {actualDeliveryFee === 0 ? 'ส่งฟรี' : `฿${actualDeliveryFee}`}
              </span>
            </div>
            {deliveryType === 'delivery' && subtotal < 500 && actualDeliveryFee > 0 && (
              <p className="text-[10px] text-brand-brown-300 leading-normal text-right">
                * สั่งซื้ออีกเพียง <strong className="text-brand-yellow-400">฿{500 - subtotal}</strong> เพื่อจัดส่งฟรี!
              </p>
            )}
          </div>

          {/* NET TOTAL */}
          <div className="flex justify-between items-baseline mb-6">
            <span className="text-sm font-bold text-white">ยอดสุทธิที่ต้องชำระ</span>
            <span className="text-2xl font-black text-brand-yellow-400">฿{finalTotal}</span>
          </div>

          {/* COUPON INPUT */}
          {step === 1 && (
            <div className="border-t border-brand-brown-400/10 pt-4 mt-2">
              <p className="text-xs font-semibold text-brand-brown-100 mb-2 flex items-center gap-1.5">
                <Ticket size={13} className="text-brand-yellow-500" /> รหัสคูปองส่วนลด
              </p>

              {appliedCoupon ? (
                <div className="px-3 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-400 flex items-center justify-between">
                  <span>นำรหัส <strong>{appliedCoupon.code}</strong> ไปใช้ลดแล้ว</span>
                  <button
                    onClick={handleRemoveCoupon}
                    className="text-[10px] text-brand-red-400 hover:underline cursor-pointer"
                  >
                    ยกเลิกใช้
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="ใส่รหัสโค้ด เช่น SERVER10"
                    value={couponCodeInput}
                    onChange={(e) => setCouponCodeInput(e.target.value)}
                    className="flex-1 px-3 py-1.5 bg-brand-brown-950/60 border border-brand-brown-400/30 text-white rounded-xl text-xs uppercase font-mono placeholder-brand-brown-400"
                  />
                  <button
                    onClick={handleApplyCoupon}
                    className="px-3 py-1.5 bg-brand-yellow-500 hover:bg-brand-yellow-400 text-brand-brown-950 font-black text-xs rounded-xl cursor-pointer"
                  >
                    ใช้โค้ด
                  </button>
                </div>
              )}
              {couponError && <p className="text-[10px] text-brand-red-500 mt-1.5">{couponError}</p>}
              
              <div className="mt-3 flex flex-col gap-1 text-[10px] text-brand-brown-300">
                <p>💡 โค้ดแนะนำของคุณ:</p>
                <ul className="list-disc list-inside">
                  <li><strong>SERVER10</strong> - ส่วนลดค่าสินค้า 10%</li>
                  <li><strong>FREESHIP</strong> - ฟรีค่าจัดส่งในทุกพื้นที่</li>
                  <li><strong>STUDENT5</strong> - ส่วนลดค่าสินค้า 5% สำหรับนักศึกษา</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
