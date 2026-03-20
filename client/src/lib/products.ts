/* ============================================================
   BLISSFUL — Product Data
   All products from the layout PDF + generated imagery
   ============================================================ */

export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'tops' | 'bottoms';
  image: string;
  hoverImage?: string;
  description: string;
  sizes: string[];
  colors: ColorVariant[];
  badge?: string;
  soldOut?: boolean;
}

export interface ColorVariant {
  name: string;
  hex: string;
  image?: string;
}

export const products: Product[] = [
  {
    id: 'peekaboo-jeans',
    name: '"Peekaboo" Jeans',
    price: 50,
    category: 'bottoms',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_jeans_hero-7vBgaHVvFR2xG7KmFsERW3.webp',
    description: 'Wide-leg silhouette with signature Blissful patch detail. Premium heavyweight denim in five colorways.',
    sizes: ['S', 'M', 'L'],
    badge: 'NEW DROP',
    colors: [
      { name: 'Caramel', hex: '#8B6914' },
      { name: 'Periwinkle', hex: '#8899CC' },
      { name: 'Sage', hex: '#7A9B6A' },
      { name: 'Slate', hex: '#6B7280' },
      { name: 'Cream', hex: '#D4C5A9' },
    ],
  },
  {
    id: 'blissful-graphic-tee',
    name: 'Blissful Graphic Tee',
    price: 38,
    category: 'tops',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_tee_product-936UJAaTnRkyFCZpcxweRw.webp',
    description: 'Oversized heavyweight tee with embroidered monogram. 100% cotton, pre-washed for a lived-in feel.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'White', hex: '#F5F0E8' },
      { name: 'Black', hex: '#1A1A1A' },
    ],
  },
  {
    id: 'paint-splatter-hoodie',
    name: 'Paint Splatter Zip Hoodie',
    price: 95,
    category: 'tops',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_hoodie_product-SC6cnqKVg9k2J9tHUZYhNF.webp',
    description: 'Cropped zip hoodie with multicolor paint splatter sleeve art. Limited edition — once it\'s gone, it\'s gone.',
    sizes: ['S', 'M', 'L'],
    badge: 'LIMITED',
    colors: [
      { name: 'Charcoal', hex: '#2D2D2D' },
    ],
  },
  {
    id: 'graphic-wide-shorts',
    name: 'Blissful Wide Shorts',
    price: 55,
    category: 'bottoms',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_shorts_product-jD4fKMcn9nLgsHpLi6MA5w.webp',
    description: 'Baggy wide-leg shorts with abstract line art print. Drawstring waist, deep pockets.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Graphite', hex: '#3D3D3D' },
      { name: 'Black', hex: '#1A1A1A' },
    ],
  },
  {
    id: 'cargo-wide-pants',
    name: 'Wide Cargo Pants',
    price: 72,
    category: 'bottoms',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_cargo_product-BHHrZ68vcz4Ms5C4Q2ABmg.webp',
    description: 'Ultra-wide cargo silhouette with raw hem and patch pockets. Heavyweight twill construction.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Graphite', hex: '#3D3D3D' },
      { name: 'Olive', hex: '#4A5240' },
    ],
  },
  {
    id: 'rugby-polo',
    name: '"Blissful." Rugby Polo',
    price: 68,
    category: 'tops',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_tee_product-936UJAaTnRkyFCZpcxweRw.webp',
    description: 'Striped rugby polo with embroidered "BLISSFUL." chest logo. Relaxed fit, premium pique cotton.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Multi-stripe', hex: '#C9A84C' },
    ],
  },
];

export const getProductsByCategory = (category: string): Product[] => {
  if (category === 'all') return products;
  return products.filter(p => p.category === category);
};
