/* ============================================================
   BLISSFUL — Home Page
   Design: Chrome Hearts / Fear of God / Yeezy energy
   Sections: Navbar → Hero → Trust Bar → Featured → Products
             → Cinematic Feature → Quality Detail → Drop → Footer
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

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeFilter]);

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
    setTimeout(() => setCartOpen(true), 400);
  }, []);

  const handleRemoveItem = useCallback((productId: string, size: string, color: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size && item.color === color))
    );
  }, []);

  const handleUpdateQuantity = useCallback((productId: string, size: string, color: string, quantity: number) => {
    if (quantity <= 0) { handleRemoveItem(productId, size, color); return; }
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
    <div className="min-h-screen bg-[#080808] page-enter">
      {/* Navbar */}
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlist.size}
        onOpenCart={() => setCartOpen(true)}
        onFilterChange={setActiveFilter}
        activeFilter={activeFilter}
      />

      {/* ── HERO ── */}
      <HeroSection scrollY={scrollY} />

      {/* ── TRUST BAR ── */}
      <section className="bg-[#0A0A0A] border-y border-[#1A1A1A]">
        <div className="container">
          <div className="grid grid-cols-3 divide-x divide-[#1A1A1A] py-5">
            {[
              { label: 'LIMITED DROP', sub: 'No Restocks' },
              { label: 'High Quality Denim', sub: 'Premium Construction' },
              { label: 'Designed For', sub: 'Statement Fits' },
            ].map((item, i) => (
              <div key={i} className="reveal flex flex-col items-center justify-center text-center px-4 py-2" style={{ transitionDelay: `${i * 80}ms` }}>
                <span
                  className="font-condensed text-[#F2EDE4] uppercase block"
                  style={{ fontSize: '11px', letterSpacing: '0.3em', fontWeight: 700 }}
                >
                  {item.label}
                </span>
                <span
                  className="font-body text-[#D4C5A9]/35 block mt-0.5"
                  style={{ fontSize: '10px', letterSpacing: '0.15em' }}
                >
                  {item.sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GOLD MARQUEE ── */}
      <MarqueeTicker variant="gold" />

      {/* ── FEATURED PRODUCT SPOTLIGHT ── */}
      <section className="py-20 bg-[#080808] border-b border-[#141414]">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: Product image with studio lighting effect */}
            <div className="reveal relative">
              <div
                className="aspect-[4/5] overflow-hidden relative"
                style={{ background: '#0A0A0A' }}
              >
                {/* Studio spotlight behind product */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'radial-gradient(ellipse 70% 70% at 50% 40%, rgba(180,130,50,0.12) 0%, transparent 70%)',
                    zIndex: 1,
                  }}
                />
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_peekaboo_jeans_main-Gg4RL6M3Xvj2BQH93m7xPR.webp"
                  alt="Peekaboo Jeans — SS26"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  style={{ position: 'relative', zIndex: 2 }}
                />
                {/* Ground shadow */}
                <div
                  className="absolute bottom-0 left-0 right-0 pointer-events-none"
                  style={{
                    height: '80px',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)',
                    zIndex: 3,
                  }}
                />
                <div className="absolute top-4 left-4 bg-[#C9A84C] text-[#080808] font-condensed font-bold text-[10px] tracking-[0.15em] px-3 py-1.5 uppercase" style={{ zIndex: 4 }}>
                  New Drop
                </div>
              </div>
            </div>

            {/* Right: Product info */}
            <div className="reveal" style={{ transitionDelay: '120ms' }}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-px bg-[#C9A84C]" />
                <span className="font-condensed text-[#C9A84C] uppercase" style={{ fontSize: '11px', letterSpacing: '0.45em' }}>Featured Drop</span>
              </div>
              <h2
                className="font-condensed font-black text-[#F2EDE4] uppercase leading-none mb-2"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', letterSpacing: '0.05em' }}
              >
                "Peekaboo"<br />
                <span style={{ color: '#C9A84C' }}>Jeans</span>
              </h2>
              <p className="font-condensed text-[#D4C5A9]/45 font-bold mb-6" style={{ fontSize: '1.5rem' }}>$50</p>
              <p className="font-body text-[#D4C5A9]/45 text-sm leading-relaxed mb-8 max-w-sm">
                Wide-leg silhouette with signature Blissful patch detail. 14oz Japanese selvedge denim. Natural wrinkle behavior, authentic stitching. Four colorways.
              </p>
              {/* Color swatches */}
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
                className="px-8 py-3.5 bg-[#C9A84C] text-[#080808] font-condensed font-bold uppercase transition-all duration-300 hover:bg-[#E0BA58] active:scale-[0.98]"
                style={{ fontSize: '12px', letterSpacing: '0.28em' }}
              >
                SHOP NOW
              </button>
              <div className="mt-6 pt-6 border-t border-[#181818]">
                <p className="font-condensed text-[#F2EDE4]/15 uppercase" style={{ fontSize: '10px', letterSpacing: '0.35em' }}>
                  Matthew 19:26
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRODUCT GRID ── */}
      <section id="products" className="py-20 bg-[#080808]">
        <div className="container">
          {/* Section header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 reveal">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-6 h-px bg-[#C9A84C]" />
                <span className="font-condensed text-[#C9A84C] uppercase" style={{ fontSize: '11px', letterSpacing: '0.45em' }}>
                  Current Drop
                </span>
              </div>
              <h2 className="font-condensed font-black text-[#F2EDE4] uppercase" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '0.06em' }}>
                {activeFilter === 'all' ? 'Shop All' : activeFilter === 'tops' ? 'Tops' : 'Bottoms'}
              </h2>
              <p className="font-body text-[#D4C5A9]/25 text-sm mt-1">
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
                  className="transition-all duration-300 font-condensed uppercase"
                  style={{
                    padding: '8px 16px',
                    fontSize: '11px',
                    letterSpacing: '0.2em',
                    background: activeFilter === tab.value ? '#C9A84C' : 'transparent',
                    color: activeFilter === tab.value ? '#080808' : 'rgba(242,237,228,0.35)',
                    border: `1px solid ${activeFilter === tab.value ? '#C9A84C' : '#2A2A2A'}`,
                    fontWeight: activeFilter === tab.value ? 700 : 400,
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Product grid */}
          <div ref={productsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {filteredProducts.map((product, index) => (
              <div key={product.id} className={`reveal product-stagger-${(index % 6) + 1}`}>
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
              <p className="font-condensed text-[#F2EDE4]/15 uppercase" style={{ fontSize: '14px', letterSpacing: '0.35em' }}>
                No items in this category yet
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── CINEMATIC FEATURE SECTION ── */}
      <section
        className="relative overflow-hidden"
        style={{ height: '70vh', minHeight: '500px' }}
      >
        {/* Cinematic background image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_feature_cinematic-Wnz9QkB3nHfBbUvBWNG3xa.webp)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 30%',
            transform: `translateY(${(scrollY - window.innerHeight * 2) * 0.12}px)`,
          }}
        />
        {/* Dark overlay */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to right, rgba(8,8,8,0.85) 0%, rgba(8,8,8,0.5) 50%, rgba(8,8,8,0.3) 100%)' }}
        />
        {/* Text overlay */}
        <div className="absolute inset-0 flex flex-col items-start justify-center pl-8 md:pl-16 lg:pl-24">
          <div className="reveal">
            <span className="font-condensed text-[#C9A84C] uppercase block mb-4" style={{ fontSize: '11px', letterSpacing: '0.5em' }}>
              SS26 — Blissful
            </span>
            <h2
              className="font-condensed font-black text-[#F2EDE4] uppercase leading-none"
              style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)', letterSpacing: '0.08em' }}
            >
              BUILT<br />DIFFERENT
            </h2>
            <div className="w-16 h-px bg-[#C9A84C] my-6" />
            <p className="font-body text-[#D4C5A9]/60 max-w-xs" style={{ fontSize: '13px', lineHeight: 1.7, letterSpacing: '0.05em' }}>
              Premium fit. Every detail matters.<br />
              Crafted for those who demand more.
            </p>
          </div>
        </div>
      </section>

      {/* ── QUALITY DETAIL SECTION ── */}
      <section className="py-20 bg-[#080808] border-t border-[#141414]">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: Denim close-up */}
            <div className="reveal order-2 md:order-1">
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_denim_closeup-6DCD2ckdTWriXtZuDYsDZE.webp"
                  alt="Premium denim detail"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                {/* Subtle vignette */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: 'linear-gradient(135deg, rgba(8,8,8,0.3) 0%, transparent 50%, rgba(8,8,8,0.2) 100%)' }}
                />
              </div>
            </div>

            {/* Right: Quality details */}
            <div className="reveal order-1 md:order-2" style={{ transitionDelay: '100ms' }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-6 h-px bg-[#C9A84C]" />
                <span className="font-condensed text-[#C9A84C] uppercase" style={{ fontSize: '11px', letterSpacing: '0.45em' }}>
                  The Craft
                </span>
              </div>
              <h2
                className="font-condensed font-black text-[#F2EDE4] uppercase leading-none mb-8"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '0.06em' }}
              >
                Every Detail.<br />
                <span style={{ color: '#C9A84C' }}>Intentional.</span>
              </h2>

              {/* Quality bullets */}
              <div className="space-y-4">
                {[
                  { title: 'Heavyweight Denim', desc: '14oz Japanese selvedge — built to age beautifully' },
                  { title: 'Custom Wash', desc: 'Each colorway individually treated for authentic character' },
                  { title: 'Tailored Wide Fit', desc: 'Precision-cut for the modern silhouette' },
                  { title: 'Durable Stitching', desc: 'Chain-stitch construction, reinforced at every stress point' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="w-1 h-1 rounded-full bg-[#C9A84C] mt-2 shrink-0" />
                    <div>
                      <span className="font-condensed text-[#F2EDE4] font-bold block" style={{ fontSize: '13px', letterSpacing: '0.1em' }}>
                        {item.title}
                      </span>
                      <span className="font-body text-[#D4C5A9]/40 block mt-0.5" style={{ fontSize: '12px' }}>
                        {item.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DARK MARQUEE ── */}
      <MarqueeTicker variant="dark" />

      {/* ── DROP COUNTDOWN ── */}
      <CountdownTimer />

      {/* ── BRAND STATEMENT ── */}
      <section className="py-24 bg-[#080808] overflow-hidden relative border-t border-[#141414]">
        <div className="container">
          <div className="max-w-3xl reveal">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-6 h-px bg-[#C9A84C]" />
              <span className="font-condensed text-[#C9A84C] uppercase" style={{ fontSize: '11px', letterSpacing: '0.45em' }}>
                The Brand
              </span>
            </div>
            <h2
              className="font-condensed font-black text-[#F2EDE4] uppercase leading-none mb-8"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)', letterSpacing: '0.05em' }}
            >
              Crafted for the<br />
              <span style={{ color: '#C9A84C' }}>exceptional.</span>
            </h2>
            <p className="font-body text-[#D4C5A9]/45 leading-relaxed max-w-xl" style={{ fontSize: '14px' }}>
              Blissful is more than a brand — it's a declaration. Every stitch, every silhouette, every drop is designed with intention. We don't follow trends. We set the standard.
            </p>
          </div>

          {/* Large watermark text */}
          <div
            className="absolute right-[-5%] top-1/2 -translate-y-1/2 pointer-events-none select-none overflow-hidden"
            style={{
              fontSize: 'clamp(8rem, 18vw, 18rem)',
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 900,
              color: 'rgba(201, 168, 76, 0.03)',
              letterSpacing: '-0.02em',
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            BLISSFUL
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <Footer />

      {/* ── AMBIENT SOUND ── */}
      <AmbientSound />

      {/* ── CART DRAWER ── */}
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
