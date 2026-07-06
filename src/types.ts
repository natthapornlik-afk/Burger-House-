export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: 'beef' | 'chicken' | 'pork' | 'fish' | 'veggie' | 'sides' | 'drinks' | 'desserts';
  image: string;
  isBestseller?: boolean;
  isNew?: boolean;
  description: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface Address {
  name: string;
  phone: string;
  houseNo: string;
  street: string;
  subdistrict: string;
  district: string;
  province: string;
  zipcode: string;
  note: string;
}

export type OrderStatus = 'received' | 'preparing' | 'rider_pickup' | 'delivering' | 'delivered';

export interface Rider {
  name: string;
  phone: string;
  avatar: string;
  lat: number;
  lng: number;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed' | 'freeship';
  value: number;
  minOrder?: number;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}
