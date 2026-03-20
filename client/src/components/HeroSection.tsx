/* ============================================================
   BLISSFUL — Hero Section
   Design: Real product photography + minimal abstract 3D backdrop
   Philosophy: Calm. Expensive. Intentional. Let the product speak.
   ============================================================ */

import { useState, useEffect } from 'react';
import HeroCanvas from './HeroCanvas';

interface HeroSectionProps {
  scrollY: number;
}

export default function HeroSection({ scrollY }: HeroSectionProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const parallaxY = scrollY * 0.25;
  const opacity = Math.max(0, 1 - scrollY / (window.innerHeight * 0.75));

  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#080808]">
      {/* Three.js Canvas — abstract particles only, toned down */}
      <HeroCanvas scrollY={scrollY} />

      {/* Subtle radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, #080808 100%)',
          zIndex: 1,
        }}
      />

      {/* Real product image — right side, editorial style */}
      <div
        className="absolute right-0 top-0 bottom-0 w-[48%] md:w-[42%] pointer-events-none"
        style={{
          zIndex: 2,
          transform: `translateY(${parallaxY * 0.12}px)`,
        }}
      >
        {/* Soft left-edge fade to blend with background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(to right, #080808 0%, transparent 25%)',
            zIndex: 3,
          }}
        />
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_peekaboo_jeans_hero-UWpFdc5CopoeUt8WjagJvQ.webp"
          alt="Peekaboo Jeans — SS26"
          className="w-full h-full object-cover object-center"
          style={{
            opacity: loaded ? 0.90 : 0,
            transition: 'opacity 1.8s ease 0.6s',
          }}
        />
        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, #080808 0%, transparent 100%)',
            zIndex: 3,
          }}
        />
      </div>

      {/* Text overlay — left-aligned */}
      <div
        className="absolute inset-0 flex flex-col items-start justify-center pl-8 md:pl-16 lg:pl-24"
        style={{
          zIndex: 10,
          opacity,
          transform: `translateY(${parallaxY * 0.2}px)`,
        }}
      >
        {/* Collection label */}
        <div
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 1s ease 0.4s, transform 1s ease 0.4s',
          }}
        >
          <span className="font-condensed text-[#C9A84C] text-[11px] tracking-[0.5em] uppercase">
            SS26 Collection
          </span>
        </div>

        {/* Brand name */}
        <h1
          className="font-condensed font-black text-[#F2EDE4] uppercase leading-none select-none mt-3"
          style={{
            fontSize: 'clamp(3.5rem, 9vw, 8rem)',
            letterSpacing: '0.12em',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 1.2s ease 0.5s, transform 1.2s ease 0.5s',
          }}
        >
          BLISSFUL
        </h1>

        {/* Gold divider */}
        <div
          style={{
            width: loaded ? '200px' : '0px',
            height: '1px',
            background: 'linear-gradient(90deg, #C9A84C, transparent)',
            marginTop: '16px',
            marginBottom: '16px',
            transition: 'width 1s ease 0.9s',
          }}
        />

        {/* Scripture */}
        <p
          className="font-body text-[#D4C5A9]/60 tracking-[0.35em] text-[11px] uppercase"
          style={{
            opacity: loaded ? 1 : 0,
            transition: 'opacity 1s ease 1.1s',
          }}
        >
          Matthew 19:26
        </p>

        {/* Product label */}
        <p
          className="font-condensed text-[#D4C5A9]/35 text-[11px] tracking-[0.25em] uppercase mt-3"
          style={{
            opacity: loaded ? 1 : 0,
            transition: 'opacity 1s ease 1.3s',
          }}
        >
          Featured — "Peekaboo" Jeans · $50
        </p>

        {/* CTA Button */}
        <button
          onClick={() => {
            const el = document.getElementById('products');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="mt-8 px-10 py-3.5 border border-[#C9A84C] text-[#C9A84C] font-condensed font-bold text-xs tracking-[0.3em] uppercase transition-all duration-400 hover:bg-[#C9A84C] hover:text-[#080808] active:scale-[0.98]"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(12px)',
            transition: 'opacity 1s ease 1.5s, transform 1s ease 1.5s, background-color 0.35s ease, color 0.35s ease',
          }}
        >
          SHOP NOW
        </button>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
        style={{
          opacity: loaded ? (scrollY > 60 ? 0 : 0.45) : 0,
          transition: 'opacity 0.6s ease',
          zIndex: 10,
        }}
      >
        <span className="font-condensed text-[#F2EDE4]/40 text-[9px] tracking-[0.4em] uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#C9A84C]/50 to-transparent" />
      </div>

      {/* Top + bottom vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, #080808 0%, transparent 12%, transparent 78%, #080808 100%)',
          zIndex: 5,
        }}
      />
    </section>
  );
}
