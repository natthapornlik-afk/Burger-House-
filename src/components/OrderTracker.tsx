import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle2, User, Phone, MapPin, DollarSign, Calendar, Truck, ShieldAlert, Sparkles, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Address, CartItem, OrderStatus, Rider } from '../types';

interface OrderTrackerProps {
  orderData: {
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
  };
  onOrderDelivered: () => void; // Trigger review modal
}

const STATUS_FLOW: { status: OrderStatus; label: string; desc: string; icon: string }[] = [
  { status: 'received', label: 'รับออเดอร์แล้ว', desc: 'ห้องครัวได้รับออเดอร์และกำลังตรวจสอบ', icon: '📝' },
  { status: 'preparing', label: 'กำลังเตรียมอาหาร', desc: 'เชฟกำลังปรุงเบอร์เกอร์โฮมเมดของคุณอย่างพิถีพิถัน', icon: '👨‍🍳' },
  { status: 'rider_pickup', label: 'ไรเดอร์รับอาหารแล้ว', desc: 'ไรเดอร์กำลังตรวจสอบและรับอาหารของคุณออกจากร้าน', icon: '🛍️' },
  { status: 'delivering', label: 'กำลังจัดส่งอาหาร', desc: 'ไรเดอร์กำลังเร่งบึ่งมอเตอร์ไซค์ไปจัดส่งให้คุณ', icon: '🛵' },
  { status: 'delivered', label: 'ส่งอาหารสำเร็จแล้ว', desc: 'อาหารจัดส่งถึงหน้าบ้านของคุณเรียบร้อย ทานให้อร่อยนะ!', icon: '🎉' },
];

export default function OrderTracker({ orderData, onOrderDelivered }: OrderTrackerProps) {
  const [currentStatus, setCurrentStatus] = useState<OrderStatus>('received');
  const [rider, setRider] = useState<Rider>({
    name: 'พี่สมชาย สายด่วน',
    phone: '088-765-4321',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    lat: 13.7563, // Start at Burger House
    lng: 100.5018,
  });

  const [notifications, setNotifications] = useState<{ id: string; msg: string; type: string }[]>([]);
  const [riderProgress, setRiderProgress] = useState(0); // 0 to 100 representing path from shop to pin

  const shopX = 150;
  const shopY = 150;
  const pinX = 350;
  const pinY = 320; // Simulated relative coords on tracker card

  // Add a beautiful float toast notification
  const addNotification = (msg: string, type = 'info') => {
    const id = Math.random().toString();
    setNotifications((prev) => [...prev, { id, msg, type }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 4500);
  };

  // Status progression simulation
  useEffect(() => {
    addNotification('🔔 ระบบได้รับออเดอร์ของคุณเรียบร้อยแล้ว!', 'success');

    // 1. Preparing
    const prepTimer = setTimeout(() => {
      setCurrentStatus('preparing');
      addNotification('👨‍🍳 ห้องครัวกำลังทำอาหารและทอดเฟรนช์ฟรายส์ร้อนๆ ให้คุณแล้ว', 'info');
    }, 6000);

    // 2. Rider Pickup
    const pickupTimer = setTimeout(() => {
      setCurrentStatus('rider_pickup');
      addNotification('🛍️ อาหารเสร็จแล้ว! ไรเดอร์กำลังแพ็คลงกล่องรักษาความร้อนอย่างดี', 'info');
    }, 14000);

    // 3. Delivering
    const deliveringTimer = setTimeout(() => {
      setCurrentStatus('delivering');
      addNotification('🛵 ไรเดอร์รับออเดอร์ออกจากร้านและกำลังเดินทางไปหาคุณแล้ว', 'warning');
    }, 22000);

    // 4. Delivered
    const deliveredTimer = setTimeout(() => {
      setCurrentStatus('delivered');
      addNotification('🎉 ส่งสำเร็จแล้ว! ขอให้มีความสุขกับเบอร์เกอร์โฮมเมดสุดแสนอร่อย', 'success');
      onOrderDelivered(); // trigger parent review popups
    }, 36000);

    return () => {
      clearTimeout(prepTimer);
      clearTimeout(pickupTimer);
      clearTimeout(deliveringTimer);
      clearTimeout(deliveredTimer);
    };
  }, []);

  // Animate Rider position dynamically on SVG Map during Delivering stage
  useEffect(() => {
    if (currentStatus !== 'delivering') return;

    const interval = setInterval(() => {
      setRiderProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2; // Advance progress smoothly
      });
    }, 250);

    return () => clearInterval(interval);
  }, [currentStatus]);

  // Calculate current rider coordinates along the path
  const currentRiderX = shopX + (pinX - shopX) * (riderProgress / 100);
  const currentRiderY = shopY + (pinY - shopY) * (riderProgress / 100);

  // Dynamic values based on riderProgress
  const remainingDistance = Math.max(0, parseFloat((orderData.distance * (1 - riderProgress / 100)).toFixed(1)));
  const remainingEta = Math.max(1, Math.round(orderData.eta * (1 - riderProgress / 100)));

  const getStatusIndex = () => {
    return STATUS_FLOW.findIndex((f) => f.status === currentStatus);
  };

  const statusIdx = getStatusIndex();

  return (
    <div className="w-full flex flex-col gap-6 relative">
      {/* FLOAT NOTIFICATION SYSTEM */}
      <div className="fixed top-24 right-4 z-50 flex flex-col gap-2.5 max-w-sm pointer-events-none">
        <AnimatePresence>
          {notifications.map((n) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              className={`p-4 rounded-xl border shadow-xl flex items-center gap-3 backdrop-blur ${
                n.type === 'success'
                  ? 'bg-emerald-950/90 border-emerald-500/30 text-emerald-300'
                  : n.type === 'warning'
                    ? 'bg-amber-950/90 border-amber-500/30 text-amber-300'
                    : 'bg-brand-brown-900/90 border-brand-brown-400/30 text-brand-brown-100'
              }`}
            >
              <span className="text-sm font-semibold">{n.msg}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: STATUS & DETAILED TRACKING LIST */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* CORE HEADER PROGRESS */}
          <div className="glass-panel rounded-2xl p-6 border border-brand-brown-400/15 shadow-xl">
            <div className="flex justify-between items-start gap-4 mb-6 border-b border-brand-brown-400/10 pb-4">
              <div>
                <span className="text-[10px] text-brand-yellow-400 font-black uppercase tracking-wider bg-brand-yellow-500/10 px-2.5 py-1 rounded">
                  ออเดอร์กำลังดำเนินการ
                </span>
                <h3 className="font-bold text-xl text-white mt-2">คำสั่งซื้อหมายเลข {orderData.orderId}</h3>
                <p className="text-xs text-brand-brown-300 mt-1">
                  ช่องทางรับของ: <strong className="text-white">{orderData.deliveryType === 'delivery' ? '🛵 เดลิเวอรี่ส่งด่วน' : '🍽️ รับเองที่ร้าน'}</strong>
                </p>
              </div>

              <div className="text-right">
                <p className="text-[10px] text-brand-brown-300 uppercase tracking-wider">เวลาที่เหลือโดยประมาณ</p>
                <p className="text-2xl font-black text-brand-yellow-400 mt-1 flex items-center gap-1 justify-end">
                  <Clock className="text-brand-yellow-500 animate-pulse" size={18} />
                  {currentStatus === 'delivered' ? 'ส่งแล้ว' : `${remainingEta} นาที`}
                </p>
              </div>
            </div>

            {/* TIMELINE PROGRESS TIMELINE */}
            <div className="relative pl-6 border-l-2 border-brand-brown-900 flex flex-col gap-6">
              {STATUS_FLOW.map((flow, index) => {
                const isCompleted = statusIdx >= index;
                const isActive = currentStatus === flow.status;

                return (
                  <div key={flow.status} className="relative flex items-start gap-4">
                    {/* Circle bullet node on border-l */}
                    <span className={`absolute -left-[31px] w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                      isActive 
                        ? 'bg-brand-yellow-500 border-brand-yellow-400 scale-125 ring-4 ring-brand-yellow-500/25' 
                        : isCompleted 
                          ? 'bg-emerald-500 border-emerald-400 text-white text-[9px] font-black' 
                          : 'bg-brand-brown-950 border-brand-brown-900'
                    }`}>
                      {isCompleted && !isActive ? '✓' : ''}
                    </span>

                    {/* Content item detailing */}
                    <div className="flex items-start gap-3">
                      <span className="text-2xl mt-0.5">{flow.icon}</span>
                      <div>
                        <h5 className={`font-bold text-sm ${isActive ? 'text-brand-yellow-400 text-base' : isCompleted ? 'text-white' : 'text-brand-brown-300'}`}>
                          {flow.label}
                        </h5>
                        <p className="text-xs text-brand-brown-200 mt-0.5 leading-relaxed">
                          {flow.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIDER INFO AND MINIMAP TRACKER (Only if DELIVERY type) */}
          {orderData.deliveryType === 'delivery' && (
            <div className="glass-panel rounded-2xl p-6 border border-brand-brown-400/15 shadow-xl flex flex-col gap-5">
              <h4 className="font-bold text-base text-white flex items-center gap-2 border-b border-brand-brown-400/10 pb-3 mb-1">
                <Truck className="text-brand-yellow-500" size={18} />
                ข้อมูลพนักงานส่งอาหารเเละเเผนที่
              </h4>

              {/* Rider Details Card */}
              <div className="flex items-center justify-between gap-4 bg-brand-brown-950/40 border border-brand-brown-400/10 p-4 rounded-xl">
                <div className="flex items-center gap-3">
                  <img
                    src={rider.avatar}
                    alt={rider.name}
                    className="w-12 h-12 rounded-full border-2 border-brand-yellow-500 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h5 className="font-bold text-sm text-white">{rider.name}</h5>
                    <span className="text-[10px] text-brand-brown-300">พนักงานขับขี่มืออาชีพ</span>
                    {currentStatus === 'delivering' && (
                      <p className="text-xs text-brand-yellow-400 font-bold mt-1">
                        ห่างอีก {remainingDistance} กม. (ใกล้จัดส่งถึงแล้ว)
                      </p>
                    )}
                  </div>
                </div>

                <a
                  href={`tel:${rider.phone}`}
                  className="flex items-center gap-1.5 px-4 py-2 bg-brand-red-600 hover:bg-brand-red-500 text-white rounded-xl text-xs font-bold shadow active:scale-95 transition-all"
                >
                  <Phone size={13} />
                  โทรหาไรเดอร์
                </a>
              </div>

              {/* Live Tracking Mini SVG Map */}
              <div className="relative w-full h-[200px] bg-[#140b07] rounded-xl overflow-hidden border border-brand-brown-400/20">
                <svg className="w-full h-full" viewBox="0 0 500 400">
                  {/* Grid Lines */}
                  <path d="M 0,100 L 500,100 M 0,200 L 500,200 M 0,300 L 500,300 M 100,0 L 100,400 M 200,0 L 200,400 M 300,0 L 300,400 M 400,0 L 400,400" stroke="rgba(171, 117, 83, 0.05)" strokeWidth="1" />
                  
                  {/* Route connecting line */}
                  <line x1={shopX} y1={shopY} x2={pinX} y2={pinY} stroke="rgba(234, 179, 8, 0.15)" strokeWidth="6" strokeLinecap="round" />
                  <line x1={shopX} y1={shopY} x2={pinX} y2={pinY} stroke="#dc2626" strokeWidth="2.5" strokeDasharray="6 6" />

                  {/* Shop Anchor */}
                  <g transform={`translate(${shopX - 12}, ${shopY - 12})`}>
                    <circle cx="12" cy="12" r="16" fill="rgba(185,28,28,0.2)" />
                    <circle cx="12" cy="12" r="8" fill="#b91c1c" />
                    <text x="12" y="15" fontSize="8" fill="white" fontWeight="black" textAnchor="middle">🏠</text>
                  </g>

                  {/* Customer Pin Anchor */}
                  <g transform={`translate(${pinX - 10}, ${pinY - 24})`}>
                    <ellipse cx="10" cy="24" rx="4" ry="1.5" fill="rgba(0,0,0,0.4)" />
                    <path d="M10 2C6.58 2 4 4.58 4 8c0 4.25 6 12 6 12s6-7.75 6-12c0-3.42-2.58-6-6-6z" fill="#dc2626" stroke="white" strokeWidth="0.5" />
                  </g>

                  {/* Dynamic Rider dot (only moves during delivering stage) */}
                  {currentStatus === 'delivering' && (
                    <g transform={`translate(${currentRiderX - 15}, ${currentRiderY - 15})`}>
                      <circle cx="15" cy="15" r="14" fill="rgba(234, 179, 8, 0.4)" className="animate-ping" />
                      <circle cx="15" cy="15" r="10" fill="#eab308" stroke="white" strokeWidth="1" />
                      <text x="15" y="18" fontSize="10" textAnchor="middle">🛵</text>
                    </g>
                  )}
                </svg>

                <div className="absolute top-2 left-2 px-2.5 py-1 rounded bg-brand-brown-950/80 border border-brand-brown-400/20 text-[9px] text-brand-yellow-400 font-bold uppercase tracking-wider">
                  แผนที่แสดงตำแหน่งคนขับเรียลไทม์
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: DETAILED ORDER SLIP / INVOICE */}
        <div className="lg:col-span-5">
          <div className="glass-panel rounded-2xl p-5 border border-brand-brown-400/15 shadow-xl flex flex-col gap-4">
            <h4 className="font-bold text-base text-white border-b border-brand-brown-400/10 pb-3 mb-1">
              สรุปรายการอาหารสั่งซื้อ
            </h4>

            {/* Items list */}
            <div className="flex flex-col gap-3 max-h-[220px] overflow-y-auto pr-1">
              {orderData.items.map((item) => (
                <div key={item.menuItem.id} className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-brand-yellow-400 font-black font-mono w-5">
                      {item.quantity}x
                    </span>
                    <span className="text-brand-brown-100 truncate max-w-[150px] sm:max-w-[180px]">
                      {item.menuItem.name}
                    </span>
                  </div>
                  <strong className="text-white">
                    ฿{item.menuItem.price * item.quantity}
                  </strong>
                </div>
              ))}
            </div>

            {/* Calculations breakdown details */}
            <div className="border-t border-brand-brown-400/10 pt-3 flex flex-col gap-2.5 text-xs text-brand-brown-200">
              <div className="flex justify-between">
                <span>ราคารวมย่อย</span>
                <span>฿{orderData.subtotal}</span>
              </div>
              {orderData.discount > 0 && (
                <div className="flex justify-between text-brand-yellow-400">
                  <span>ส่วนลดรวมพิเศษ</span>
                  <strong>-฿{orderData.discount}</strong>
                </div>
              )}
              <div className="flex justify-between">
                <span>ภาษีมูลค่าเพิ่ม (VAT 7%)</span>
                <span>฿{orderData.vat}</span>
              </div>
              <div className="flex justify-between">
                <span>ค่าจัดส่งเดลิเวอรี่</span>
                <span className={orderData.deliveryFee === 0 ? 'text-emerald-400 font-bold' : ''}>
                  {orderData.deliveryFee === 0 ? 'ส่งฟรี' : `฿${orderData.deliveryFee}`}
                </span>
              </div>
            </div>

            {/* Total */}
            <div className="border-t border-brand-brown-400/10 pt-3 mt-1 flex justify-between items-baseline">
              <span className="text-sm font-bold text-white">ยอดสุทธิที่ชำระแล้ว</span>
              <span className="text-xl font-black text-brand-yellow-400">฿{orderData.total}</span>
            </div>

            {/* Recipient Address Details card if Delivery */}
            {orderData.address && (
              <div className="border-t border-brand-brown-400/10 pt-4 mt-2 text-xs text-brand-brown-200 flex flex-col gap-2 bg-brand-brown-950/30 p-3 rounded-xl border border-brand-brown-400/5">
                <p className="font-bold text-white flex items-center gap-1">
                  <MapPin size={13} className="text-brand-red-500" /> ที่อยู่ผู้รับสำหรับการจัดส่ง
                </p>
                <p className="text-white font-medium">{orderData.address.name} ({orderData.address.phone})</p>
                <p className="leading-relaxed">
                  บ้านเลขที่ {orderData.address.houseNo} {orderData.address.street} แขวง{orderData.address.subdistrict} เขต{orderData.address.district} จังหวัด{orderData.address.province} {orderData.address.zipcode}
                </p>
                {orderData.address.note && (
                  <p className="italic text-brand-brown-300 leading-normal">
                    * โน้ตคนขับ: {orderData.address.note}
                  </p>
                )}
              </div>
            )}

            {/* Payment Method Details Badge */}
            <div className="flex justify-between items-center text-xs p-3 rounded-xl bg-brand-brown-950/50 mt-1 border border-brand-brown-400/5">
              <span className="text-brand-brown-200">ช่องทางการชำระเงิน:</span>
              <strong className="text-white flex items-center gap-1.5 font-bold">
                📱 {orderData.paymentMethod}
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
