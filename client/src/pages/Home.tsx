/* ============================================================
   BLISSFUL — Home Page
   Design: Dark Void Minimalism × Streetwear Luxury
   Sections: Navbar → Hero (3D) → Marquee → Products → Countdown → Footer
   ============================================================ */

import { useState, useEffect, useRef, useCallback } from 'react';
import { toast } from 'sonner';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import ProductCard from '../components/ProductCard';
import CartDrawer, { CartItem } from '../components/CartDrawer';
import CountdownTimer from '../components/CountdownTimer';
import MarqueeTicker from '../components/MarqueeTicker';
import Footer from '../components/Footer';
import AmbientSound from '../components/AmbientSound';
import { products, getProductsByCategory } from '../lib/products';
import type { Product } from '../lib/products';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [activeFilter, setActiveFilter] = useState('all');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const [cartOpen, setCartOpen] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);

  // Scroll tracking
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeFilter]);

  // Cart operations
  const handleAddToCart = useCallback((product: Product, size: string, color: string) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.size === size && item.color === color
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.size === size && item.color === color
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, size, color, quantity: 1 }];
    });
    // Open cart drawer after a brief delay
    setTimeout(() => setCartOpen(true), 400);
  }, []);

  const handleRemoveItem = useCallback((productId: string, size: string, color: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size && item.color === color))
    );
  }, []);

  const handleUpdateQuantity = useCallback((productId: string, size: string, color: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId, size, color);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.size === size && item.color === color
          ? { ...item, quantity }
          : item
      )
    );
  }, [handleRemoveItem]);

  const handleToggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(productId)) {
        next.delete(productId);
        toast('Removed from wishlist', {
          style: { background: '#0D0D0D', border: '1px solid rgba(255,255,255,0.1)', color: '#F2EDE4' },
        });
      } else {
        next.add(productId);
        toast('Added to wishlist', {
          description: 'Saved for your next visit.',
          style: { background: '#0D0D0D', border: '1px solid rgba(201,168,76,0.3)', color: '#F2EDE4' },
        });
      }
      return next;
    });
  }, []);

  const filteredProducts = getProductsByCategory(activeFilter);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#080808] noise-overlay page-enter">
      {/* Navbar */}
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlist.size}
        onOpenCart={() => setCartOpen(true)}
        onFilterChange={setActiveFilter}
        activeFilter={activeFilter}
      />

      {/* Hero Section */}
      <HeroSection scrollY={scrollY} />

      {/* Gold marquee ticker */}
      <MarqueeTicker variant="gold" />

      {/* Featured Product Spotlight */}
      <section className="py-16 bg-[#080808] border-b border-[#1A1A1A]">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left: Product image */}
            <div className="reveal relative">
              <div className="aspect-[4/5] overflow-hidden bg-[#0A0A0A] relative">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_peekaboo_jeans_main-Gg4RL6M3Xvj2BQH93m7xPR.webp"
                  alt="Peekaboo Jeans — SS26"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute top-4 left-4 bg-[#C9A84C] text-[#080808] font-condensed font-bold text-[10px] tracking-[0.15em] px-3 py-1.5 uppercase">
                  New Drop
                </div>
              </div>
            </div>

            {/* Right: Product info */}
            <div className="reveal" style={{ transitionDelay: '150ms' }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-px bg-[#C9A84C]" />
                <span className="font-condensed text-[#C9A84C] text-xs tracking-[0.4em] uppercase">Featured</span>
              </div>
              <h2 className="font-display font-black text-[#F2EDE4] text-4xl md:text-6xl tracking-tight mb-2">
                "Peekaboo"<br />
                <span className="text-[#C9A84C]">Jeans</span>
              </h2>
              <p className="font-condensed text-[#D4C5A9]/50 text-2xl font-bold mb-6">$50</p>
              <p className="font-body text-[#D4C5A9]/50 text-sm leading-relaxed mb-8 max-w-sm">
                Wide-leg silhouette with signature Blissful patch detail. 14oz Japanese selvedge denim. Natural wrinkle behavior, authentic stitching. Available in four colorways.
              </p>
              <div className="flex gap-3 mb-8">
                {[
                  { name: 'Raw Indigo', hex: '#2B3A6B' },
                  { name: 'Caramel', hex: '#8B6914' },
                  { name: 'Onyx', hex: '#1A1A1A' },
                  { name: 'Cream', hex: '#D4C5A9' },
                ].map((c) => (
                  <div
                    key={c.name}
                    className="w-4 h-4 rounded-full border border-[#2A2A2A] hover:scale-110 transition-transform duration-200"
                    style={{ background: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
              <button
                onClick={() => {
                  const el = document.getElementById('products');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-liquid group relative px-8 py-3.5 bg-[#C9A84C] text-[#080808] font-condensed font-bold text-sm tracking-[0.25em] uppercase transition-all duration-300 hover:bg-[#E8C96A] active:scale-[0.98]"
              >
                SHOP NOW
              </button>
              <div className="mt-6 pt-6 border-t border-[#1A1A1A]">
                <p className="font-condensed text-[#F2EDE4]/20 text-xs tracking-[0.3em] uppercase">Matthew 19:26</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-[#080808]">
        <div className="container">
          {/* Section header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 reveal">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-6 h-px bg-[#C9A84C]" />
                <span className="font-condensed text-[#C9A84C] text-xs tracking-[0.4em] uppercase font-semibold">
                  Current Drop
                </span>
              </div>
              <h2 className="font-display font-black text-[#F2EDE4] text-3xl md:text-5xl tracking-tight">
                {activeFilter === 'all' ? 'Shop All' : activeFilter === 'tops' ? 'Tops' : 'Bottoms'}
              </h2>
              <p className="font-body text-[#D4C5A9]/30 text-sm mt-2">
                {filteredProducts.length} piece{filteredProducts.length !== 1 ? 's' : ''} available
              </p>
            </div>

            {/* Filter tabs */}
            <div className="flex gap-1">
              {[
                { label: 'ALL', value: 'all' },
                { label: 'TOPS', value: 'tops' },
                { label: 'BOTTOMS', value: 'bottoms' },
              ].map((tab) => (
                <button
                  key={tab.value}
                  onClick={() => setActiveFilter(tab.value)}
                  className={`px-4 py-2 font-condensed text-xs tracking-[0.2em] uppercase transition-all duration-300 ${
                    activeFilter === tab.value
                      ? 'bg-[#C9A84C] text-[#080808] font-bold'
                      : 'border border-[#2A2A2A] text-[#F2EDE4]/40 hover:border-[#C9A84C]/40 hover:text-[#C9A84C]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Product grid */}
          <div
            ref={productsRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
          >
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className={`reveal product-stagger-${(index % 6) + 1}`}
              >
                <ProductCard
                  product={product}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  isWishlisted={wishlist.has(product.id)}
                />
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="font-condensed text-[#F2EDE4]/20 text-lg tracking-[0.3em] uppercase">
                No items in this category yet
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Dark marquee ticker */}
      <MarqueeTicker variant="dark" />

      {/* Countdown Timer */}
      <CountdownTimer />

      {/* Brand statement section */}
      <section className="py-24 bg-[#080808] overflow-hidden relative">
        <div className="container">
          <div className="max-w-3xl reveal">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-6 h-px bg-[#C9A84C]" />
              <span className="font-condensed text-[#C9A84C] text-xs tracking-[0.4em] uppercase">
                The Brand
              </span>
            </div>
            <h2
              className="font-display font-black text-[#F2EDE4] leading-none mb-8"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)' }}
            >
              Crafted for the<br />
              <span className="text-[#C9A84C]">exceptional.</span>
            </h2>
            <p className="font-body text-[#D4C5A9]/50 text-base leading-relaxed max-w-xl">
              Blissful is more than a brand — it's a declaration. Every stitch, every silhouette, every drop is designed with intention. We don't follow trends. We set the standard.
            </p>
          </div>

          {/* Large background text */}
          <div
            className="absolute right-[-5%] top-1/2 -translate-y-1/2 pointer-events-none select-none overflow-hidden"
            style={{
              fontSize: 'clamp(8rem, 18vw, 18rem)',
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 900,
              color: 'rgba(201, 168, 76, 0.04)',
              letterSpacing: '-0.02em',
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            BLISSFUL
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Ambient Sound Toggle + Easter Egg */}
      <AmbientSound />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onRemoveItem={handleRemoveItem}
        onUpdateQuantity={handleUpdateQuantity}
      />
    </div>
  );
}
