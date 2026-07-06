import { MenuItem, Review, Coupon } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // Beef Burgers
  {
    id: 'b1',
    name: 'เบอร์เกอร์เนื้อคลาสสิก',
    price: 129,
    category: 'beef',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=80',
    description: 'เนื้อโคขุนย่างเตาถ่านฉ่ำๆ ประกบด้วยผักสด มะเขือเทศ และซอสสูตรพิเศษ',
  },
  {
    id: 'b2',
    name: 'ชีสเบอร์เกอร์เนื้อ',
    price: 149,
    category: 'beef',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&auto=format&fit=crop&q=80',
    isBestseller: true,
    description: 'เนื้อโคขุนฉ่ำๆ ท็อปด้วยเชดด้าชีสเยิ้มๆ หัวหอมใหญ่คาราเมลไลซ์ และแตงกวาดอง',
  },
  {
    id: 'b3',
    name: 'ดับเบิ้ลเบอร์เกอร์เนื้อ',
    price: 199,
    category: 'beef',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&auto=format&fit=crop&q=80',
    isNew: true,
    description: 'จัดหนักด้วยเนื้อบดสไลด์หนา 2 ชิ้น ชีส 2 แผ่น อร่อยเต็มคำฟินจุใจ',
  },
  {
    id: 'b4',
    name: 'เบอร์เกอร์เนื้อบาร์บีคิว',
    price: 189,
    category: 'beef',
    image: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?w=500&auto=format&fit=crop&q=80',
    description: 'เนื้อย่างพรีเมียมราดซอสบาร์บีคิวรสเข้มข้น หอมกลิ่นรมควัน ท็อปด้วยหอมทอดกรอบ',
  },
  {
    id: 'b5',
    name: 'เบอร์เกอร์เนื้อซีฟู้ด',
    price: 209,
    category: 'beef',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=500&auto=format&fit=crop&q=80',
    description: 'ผสมผสานความอร่อยของเนื้อย่างพรีเมียมและกุ้งทอดกรอบซอสทาร์ทาร์พิเศษ',
  },

  // Chicken Burgers
  {
    id: 'c1',
    name: 'เบอร์เกอร์ไก่กรอบ',
    price: 139,
    category: 'chicken',
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?w=500&auto=format&fit=crop&q=80',
    description: 'สะโพกไก่ชุบแป้งทอดกรอบนอกนุ่มใน ผักกาดแก้วกรอบๆ และมายองเนสรสกลมกล่อม',
  },
  {
    id: 'c2',
    name: 'เบอร์เกอร์ไก่รสเผ็ด',
    price: 149,
    category: 'chicken',
    image: 'https://images.unsplash.com/photo-1513185158878-8d8c2a2a3da3?w=500&auto=format&fit=crop&q=80',
    isBestseller: true,
    description: 'ไก่ทอดสไตล์สไปซี่รสจัดจ้านสะใจคนไทย เสิร์ฟพร้อมผักและซอสเผ็ดสูตรลับ',
  },
  {
    id: 'c3',
    name: 'เบอร์เกอร์ไก่เทอริยากิ',
    price: 159,
    category: 'chicken',
    image: 'https://images.unsplash.com/photo-1610440042657-612c34d95e9f?w=500&auto=format&fit=crop&q=80',
    description: 'ไก่ย่างซอสเทอริยากิหวานเค็มกำลังดีสไตล์ญี่ปุ่น พร้อมกะหล่ำปลีซอยละเอียด',
  },
  {
    id: 'c4',
    name: 'ชีสไก่เบอร์เกอร์',
    price: 159,
    category: 'chicken',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=80',
    description: 'ไก่ทอดกรอบทองซ้อนด้วยเชดด้าชีสแท้แผ่นหนาเยิ้มๆ ผักสดสะอาด',
  },

  // Pork Burgers
  {
    id: 'p1',
    name: 'เบอร์เกอร์หมูคลาสสิก',
    price: 129,
    category: 'pork',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=80',
    description: 'เนื้อหมูบดปรุงรสกลมกล่อม ย่างจนหอมกรุ่น ประกบด้วยมะเขือเทศและผักกาดหอม',
  },
  {
    id: 'p2',
    name: 'เบอร์เกอร์หมูบาร์บีคิว',
    price: 149,
    category: 'pork',
    image: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=500&auto=format&fit=crop&q=80',
    isBestseller: true,
    description: 'หมูบดย่างถ่านซอสบาร์บีคิวรมควัน รสชาติกลมกล่อมเค็มหวานลงตัว',
  },
  {
    id: 'p3',
    name: 'เบอร์เกอร์หมูสองชั้น',
    price: 179,
    category: 'pork',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=80',
    isNew: true,
    description: 'เนื้อหมูย่างสไลด์ 2 ชั้นสะใจ เต็มคราบด้วยซอสและมายองเนสหนานุ่ม',
  },
  {
    id: 'p4',
    name: 'ชีสพอร์คเบอร์เกอร์',
    price: 149,
    category: 'pork',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&auto=format&fit=crop&q=80',
    description: 'เบอร์เกอร์หมูชีสเยิ้มหอมกรุ่น วัตถุดิบโฮมเมดคัดสรรมาอย่างดีเยี่ยม',
  },

  // Fish Burgers
  {
    id: 'f1',
    name: 'เบอร์เกอร์ปลาคลาสสิก',
    price: 149,
    category: 'fish',
    image: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=500&auto=format&fit=crop&q=80',
    description: 'เนื้อปลาชุบขนมปังทอดสีเหลืองทอง กรอบนอกเนื้อนุ่มด้านใน ราดซอสทาร์ทาร์เข้มข้น',
  },
  {
    id: 'f2',
    name: 'ชีสปลาเบอร์เกอร์',
    price: 159,
    category: 'fish',
    image: 'https://images.unsplash.com/photo-1513185158878-8d8c2a2a3da3?w=500&auto=format&fit=crop&q=80',
    isBestseller: true,
    description: 'ปลาทอดกรอบเนื้อแน่น ท็อปด้วยแผ่นชีสพรีเมียมละลายเยิ้มกลมกลืน',
  },

  // Veggie
  {
    id: 'v1',
    name: 'เบอร์เกอร์ผักออร์แกนิก',
    price: 129,
    category: 'veggie',
    image: 'https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=500&auto=format&fit=crop&q=80',
    description: 'แผ่นแพตตี้ทำจากพืชและผักออร์แกนิกหลากสีสัน อร่อย สุขภาพดี แคลอรี่ต่ำ',
  },
  {
    id: 'v2',
    name: 'เบอร์เกอร์เห็ดพรีเมียม',
    price: 139,
    category: 'veggie',
    image: 'https://images.unsplash.com/photo-1513185158878-8d8c2a2a3da3?w=500&auto=format&fit=crop&q=80',
    description: 'เห็ดพอร์ตโตเบลโล่ย่างชิ้นโต ฉ่ำซอสบัลซามิก ท็อปด้วยชีสวีแกนและผักร็อกเก็ต',
  },

  // Sides
  {
    id: 's1',
    name: 'เฟรนช์ฟรายส์ดั้งเดิม',
    price: 59,
    category: 'sides',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&auto=format&fit=crop&q=80',
    description: 'มันฝรั่งแท้หั่นแท่งทอดกรอบนอกนุ่มใน คลุกเกลือทะเลบางๆ ทานเพลิน',
  },
  {
    id: 's2',
    name: 'เฟรนช์ฟรายส์แบบหยิก',
    price: 79,
    category: 'sides',
    image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=500&auto=format&fit=crop&q=80',
    isNew: true,
    description: 'มันฝรั่งเกลียวหยักทอดกรอบ เคี้ยวสนุก เคลือบเครื่องเทศสูตรเฉพาะหอมมัน',
  },
  {
    id: 's3',
    name: 'โทสทอดสไตล์โฮมเมด',
    price: 69,
    category: 'sides',
    image: 'https://images.unsplash.com/photo-1584776296986-6aeca7ef26f8?w=500&auto=format&fit=crop&q=80',
    description: 'ขนมปังหนานุ่มปรุงรสเนยสมุนไพร นำไปทอดกระทะจนกรอบนอกนุ่มใน ทานคู่กับดิป',
  },
  {
    id: 's4',
    name: 'นักเก็ตไก่กรอบ',
    price: 99,
    category: 'sides',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=500&auto=format&fit=crop&q=80',
    description: 'เนื้ออกไก่บดชุบแป้งทอดกรอบทอง 6 ชิ้น เสิร์ฟพร้อมซอสบาร์บีคิวสุดเข้มข้น',
  },
  {
    id: 's5',
    name: 'มอสซาเรลล่าสติ๊กชีสเยิ้ม',
    price: 99,
    category: 'sides',
    image: 'https://images.unsplash.com/photo-1531749668029-2db88e4b76c0?w=500&auto=format&fit=crop&q=80',
    isBestseller: true,
    description: 'ชีสมอสซาเรลล่าชุบเกล็ดขนมปังทอดกรอบเหลืองทอง 4 แท่ง ชีสยืดสะใจ',
  },

  // Drinks
  {
    id: 'd1',
    name: 'โคคา-โคล่า',
    price: 30,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&auto=format&fit=crop&q=80',
    description: 'น้ำอัดลมโคคา-โคล่าสูตรออริจินัล เย็นซ่าชื่นใจ เหมาะกับเบอร์เกอร์',
  },
  {
    id: 'd2',
    name: 'โค้กซีโร่',
    price: 30,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1527960659-548185c83b1c?w=500&auto=format&fit=crop&q=80',
    description: 'เครื่องดื่มโค้กสูตรไม่มีน้ำตาล ซ่าชื่นใจแคลอรี่ศูนย์',
  },
  {
    id: 'd3',
    name: 'สไปรท์',
    price: 30,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1625772291427-39f6f2a5c711?w=500&auto=format&fit=crop&q=80',
    description: 'น้ำอัดลมกลิ่นเลมอน-มะนาว ซ่า สดชื่น กระปรี้กระเปร่า',
  },
  {
    id: 'd4',
    name: 'น้ำส้มคั้นสด',
    price: 45,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=500&auto=format&fit=crop&q=80',
    description: 'น้ำส้มคั้นสดสายพันธุ์ดี มีเกล็ดส้มแท้ วิตามินซีสูง สดชื่นสุขภาพดี',
  },
  {
    id: 'd5',
    name: 'น้ำมะนาวคั้นสด',
    price: 45,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&auto=format&fit=crop&q=80',
    description: 'น้ำมะนาวคั้นสดรสชาติเปรี้ยวอมหวาน หอมกลิ่นมะนาวแท้ ดับกระหายคลายร้อน',
  },

  // Desserts
  {
    id: 'de1',
    name: 'บราวนี่ช็อกโกแลตโฮมเมด',
    price: 79,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=80',
    description: 'บราวนี่เนื้อหนึบหน้าฟิล์ม เข้มข้นรสช็อกโกแลตแท้นำเข้า ทานคู่กับไอศกรีมก็ฟิน',
  },
  {
    id: 'de2',
    name: 'เค้กลาวาช็อกโกแลต',
    price: 99,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1608220179579-3994874132a7?w=500&auto=format&fit=crop&q=80',
    isNew: true,
    description: 'เค้กช็อกโกแลตเนื้อนุ่ม อบอุ่นร้อนๆ ด้านในเป็นไส้ช็อกโกแลตไหลเยิ้มสุดฟิน',
  },
];

export const SPECIAL_BUNDLES = [
  {
    id: 'bundle1',
    name: 'ชุดสตาร์ตเตอร์ (Starter Set)',
    description: 'เบอร์เกอร์ไก่/หมูคลาสสิก + เฟรนช์ฟรายส์ดั้งเดิม + โคคา-โคล่า',
    price: 199,
    originalPrice: 218,
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=500&auto=format&fit=crop&q=80',
    items: ['p1', 's1', 'd1'], // Example fallback
  },
  {
    id: 'bundle2',
    name: 'ชุดครอบครัวฟินยกบ้าน (Family Set)',
    description: 'เบอร์เกอร์คลาสสิก 4 ชิ้น (เลือกหมู/ไก่) + เฟรนช์ฟรายส์ 4 ที่ + เครื่องดื่ม 4 แก้ว',
    price: 699,
    originalPrice: 872,
    image: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?w=500&auto=format&fit=crop&q=80',
    items: ['p1', 'p1', 'c1', 'c1', 's1', 's1', 's1', 's1', 'd1', 'd1', 'd2', 'd2'],
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'คุณสมชาย สมบัติ',
    rating: 5,
    comment: 'เบอร์เกอร์อร่อยมาก! ขนมปังนุ่ม เนื้อฉ่ำ ซอสบาร์บีคิวเข้มข้นสุดๆ แนะนำดับเบิ้ลเนื้อครับ ชิ้นใหญ่คุ้มค่ามาก',
    date: '2026-07-01',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
  },
  {
    id: 'r2',
    name: 'คุณวิภาวี รักดี',
    rating: 5,
    comment: 'วัตถุดิบสดใหม่และจัดส่งรวดเร็วมากค่ะ แพ็คกล่องมาอย่างดีชีสไม่เลอะเทอะเลย สั่งชีสพอร์คเบอร์เกอร์ อร่อยถูกใจครอบครัว',
    date: '2026-07-03',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
  },
  {
    id: 'r3',
    name: 'คุณณัฐพล ใจงาม',
    rating: 5,
    comment: 'เบอร์เกอร์โฮมเมดที่ดีที่สุดในเมือง! ชอบตัวมันฝรั่งเกลียวหยักทอดและบราวนี่โฮมเมดด้วย อร่อยคุ้มราคาส่งเร็วร้อนฉ่า',
    date: '2026-07-05',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&auto=format&fit=crop&q=80',
  },
];

export const COUPONS: Coupon[] = [
  { code: 'SERVER10', discountType: 'percentage', value: 10 },
  { code: 'FREESHIP', discountType: 'freeship', value: 0, minOrder: 0 },
  { code: 'STUDENT5', discountType: 'percentage', value: 5 },
];

export const SHOP_LOCATION = {
  lat: 13.7563, // Central Bangkok
  lng: 100.5018,
  address: 'เลขที่ 123 ถนนบำรุงเมือง แขวงศาลเจ้าพ่อเสือ เขตพระนคร กรุงเทพมหานคร 10200',
};
