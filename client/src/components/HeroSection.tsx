/* ============================================================
   BLISSFUL — Hero Section
   Design: Fullscreen 3D canvas with overlay text and CTA
   Philosophy: Product emerges from darkness — luxury reveal
   ============================================================ */

import { useState, useEffect, useRef } from 'react';
import HeroCanvas from './HeroCanvas';

interface HeroSectionProps {
  scrollY: number;
}

export default function HeroSection({ scrollY }: HeroSectionProps) {
  const [loaded, setLoaded] = useState(false);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const parallaxY = scrollY * 0.4;
  const opacity = Math.max(0, 1 - scrollY / (window.innerHeight * 0.7));

  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#080808]">
      {/* Three.js Canvas */}
      <HeroCanvas scrollY={scrollY} />

      {/* Background image overlay for depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, #080808 100%)',
          zIndex: 1,
        }}
      />

      {/* Hero jeans product — floating right side */}
      <div
        className="absolute right-0 top-0 bottom-0 w-1/2 flex items-center justify-center pointer-events-none"
        style={{ zIndex: 2, transform: `translateY(${parallaxY * 0.15}px)` }}
      >
        <div
          className="animate-float w-full max-w-sm"
          style={{
            opacity: loaded ? 0.85 : 0,
            transition: 'opacity 2s ease 0.8s',
            filter: 'drop-shadow(0 0 60px rgba(201,168,76,0.15))',
          }}
        >
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_jeans_hero-7vBgaHVvFR2xG7KmFsERW3.webp"
            alt="Peekaboo Jeans"
            className="w-full h-auto object-contain"
          />
        </div>
      </div>

      {/* Text overlay */}
      <div
        ref={textRef}
        className="absolute inset-0 flex flex-col items-start justify-center pointer-events-none pl-8 md:pl-16 lg:pl-24"
        style={{
          zIndex: 10,
          opacity,
          transform: `translateY(${parallaxY * 0.3}px)`,
        }}
      >
        {/* Brand name */}
        <div
          className="text-left"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(40px)',
            transition: 'opacity 1.2s cubic-bezier(0.23, 1, 0.32, 1) 0.5s, transform 1.2s cubic-bezier(0.23, 1, 0.32, 1) 0.5s',
          }}
        >
          <div className="mb-2">
            <span className="font-condensed text-[#C9A84C] text-xs tracking-[0.5em] uppercase font-semibold">SS26 Collection</span>
          </div>
          <h1
            className="font-condensed font-black text-[#F2EDE4] uppercase leading-none select-none"
            style={{
              fontSize: 'clamp(3.5rem, 10vw, 9rem)',
              textShadow: '0 0 120px rgba(201, 168, 76, 0.12)',
              letterSpacing: '0.15em',
            }}
          >
            BLISSFUL
          </h1>

          {/* Gold divider line */}
          <div
            className="gold-divider mt-4 mb-4"
            style={{
              maxWidth: '300px',
              opacity: loaded ? 1 : 0,
              transition: 'opacity 1s ease 1s',
            }}
          />

          {/* Scripture caption */}
          <p
            className="font-body text-[#D4C5A9]/70 tracking-[0.4em] text-xs uppercase"
            style={{
              opacity: loaded ? 1 : 0,
              transition: 'opacity 1s ease 1.2s',
            }}
          >
            Matthew 19:26
          </p>
        </div>

        {/* Product label */}
        <div
          className="mt-6"
          style={{
            opacity: loaded ? 1 : 0,
            transition: 'opacity 1s ease 1.3s',
          }}
        >
          <p className="font-condensed text-[#D4C5A9]/50 text-xs tracking-[0.3em] uppercase">
            Featured: "Peekaboo" Jeans — $50
          </p>
        </div>

        {/* CTA Button */}
        <div
          className="mt-8 pointer-events-auto"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 1s ease 1.5s, transform 1s ease 1.5s',
          }}
        >
          <button
            onClick={() => {
              const el = document.getElementById('products');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-liquid group relative px-10 py-4 border border-[#C9A84C] text-[#C9A84C] font-condensed font-bold text-sm tracking-[0.3em] uppercase overflow-hidden transition-all duration-500 hover:text-[#080808] hover:bg-[#C9A84C]"
          >
            <span className="relative z-10">SHOP NOW</span>
            <div className="absolute inset-0 bg-[#C9A84C] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" style={{ zIndex: 0 }} />
          </button>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{
            opacity: loaded ? (scrollY > 50 ? 0 : 0.6) : 0,
            transition: 'opacity 0.5s ease',
          }}
        >
          <span className="font-condensed text-[#F2EDE4]/40 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#C9A84C]/60 to-transparent animate-pulse" />
        </div>
      </div>

      {/* Vignette edges */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, #080808 0%, transparent 15%, transparent 75%, #080808 100%)',
          zIndex: 5,
        }}
      />
    </section>
  );
}
