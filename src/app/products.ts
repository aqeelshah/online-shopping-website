export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  description: string;
  initials: string;
  gradient: string;
  badge?: string;
}

export const PRODUCTS: Product[] = [
  { id: 1, name: 'Wireless Noise-Cancelling Headphones', category: 'Electronics', price: 899, oldPrice: 1299, rating: 4.8, reviews: 214, description: 'Bluetooth 5.3, 40-hour battery and crystal-clear calls.', initials: 'WH', gradient: 'linear-gradient(135deg,#2563eb,#7c3aed)', badge: 'Best seller' },
  { id: 2, name: 'Smart Watch Series 5', category: 'Electronics', price: 1499, oldPrice: 1899, rating: 4.7, reviews: 168, description: 'Health tracking, GPS and a bright always-on display.', initials: 'SW', gradient: 'linear-gradient(135deg,#0f766e,#22c55e)' },
  { id: 3, name: 'Ceramic Dinner Set — 16 Pieces', category: 'Home', price: 549, rating: 4.9, reviews: 96, description: 'Modern stoneware for everyday meals and guests.', initials: 'CD', gradient: 'linear-gradient(135deg,#ea580c,#f59e0b)', badge: 'New' },
  { id: 4, name: 'Ergonomic Office Chair', category: 'Home', price: 1799, oldPrice: 2399, rating: 4.6, reviews: 143, description: 'Adjustable lumbar support and breathable mesh back.', initials: 'OC', gradient: 'linear-gradient(135deg,#334155,#64748b)' },
  { id: 5, name: 'Classic Cotton Hoodie', category: 'Fashion', price: 399, oldPrice: 549, rating: 4.7, reviews: 301, description: 'Soft organic cotton with a relaxed, modern fit.', initials: 'CH', gradient: 'linear-gradient(135deg,#be185d,#f472b6)' },
  { id: 6, name: 'Running Shoes AirFlex', category: 'Fashion', price: 999, rating: 4.8, reviews: 257, description: 'Lightweight cushioning for daily runs and training.', initials: 'RS', gradient: 'linear-gradient(135deg,#dc2626,#fb923c)', badge: 'Popular' },
  { id: 7, name: 'Adjustable Dumbbell Set', category: 'Fitness', price: 1199, oldPrice: 1499, rating: 4.9, reviews: 88, description: 'Space-saving weights from 2.5 kg to 24 kg.', initials: 'AD', gradient: 'linear-gradient(135deg,#065f46,#34d399)' },
  { id: 8, name: 'Yoga Mat Pro', category: 'Fitness', price: 299, rating: 4.6, reviews: 176, description: 'Extra grip, 6 mm cushioning and carry strap included.', initials: 'YM', gradient: 'linear-gradient(135deg,#6d28d9,#38bdf8)' },
];
