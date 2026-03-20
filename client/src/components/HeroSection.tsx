/* ============================================================
   BLISSFUL — Hero Section
   Design: Pure fashion campaign — Chrome Hearts / Fear of God / Yeezy
   Philosophy: Calm. Confident. Minimal. The product IS the hero.
   No 3D objects. No shapes. Just light, shadow, and product.
   ============================================================ */

import { useState, useEffect } from 'react';

// Note: Three.js canvas removed — pure CSS/image hero for fashion campaign feel

interface HeroSectionProps {
  scrollY: number;
}

export default function HeroSection({ scrollY }: HeroSectionProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 150);
    return () => clearTimeout(timer);
  }, []);

  const opacity = Math.max(0, 1 - scrollY / (window.innerHeight * 0.8));
  const parallaxProduct = scrollY * 0.08;
  const parallaxText = scrollY * 0.12;

  return (
    <section className="relative w-full h-screen overflow-hidden" style={{ background: '#080808' }}>

      {/* Studio background — warm spotlight from upper right */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 55% 70% at 78% 30%, rgba(180, 130, 50, 0.18) 0%, transparent 65%),
            radial-gradient(ellipse 40% 50% at 75% 85%, rgba(100, 70, 20, 0.08) 0%, transparent 60%),
            linear-gradient(105deg, #060606 0%, #0A0A0A 40%, #0D0B08 70%, #0A0808 100%)
          `,
        }}
      />

      {/* Subtle floor reflection line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent 20%, rgba(201,168,76,0.06) 50%, transparent 80%)',
        }}
      />

      {/* Product — slides in from right */}
      <div
        className="absolute right-0 top-0 bottom-0 w-[50%] md:w-[45%] pointer-events-none"
        style={{
          zIndex: 2,
          transform: `translateY(${-parallaxProduct}px)`,
          opacity,
        }}
      >
        {/* Left-edge blend */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(to right, #080808 0%, rgba(8,8,8,0.6) 15%, transparent 40%)',
            zIndex: 3,
          }}
        />

        {/* Spotlight glow behind product */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 80% at 55% 45%, rgba(180,130,50,0.10) 0%, transparent 70%)',
            zIndex: 1,
          }}
        />

        {/* Product image */}
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_peekaboo_jeans_hero-UWpFdc5CopoeUt8WjagJvQ.webp"
          alt="Peekaboo Jeans — SS26"
          className="w-full h-full object-cover object-center"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateX(0)' : 'translateX(60px)',
            transition: 'opacity 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.3s, transform 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
            filter: 'contrast(1.05) brightness(0.95)',
          }}
        />

        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, #080808 0%, transparent 100%)',
            zIndex: 3,
          }}
        />

        {/* Subtle ground shadow under product */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            width: '60%',
            height: '80px',
            background: 'radial-gradient(ellipse 100% 100% at 50% 100%, rgba(0,0,0,0.7) 0%, transparent 70%)',
            zIndex: 4,
            filter: 'blur(8px)',
          }}
        />
      </div>

      {/* Text — fades in from left */}
      <div
        className="absolute inset-0 flex flex-col items-start justify-center pl-8 md:pl-16 lg:pl-24 xl:pl-32"
        style={{
          zIndex: 10,
          opacity,
          transform: `translateY(${parallaxText}px)`,
        }}
      >
        {/* Collection label */}
        <div
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateX(0)' : 'translateX(-20px)',
            transition: 'opacity 1s ease 0.3s, transform 1s ease 0.3s',
          }}
        >
          <span
            className="font-condensed text-[#C9A84C] uppercase"
            style={{ fontSize: '11px', letterSpacing: '0.5em' }}
          >
            SS26 Collection
          </span>
        </div>

        {/* BLISSFUL — main headline */}
        <h1
          className="font-condensed font-black text-[#F2EDE4] uppercase leading-none select-none mt-3"
          style={{
            fontSize: 'clamp(3.8rem, 9.5vw, 8.5rem)',
            letterSpacing: '0.10em',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateX(0)' : 'translateX(-30px)',
            transition: 'opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.45s, transform 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.45s',
          }}
        >
          BLISSFUL
        </h1>

        {/* Gold divider — expands on load */}
        <div
          style={{
            height: '1px',
            background: 'linear-gradient(90deg, #C9A84C 0%, rgba(201,168,76,0.2) 100%)',
            marginTop: '18px',
            marginBottom: '18px',
            width: loaded ? '180px' : '0px',
            transition: 'width 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.8s',
          }}
        />

        {/* Matthew 19:26 */}
        <p
          className="font-body text-[#D4C5A9]/55 uppercase"
          style={{
            fontSize: '11px',
            letterSpacing: '0.38em',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateX(0)' : 'translateX(-20px)',
            transition: 'opacity 1s ease 1s, transform 1s ease 1s',
          }}
        >
          Matthew 19:26
        </p>

        {/* Product label */}
        <p
          className="font-condensed text-[#D4C5A9]/30 uppercase mt-3"
          style={{
            fontSize: '11px',
            letterSpacing: '0.25em',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateX(0)' : 'translateX(-20px)',
            transition: 'opacity 1s ease 1.15s, transform 1s ease 1.15s',
          }}
        >
          Featured — "Peekaboo" Jeans · $50
        </p>

        {/* CTA Button — gold outline, hover fill */}
        <button
          onClick={() => {
            const el = document.getElementById('products');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="group mt-10 px-10 py-3.5 border border-[#C9A84C] font-condensed font-bold uppercase relative overflow-hidden"
          style={{
            fontSize: '12px',
            letterSpacing: '0.32em',
            color: '#C9A84C',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateX(0)' : 'translateX(-20px)',
            transition: 'opacity 1s ease 1.35s, transform 1s ease 1.35s, color 0.35s ease',
          }}
        >
          {/* Fill layer */}
          <span
            className="absolute inset-0 bg-[#C9A84C] transition-transform duration-400 ease-out"
            style={{ transform: 'translateX(-101%)', zIndex: 0 }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = 'translateX(0)';
              const btn = (e.currentTarget as HTMLElement).parentElement;
              if (btn) btn.style.color = '#080808';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = 'translateX(-101%)';
              const btn = (e.currentTarget as HTMLElement).parentElement;
              if (btn) btn.style.color = '#C9A84C';
            }}
          />
          <span className="relative" style={{ zIndex: 1 }}>SHOP NOW</span>
        </button>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
        style={{
          opacity: loaded ? (scrollY > 50 ? 0 : 0.4) : 0,
          transition: 'opacity 0.6s ease',
          zIndex: 10,
        }}
      >
        <span
          className="font-condensed text-[#F2EDE4]/40 uppercase"
          style={{ fontSize: '9px', letterSpacing: '0.4em' }}
        >
          Scroll
        </span>
        <div
          className="w-px h-8"
          style={{ background: 'linear-gradient(to bottom, rgba(201,168,76,0.5), transparent)' }}
        />
      </div>

      {/* Top + bottom vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, #080808 0%, transparent 10%, transparent 80%, #080808 100%)',
          zIndex: 5,
        }}
      />

      {/* Film grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none noise-overlay"
        style={{ zIndex: 6, opacity: 0.025 }}
      />
    </section>
  );
}
