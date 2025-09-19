export interface Product {
  id: number;
  name: string;
  price: number;
  category: 'smartphones' | 'gadgets' | 'laptops';
  description: string;
  image: string;
  specs?: string[];
}

export const products: Product[] = [
  // Smartphones
  {
    id: 1,
    name: 'iPhone 14 Pro Max (256GB)',
    price: 1150000,
    category: 'smartphones',
    description: 'The latest iPhone with Pro camera system and A16 Bionic chip',
    image: 'https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/59/0604123/1.jpg?0716',
    specs: ['256GB Storage', 'A16 Bionic Chip', 'Pro Camera System', 'Face ID']
  },
  {
    id: 2,
    name: 'Samsung Galaxy S23 Ultra (12GB/512GB)',
    price: 1050000,
    category: 'smartphones',
    description: 'Premium Android smartphone with S Pen and advanced camera',
    image: 'https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/10/9017214/2.jpg?3339',
    specs: ['12GB RAM', '512GB Storage', 'S Pen', '200MP Camera']
  },
  {
    id: 3,
    name: 'Infinix Zero Ultra',
    price: 420000,
    category: 'smartphones',
    description: 'High-performance smartphone with fast charging',
    image: 'https://www.naijaandroidarena.com/wp-content/uploads/2024/07/infinix-zero-ultra-full-specs-naija-android-arena',
    specs: ['8GB RAM', '256GB Storage', '180W Fast Charging', '200MP Camera']
  },
  {
    id: 4,
    name: 'Tecno Phantom X2 Pro',
    price: 820000,
    category: 'smartphones',
    description: 'Flagship smartphone with premium design and performance',
    image: 'https://www.naijaandroidarena.com/wp-content/uploads/2024/07/tecno-phantom-x2-pro-full-specs-naija-android-arena-copy.jpg',
    specs: ['12GB RAM', '256GB Storage', '50MP Camera', 'Fast Charging']
  },
  {
    id: 5,
    name: 'Xiaomi 13 Pro',
    price: 870000,
    category: 'smartphones',
    description: 'Premium Android device with Leica camera system',
    image: 'https://i02.appmifile.com/525_operatorx_operatorx_xm/22/02/2023/a83af85dd46f847a59a5ffecd1186d16.jpg?q=100',
    specs: ['12GB RAM', '512GB Storage', 'Leica Camera', '120W Charging']
  },

  // Gadgets & Accessories
  {
    id: 6,
    name: 'Apple AirPods Pro',
    price: 400000,
    category: 'gadgets',
    description: 'Wireless earbuds with active noise cancellation',
    image: 'https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/48/9105314/2.jpg?1993',
    specs: ['Active Noise Cancellation', 'Spatial Audio', 'Wireless Charging', 'H1 Chip']
  },
  {
    id: 7,
    name: 'Samsung Galaxy Watch 6',
    price: 430000,
    category: 'gadgets',
    description: 'Advanced smartwatch with health monitoring',
    image: 'https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/73/5996103/1.jpg?9916',
    specs: ['Health Monitoring', 'GPS', 'Water Resistant', 'Long Battery Life']
  },
  {
    id: 8,
    name: 'Anker PowerCore 20,000mAh',
    price: 63500,
    category: 'gadgets',
    description: 'High-capacity portable power bank',
    image: 'https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/10/8746014/1.jpg?5123',
    specs: ['20,000mAh Capacity', 'Fast Charging', 'Multiple Ports', 'LED Display']
  },
  {
    id: 9,
    name: 'Wireless Earbuds (Noise Cancelling)',
    price: 172000,
    category: 'gadgets',
    description: 'Premium wireless earbuds with noise cancellation',
    image: 'https://www.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw888a608a/1.JBL_Tune%20Flex_Product%20Image_Hero_Blue.png?sw=535&sh=535',
    specs: ['Noise Cancellation', 'Wireless', 'Long Battery', 'Premium Sound']
  },
  {
    id: 10,
    name: 'Smart Home WiFi Camera',
    price: 72000,
    category: 'gadgets',
    description: 'HD security camera with WiFi connectivity',
    image: 'https://static.tp-link.com/upload/image-header/Tapo_C660_KIT_EU_1.0_overview_01_normal_20250408025749t.png',
    specs: ['HD Recording', 'WiFi Connected', 'Night Vision', 'Mobile App']
  },

  // Laptops
  {
    id: 11,
    name: 'Apple MacBook Pro 14" M3 Pro (512GB)',
    price: 2850000,
    category: 'laptops',
    description: 'Professional laptop with M3 Pro chip and Liquid Retina XDR display',
    image: 'https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/91/2178772/1.jpg?1191',
    specs: ['M2 Pro Chip', '512GB SSD', '14" Liquid Retina XDR', '16GB RAM']
  },
  {
    id: 12,
    name: 'Dell XPS 13 (Core i7, 16GB RAM, 512GB SSD)',
    price: 2500000,
    category: 'laptops',
    description: 'Ultra-thin laptop with premium design and performance',
    image: 'https://control.spop.com.ng/pages/uploads/product/2024-08-05-nTLmSVbjiUlkI1Pu90cB/IMG-20240803-WA0172.jpg',
    specs: ['Intel Core i7', '16GB RAM', '512GB SSD', '13.4" Display']
  },
  {
    id: 13,
    name: 'HP Spectre x360 (Core i7, 16GB RAM, 1TB SSD)',
    price: 1450000,
    category: 'laptops',
    description: 'Convertible laptop with 2-in-1 design and premium features',
    image: 'https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/70/8143093/1.jpg?8325',
    specs: ['Intel Core i7', '16GB RAM', '1TB SSD', '2-in-1 Design']
  },
  {
    id: 14,
    name: 'Asus ZenBook 14 (Ryzen 7, 16GB RAM, 512GB SSD)',
    price: 1850000,
    category: 'laptops',
    description: 'Lightweight laptop with AMD Ryzen processor',
    image: 'https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/52/8354642/1.jpg?6745',
    specs: ['AMD Ryzen 7', '16GB RAM', '512GB SSD', '14" Display']
  },
  {
    id: 15,
    name: 'Lenovo ThinkPad X1 Carbon',
    price: 2380000,
    category: 'laptops',
    description: 'Business laptop with exceptional durability and performance',
    image: 'https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/47/1526814/1.jpg?2847',
    specs: ['Intel Core i7', '16GB RAM', '512GB SSD', 'Business Grade']
  }
];

export const getProductById = (id: number): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category === category);
};
