import type { Business, Product, Warehouse } from '../types';
import { imageFor } from '../lib/config';

const photos = [
  'photo-1542838132-92c53300491e',
  'photo-1601050690597-df0568f70950',
  'photo-1553530666-ba11a90a0868',
  'photo-1592924357228-91a4daadcfea',
  'photo-1600185365926-3a2ce3cdb9eb',
  'photo-1587049352846-4a222e784d38',
  'photo-1528825871115-3581a5387919',
  'photo-1518843875459-f738682238a6',
  'photo-1592924357228-91a4daadcfea',
  'photo-1589923188900-85dae523342b',
];
const names = [
  'Premium Basmati Rice',
  'Ceylon Tea — Breakfast Blend',
  'Coconut Milk 400ml',
  'Canned Chickpeas',
  'Refined Sugar 1kg',
  'Sunflower Oil 1L',
  'Red Lentils',
  'Cinnamon Quills',
  'Tomato Paste',
  'Paper Carry Bags',
  'Sparkling Water',
  'All-Purpose Flour',
  'Black Pepper 100g',
  'Dishwashing Liquid',
  'Tinned Sardines',
  'Brown Rice',
  'Dried Chillies',
  'Cocoa Powder',
  'Laundry Powder',
  'Glass Storage Jars',
];
const categories = ['Pantry', 'Beverages', 'Household', 'Packaging'];
export const products: Product[] = names.map((name, i) => ({
  id: `p-${i + 1}`,
  name,
  sku: `TS-${String(1042 + i)}`,
  category: categories[i % categories.length],
  description: `Reliable wholesale stock for busy businesses. Carefully selected for consistent quality, shelf life, and everyday value.`,
  image: imageFor(`${photos[i % photos.length]}`),
  price: [
    12800, 6900, 780, 2450, 4200, 5850, 3600, 9400, 2100, 1800, 1700, 2950, 7600, 3400, 5200, 4400,
    6300, 4800, 7600, 2900,
  ][i],
  stock: 42 + i * 13,
  moq: i % 3 === 0 ? 5 : 1,
  unit: i % 3 === 0 ? 'case' : 'unit',
  packSize: i % 3 === 0 ? '12 × 1kg' : '1 pack',
  slabs: [
    { minQuantity: 1, maxQuantity: 9, type: 'percentage', value: 0 },
    { minQuantity: 10, maxQuantity: 24, type: 'percentage', value: 5 },
    { minQuantity: 25, maxQuantity: 49, type: 'percentage', value: 8 },
    { minQuantity: 50, maxQuantity: 99, type: 'percentage', value: 12 },
    { minQuantity: 100, type: 'percentage', value: 15 },
  ],
  featured: i < 6,
}));
export const categoriesList = categories;
export const warehouses: Warehouse[] = [
  {
    id: 'warehouse-colombo',
    name: 'Colombo Central Warehouse',
    address: '145 Kirula Road, Colombo 05',
    hours: 'Mon–Sat, 8:00 AM – 5:00 PM',
  },
  {
    id: 'warehouse-kandy',
    name: 'Kandy Distribution Hub',
    address: '22 Peradeniya Road, Kandy',
    hours: 'Mon–Fri, 8:30 AM – 4:30 PM',
  },
];
export const demoBusiness: Business = {
  id: 'biz-demo',
  contactName: 'Nimali Perera',
  businessName: 'Green Basket Grocers',
  brNumber: 'BR-2024-0187',
  email: 'demo@tradesupply.demo',
  phone: '+94 77 123 4567',
  address: '42 Flower Road, Colombo 07',
  status: 'approved',
  role: 'customer',
};
