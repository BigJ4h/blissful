/* ============================================================
   BLISSFUL — Hero Section
   Design: Light luxury fashion campaign
   Palette: #f5f5f5 bg, #212529 text, #C9A84C gold
   Philosophy: Calm. Confident. Minimal. The product IS the hero.
   ============================================================ */

import { useState, useEffect } from 'react';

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
    <section className="relative w-full h-screen overflow-hidden" style={{ background: '#f5f5f5' }}>

      {/* Subtle warm directional light from upper right */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 55% 65% at 80% 25%, rgba(201,168,76,0.10) 0%, transparent 65%),
            radial-gradient(ellipse 40% 50% at 75% 90%, rgba(201,168,76,0.05) 0%, transparent 60%)
          `,
        }}
      />

      {/* Product — slides in from right */}
      <div
        className="absolute right-0 top-0 bottom-0 w-[52%] md:w-[46%] pointer-events-none"
        style={{
          zIndex: 2,
          transform: `translateY(${-parallaxProduct}px)`,
          opacity,
        }}
      >
        {/* Left-edge blend into #f5f5f5 */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(to right, #f5f5f5 0%, rgba(245,245,245,0.5) 12%, transparent 35%)',
            zIndex: 3,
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
            filter: 'contrast(1.02) brightness(1.0)',
          }}
        />

        {/* Bottom fade into page bg */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, #f5f5f5 0%, transparent 100%)',
            zIndex: 3,
          }}
        />

        {/* Subtle ground shadow */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            width: '60%',
            height: '60px',
            background: 'radial-gradient(ellipse 100% 100% at 50% 100%, rgba(33,37,41,0.12) 0%, transparent 70%)',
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
          className="font-condensed font-black text-[#212529] uppercase leading-none select-none mt-3"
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
            background: 'linear-gradient(90deg, #C9A84C 0%, rgba(201,168,76,0.15) 100%)',
            marginTop: '18px',
            marginBottom: '18px',
            width: loaded ? '180px' : '0px',
            transition: 'width 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.8s',
          }}
        />

        {/* Matthew 19:26 */}
        <p
          className="font-condensed text-[#212529]/40 uppercase"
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
          className="font-condensed text-[#212529]/25 uppercase mt-3"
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

        {/* CTA Button — dark fill, hover gold */}
        <button
          onClick={() => {
            const el = document.getElementById('products');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="group mt-10 px-10 py-3.5 bg-[#212529] text-[#f5f5f5] font-condensed font-bold uppercase relative overflow-hidden"
          style={{
            fontSize: '12px',
            letterSpacing: '0.32em',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateX(0)' : 'translateX(-20px)',
            transition: 'opacity 1s ease 1.35s, transform 1s ease 1.35s',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = '#C9A84C';
            (e.currentTarget as HTMLElement).style.color = '#212529';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = '#212529';
            (e.currentTarget as HTMLElement).style.color = '#f5f5f5';
          }}
        >
          SHOP NOW
        </button>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
        style={{
          opacity: loaded ? (scrollY > 50 ? 0 : 0.35) : 0,
          transition: 'opacity 0.6s ease',
          zIndex: 10,
        }}
      >
        <span
          className="font-condensed text-[#212529]/35 uppercase"
          style={{ fontSize: '9px', letterSpacing: '0.4em' }}
        >
          Scroll
        </span>
        <div
          className="w-px h-8"
          style={{ background: 'linear-gradient(to bottom, rgba(201,168,76,0.6), transparent)' }}
        />
      </div>

      {/* Top + bottom vignette to blend into page */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, #f5f5f5 0%, transparent 8%, transparent 82%, #f5f5f5 100%)',
          zIndex: 5,
        }}
      />
    </section>
  );
}
