import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Navigation, Compass, Star, Home, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

interface MapPickerProps {
  onLocationSelected: (distance: number, addressNotes: string) => void;
  selectedDistance: number;
}

// Fixed landmarks of Bangkok to make the map look extremely authentic and beautiful!
const LANDMARKS = [
  { name: 'วัดพระแก้ว (Grand Palace)', x: 120, y: 180, type: 'temple' },
  { name: 'สยามพารากอน (Siam Paragon)', x: 380, y: 220, type: 'mall' },
  { name: 'สวนลุมพินี (Lumpini Park)', x: 400, y: 380, type: 'park' },
  { name: 'เยาวราช (Chinatown)', x: 220, y: 310, type: 'food' },
  { name: 'อนุสาวรีย์ชัยสมรภูมิ', x: 310, y: 100, type: 'landmark' },
];

export default function MapPicker({ onLocationSelected, selectedDistance }: MapPickerProps) {
  const mapRef = useRef<SVGSVGElement | null>(null);
  const [pin, setPin] = useState<{ x: number; y: number }>({ x: 310, y: 280 }); // Default nearby
  const [isLocating, setIsLocating] = useState(false);
  const [hoveredLandmark, setHoveredLandmark] = useState<string | null>(null);

  const shopX = 250;
  const shopY = 250; // Burger House is at center

  // Calculate distance in kilometers
  const calculateDistance = (x1: number, y1: number, x2: number, y2: number) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const pixelDistance = Math.sqrt(dx * dx + dy * dy);
    // Scale: 250 pixels = 10 km (0.04 km per pixel)
    const km = pixelDistance * 0.04;
    return parseFloat(km.toFixed(1));
  };

  useEffect(() => {
    const dist = calculateDistance(shopX, shopY, pin.x, pin.y);
    onLocationSelected(dist, `พิกัดจัดส่ง (${pin.x.toFixed(0)}, ${pin.y.toFixed(0)})`);
  }, [pin]);

  const handleMapClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!mapRef.current) return;
    const rect = mapRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Scale relative to SVG viewbox (500x500)
    const svgX = (x / rect.width) * 500;
    const svgY = (y / rect.height) * 500;
    
    setPin({ x: svgX, y: svgY });
  };

  const handleUseCurrentLocation = () => {
    setIsLocating(true);
    setTimeout(() => {
      // Simulate highly accurate locating with some variance
      const randomAngle = Math.random() * Math.PI * 2;
      // Distance between 1.5 to 6 km (approx 40 to 150 pixels)
      const radiusPixels = 40 + Math.random() * 110;
      const targetX = shopX + Math.cos(randomAngle) * radiusPixels;
      const targetY = shopY + Math.sin(randomAngle) * radiusPixels;

      setPin({
        x: Math.max(20, Math.min(480, targetX)),
        y: Math.max(20, Math.min(480, targetY)),
      });
      setIsLocating(false);
    }, 1200);
  };

  const currentDistance = calculateDistance(shopX, shopY, pin.x, pin.y);

  // Determine delivery fee tier
  const getDeliveryFee = (dist: number) => {
    if (dist <= 3) return 30;
    if (dist <= 5) return 40;
    if (dist <= 8) return 60;
    return 80;
  };

  return (
    <div className="w-full bg-brand-brown-950/80 rounded-2xl p-4 border border-brand-brown-400/20 shadow-2xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
        <div>
          <h4 className="font-semibold text-lg text-brand-yellow-400 flex items-center gap-2">
            <MapPin className="text-brand-red-500 animate-pulse" size={20} />
            เลือกพิกัดจัดส่ง (เดลิเวอรี่)
          </h4>
          <p className="text-xs text-brand-brown-200">
            คลิกบนแผนที่เพื่อปักหมุดที่อยู่จัดส่งของคุณ ระบบจะคำนวณระยะทางทันที
          </p>
        </div>
        <button
          onClick={handleUseCurrentLocation}
          disabled={isLocating}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-red-600 hover:bg-brand-red-500 disabled:bg-brand-red-800 text-white rounded-lg text-xs font-medium shadow-md transition-all active:scale-95 cursor-pointer whitespace-nowrap"
        >
          {isLocating ? (
            <RefreshCw className="animate-spin" size={14} />
          ) : (
            <Navigation size={14} />
          )}
          {isLocating ? 'กำลังหาตำแหน่ง...' : 'ใช้ตำแหน่งปัจจุบัน'}
        </button>
      </div>

      {/* Styled Interactive SVG Map */}
      <div className="relative w-full aspect-square max-w-[420px] mx-auto bg-[#1b100b] rounded-xl overflow-hidden border-2 border-brand-brown-500/30">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ab7553_1px,transparent_1px),linear-gradient(to_bottom,#ab7553_1px,transparent_1px)] bg-[size:20px_20px]" />

        <svg
          ref={mapRef}
          viewBox="0 0 500 500"
          className="w-full h-full cursor-crosshair select-none relative z-10"
          onClick={handleMapClick}
        >
          {/* 1. Chao Phraya River Representation (Winding beautiful SVG path) */}
          <path
            d="M 50,0 Q 80,100 130,160 T 150,280 T 90,380 T 110,500"
            fill="none"
            stroke="rgba(30, 64, 175, 0.45)"
            strokeWidth="32"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 50,0 Q 80,100 130,160 T 150,280 T 90,380 T 110,500"
            fill="none"
            stroke="rgba(59, 130, 246, 0.3)"
            strokeWidth="20"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* 2. Simplified Road Network */}
          {/* Main Ring Road */}
          <circle
            cx="250"
            cy="250"
            r="160"
            fill="none"
            stroke="rgba(171, 117, 83, 0.15)"
            strokeWidth="12"
          />
          <circle
            cx="250"
            cy="250"
            r="160"
            fill="none"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="2"
            strokeDasharray="6 6"
          />

          {/* Major Grid Roads */}
          <line x1="250" y1="0" x2="250" y2="500" stroke="rgba(171, 117, 83, 0.12)" strokeWidth="8" />
          <line x1="0" y1="250" x2="500" y2="250" stroke="rgba(171, 117, 83, 0.12)" strokeWidth="8" />
          <line x1="50" y1="50" x2="450" y2="450" stroke="rgba(171, 117, 83, 0.08)" strokeWidth="4" />
          <line x1="50" y1="450" x2="450" y2="50" stroke="rgba(171, 117, 83, 0.08)" strokeWidth="4" />

          {/* 3. Landmarks */}
          {LANDMARKS.map((lm, idx) => (
            <g
              key={idx}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredLandmark(lm.name)}
              onMouseLeave={() => setHoveredLandmark(null)}
              onClick={(e) => {
                e.stopPropagation();
                setPin({ x: lm.x, y: lm.y });
              }}
            >
              <circle
                cx={lm.x}
                cy={lm.y}
                r="6"
                className="fill-brand-brown-300 hover:fill-brand-yellow-400 transition-colors"
              />
              <circle
                cx={lm.x}
                cy={lm.y}
                r="12"
                className="fill-transparent stroke-brand-brown-400/20 stroke-1 hover:stroke-brand-yellow-400/50 transition-colors"
              />
            </g>
          ))}

          {/* 4. Connection Route from Burger House to Delivery Pin (Active pulsing line!) */}
          <path
            d={`M ${shopX},${shopY} L ${pin.x},${pin.y}`}
            fill="none"
            stroke="#ef4444"
            strokeWidth="3"
            strokeLinecap="round"
            className="opacity-80"
          />
          <path
            d={`M ${shopX},${shopY} L ${pin.x},${pin.y}`}
            fill="none"
            stroke="#facc15"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="8 8"
            className="animate-[dash_1.5s_linear_infinite]"
            style={{
              animationName: 'dash',
              animationDuration: '1.5s',
              animationTimingFunction: 'linear',
              animationIterationCount: 'infinite',
            }}
          />

          {/* 5. Burger House Shop Anchor (Center 🏠) */}
          <g transform={`translate(${shopX - 18}, ${shopY - 18})`}>
            {/* Soft glowing concentric pulses */}
            <circle
              cx="18"
              cy="18"
              r="24"
              fill="rgba(234, 179, 8, 0.15)"
              className="animate-ping"
              style={{ animationDuration: '3s' }}
            />
            <circle
              cx="18"
              cy="18"
              r="16"
              fill="rgba(185, 28, 28, 0.8)"
              className="shadow-lg"
            />
            {/* Little Home Icon inside */}
            <path
              d="M 18,10 L 26,17 L 24,17 L 24,25 L 20,25 L 20,21 L 16,21 L 16,25 L 12,25 L 12,17 L 10,17 Z"
              fill="white"
            />
          </g>

          {/* 6. Delivery Pin (Bouncy animated marker) */}
          <g transform={`translate(${pin.x - 12}, ${pin.y - 28})`} className="pointer-events-none">
            {/* Shadow under the pin */}
            <ellipse
              cx="12"
              cy="28"
              rx="6"
              ry="2"
              fill="rgba(0, 0, 0, 0.4)"
            />
            {/* Bouncing pin shape */}
            <path
              d="M12 2C7.58 2 4 5.58 4 10c0 5.25 8 16 8 16s8-10.75 8-16c0-4.42-3.58-8-8-8zm0 11c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"
              fill="#ef4444"
              stroke="#ffffff"
              strokeWidth="1"
            />
          </g>
        </svg>

        {/* Legend Overlay */}
        <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between glass-panel px-3 py-1.5 rounded-lg text-[10px] text-brand-brown-100 z-20 pointer-events-none">
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-red-600 inline-block" />
            <span>Burger House (ร้าน)</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-yellow-400 inline-block animate-pulse" />
            <span>เส้นทางส่งด่วน</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-red-500 inline-block" />
            <span>พิกัดของคุณ</span>
          </div>
        </div>

        {/* Floating Hover Label for Landmarks */}
        {hoveredLandmark && (
          <div className="absolute top-2 left-2 glass-panel px-2 py-1 rounded text-[10px] text-brand-yellow-400 font-medium z-20 transition-all pointer-events-none">
            {hoveredLandmark}
          </div>
        )}
      </div>

      {/* Stats Display */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="glass-card rounded-xl p-3 text-center border border-brand-brown-500/10">
          <p className="text-[10px] text-brand-brown-300 uppercase tracking-wider">ระยะทางจัดส่ง</p>
          <p className="text-xl font-bold text-brand-yellow-400 mt-0.5">
            {currentDistance} <span className="text-xs text-white">กิโลเมตร</span>
          </p>
        </div>
        <div className="glass-card rounded-xl p-3 text-center border border-brand-brown-500/10">
          <p className="text-[10px] text-brand-brown-300 uppercase tracking-wider">ค่าจัดส่งประมาณการ</p>
          <p className="text-xl font-bold text-brand-red-500 mt-0.5">
            ฿{getDeliveryFee(currentDistance)}
          </p>
        </div>
      </div>

      {/* Styled animation keyframe inject */}
      <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -20;
          }
        }
      `}</style>
    </div>
  );
}
