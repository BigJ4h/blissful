/* ============================================================
   BLISSFUL — Product Data
   All products with realistic studio photography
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
    id: 'peekaboo-jeans-indigo',
    name: '"Peekaboo" Jeans',
    price: 50,
    category: 'bottoms',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_peekaboo_jeans_main-Gg4RL6M3Xvj2BQH93m7xPR.webp',
    hoverImage: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_peekaboo_jeans_hero-UWpFdc5CopoeUt8WjagJvQ.webp',
    description: 'Wide-leg silhouette with signature Blissful patch detail. Premium heavyweight raw denim, 14oz Japanese selvedge. Available in five colorways.',
    sizes: ['S', 'M', 'L'],
    badge: 'NEW DROP',
    colors: [
      { name: 'Raw Indigo', hex: '#2B3A6B', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_peekaboo_jeans_main-Gg4RL6M3Xvj2BQH93m7xPR.webp' },
      { name: 'Caramel', hex: '#8B6914', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_peekaboo_jeans_hero-UWpFdc5CopoeUt8WjagJvQ.webp' },
      { name: 'Onyx', hex: '#1A1A1A', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_black_jeans-JRV3wwmDJQZKjZwoRgts9Y.webp' },
      { name: 'Cream', hex: '#D4C5A9', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_cream_jeans-oES3mjrnk9imWxTNRkUeux.webp' },
    ],
  },
  {
    id: 'peekaboo-jeans-black',
    name: '"Peekaboo" Jeans — Onyx',
    price: 50,
    category: 'bottoms',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_black_jeans-JRV3wwmDJQZKjZwoRgts9Y.webp',
    description: 'Wide-leg silhouette in jet black heavyweight denim. Chain-stitch hem, signature patch. The darkest colorway in the SS26 drop.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Onyx', hex: '#1A1A1A' },
    ],
  },
  {
    id: 'peekaboo-jeans-cream',
    name: '"Peekaboo" Jeans — Cream',
    price: 50,
    category: 'bottoms',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_cream_jeans-oES3mjrnk9imWxTNRkUeux.webp',
    description: 'Raw ecru denim with subtle natural fading. Wide-leg cut with Blissful patch. Pairs with everything.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Cream', hex: '#D4C5A9' },
    ],
  },
  {
    id: 'cargo-pants',
    name: 'Blissful Cargo Pants',
    price: 72,
    category: 'bottoms',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_cargo_jeans-D7CNnBBrN2U8kckwesfbgA.webp',
    description: 'Ultra-wide cargo silhouette in heavyweight cotton twill. Brass hardware, raw hem, deep utility pockets. Built to last.',
    sizes: ['S', 'M', 'L'],
    badge: 'LIMITED',
    colors: [
      { name: 'Olive', hex: '#4A5240' },
      { name: 'Graphite', hex: '#3D3D3D' },
    ],
  },
  {
    id: 'peekaboo-jeans-caramel',
    name: '"Peekaboo" Jeans — Caramel',
    price: 50,
    category: 'bottoms',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_peekaboo_jeans_hero-UWpFdc5CopoeUt8WjagJvQ.webp',
    description: 'Warm caramel tone denim with vintage-inspired wash. Wide-leg with signature Blissful branding. The most sought-after colorway.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Caramel', hex: '#8B6914' },
    ],
  },
  {
    id: 'blissful-graphic-tee',
    name: 'Blissful Graphic Tee',
    price: 38,
    category: 'tops',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    description: 'Oversized heavyweight tee with embroidered monogram. 100% cotton, pre-washed for a lived-in feel.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Off-White', hex: '#F5F0E8' },
      { name: 'Black', hex: '#1A1A1A' },
    ],
  },
];

export const getProductsByCategory = (category: string): Product[] => {
  if (category === 'all') return products;
  return products.filter(p => p.category === category);
};
