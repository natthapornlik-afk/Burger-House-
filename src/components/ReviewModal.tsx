import React, { useState, useRef } from 'react';
import { Star, Upload, Image as ImageIcon, X, Smile, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitReview: (rating: number, comment: string, photo: string | null) => void;
}

const STAR_LABELS = ['แย่มาก', 'พอใช้', 'ปานกลาง', 'อร่อยถูกใจ!', 'อร่อยยอดเยี่ยมที่สุด! 🍔✨'];

const PRESET_FOOD_PHOTOS = [
  { id: 'p1', label: 'ชีสเบอร์เกอร์ฉ่ำๆ', url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&auto=format&fit=crop&q=80' },
  { id: 'p2', label: 'เฟรนช์ฟรายส์เหลืองทอง', url: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300&auto=format&fit=crop&q=80' },
  { id: 'p3', label: 'บราวนี่โฮมเมด', url: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=300&auto=format&fit=crop&q=80' },
];

export default function ReviewModal({ isOpen, onClose, onSubmitReview }: ReviewModalProps) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Drag and drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          setCustomPhotoUrl(uploadEvent.target.result as string);
          setSelectedPhoto(null); // Clear presets if custom uploaded
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleManualUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          setCustomPhotoUrl(uploadEvent.target.result as string);
          setSelectedPhoto(null);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePresetSelect = (url: string) => {
    setSelectedPhoto(url);
    setCustomPhotoUrl(null); // Clear custom if preset selected
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalPhoto = customPhotoUrl || selectedPhoto;
    onSubmitReview(rating, comment, finalPhoto);
    
    // Reset states
    setRating(5);
    setComment('');
    setSelectedPhoto(null);
    setCustomPhotoUrl(null);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-brand-brown-950/85 backdrop-blur-md" onClick={onClose} />

      <div className="relative w-full max-w-lg bg-brand-brown-950 border border-brand-brown-400/20 rounded-3xl shadow-2xl p-6 overflow-hidden z-10 max-h-[90vh] overflow-y-auto">
        {/* Glow effect */}
        <div className="absolute -top-16 -right-16 w-32 h-32 bg-brand-yellow-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-brand-red-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex justify-between items-center border-b border-brand-brown-400/10 pb-3 mb-5">
          <h3 className="font-bold text-lg text-white flex items-center gap-2">
            <Smile className="text-brand-yellow-500" size={22} />
            รีวิวความอร่อยของคุณ 🍔
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center bg-brand-brown-900 text-brand-brown-200 hover:text-white cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* STAR RATING PICKER */}
          <div className="text-center bg-brand-brown-900/30 border border-brand-brown-400/5 p-4 rounded-2xl">
            <p className="text-xs text-brand-brown-200 mb-2">ให้คะแนนเบอร์เกอร์และบริการของเรา</p>
            <div className="flex justify-center gap-2 mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(null)}
                  onClick={() => setRating(star)}
                  className="p-1 cursor-pointer transition-transform active:scale-90"
                >
                  <Star
                    size={32}
                    className={`transition-colors ${
                      (hoverRating !== null ? star <= hoverRating : star <= rating)
                        ? 'fill-brand-yellow-500 text-brand-yellow-500'
                        : 'text-brand-brown-400 fill-transparent'
                    }`}
                  />
                </button>
              ))}
            </div>
            <p className="text-xs font-bold text-brand-yellow-400 h-4">
              {STAR_LABELS[(hoverRating !== null ? hoverRating : rating) - 1]}
            </p>
          </div>

          {/* TEXT COMMENTS TEXTAREA */}
          <div>
            <label className="text-[10px] text-brand-brown-200 uppercase tracking-wider block mb-1.5">
              ความคิดเห็นของคุณ (ช่วยปรับปรุงรสชาติต่อไป)
            </label>
            <textarea
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full px-3.5 py-3 bg-brand-brown-950/60 border border-brand-brown-400/30 text-white rounded-xl text-sm focus:outline-none focus:border-brand-yellow-500 h-24 resize-none placeholder-brand-brown-400/70"
              placeholder="อร่อยประทับใจส่วนไหน หรือแนะนำคำติชมเพิ่มได้เลยครับ..."
            />
          </div>

          {/* DRAG-AND-DROP FILE UPLOAD & PRESETS */}
          <div>
            <label className="text-[10px] text-brand-brown-200 uppercase tracking-wider block mb-2">
              แนบรูปความอร่อยของคุณ (สามารถอัปโหลดภาพจริง หรือเลือกรูปภาพอาหารจำลองของเรา)
            </label>

            {/* PRESET SAMPLES */}
            <div className="flex gap-3 mb-3">
              {PRESET_FOOD_PHOTOS.map((ph) => {
                const isSelected = selectedPhoto === ph.url;
                return (
                  <button
                    key={ph.id}
                    type="button"
                    onClick={() => handlePresetSelect(ph.url)}
                    className={`relative flex-1 aspect-16/9 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                      isSelected 
                        ? 'border-brand-yellow-500 ring-2 ring-brand-yellow-500/30 scale-98' 
                        : 'border-brand-brown-400/20 hover:border-brand-brown-400/50'
                    }`}
                  >
                    <img src={ph.url} alt={ph.label} className="w-full h-full object-cover" />
                    <div className="absolute inset-x-0 bottom-0 bg-brand-brown-950/80 py-0.5 text-[8px] text-center font-bold truncate">
                      {ph.label}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* DRAG AND DROP ZONE */}
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`w-full py-5 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors ${
                dragActive 
                  ? 'border-brand-yellow-500 bg-brand-yellow-500/5' 
                  : customPhotoUrl 
                    ? 'border-emerald-500 bg-emerald-500/5' 
                    : 'border-brand-brown-400/25 hover:border-brand-brown-400/40 bg-brand-brown-900/10'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleManualUpload}
                className="hidden"
              />

              {customPhotoUrl ? (
                <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-emerald-500/30 group">
                  <img src={customPhotoUrl} alt="Uploaded preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCustomPhotoUrl(null);
                    }}
                    className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-brand-red-600 text-white flex items-center justify-center hover:bg-brand-red-500"
                  >
                    <X size={10} />
                  </button>
                </div>
              ) : selectedPhoto ? (
                <div className="flex items-center gap-2 text-brand-yellow-400 font-bold text-xs bg-brand-yellow-500/15 border border-brand-yellow-500/20 px-3 py-1.5 rounded-lg">
                  <CheckCircle2 size={13} />
                  <span>เลือกรูปจำลอง {PRESET_FOOD_PHOTOS.find(p => p.url === selectedPhoto)?.label} แล้ว</span>
                </div>
              ) : (
                <>
                  <Upload className="text-brand-brown-300" size={24} />
                  <p className="text-xs text-brand-brown-100 font-medium">ลากไฟล์ภาพมาที่นี่ หรือคลิกเพื่ออัปโหลด</p>
                  <p className="text-[9px] text-brand-brown-300">รองรับไฟล์ JPG, PNG และ GIF</p>
                </>
              )}
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="w-full py-4 mt-2 rounded-xl bg-brand-yellow-500 hover:bg-brand-yellow-400 text-brand-brown-950 font-black text-sm sm:text-base shadow-lg transition-all active:scale-98 cursor-pointer flex items-center justify-center gap-2"
          >
            ส่งรีวิวคะแนนความอร่อย
          </button>
        </form>
      </div>
    </div>
  );
}
