/* ============================================================
   BLISSFUL — Footer Component
   Design: Minimal dark footer with gold accents
   Philosophy: The void continues — brand lingers
   ============================================================ */

import { Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-[#C9A84C]/10">
      {/* Main footer content */}
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="md:col-span-2">
            <h2 className="font-condensed font-black text-4xl tracking-[0.2em] text-[#F2EDE4] mb-4 uppercase">
              BLISSFUL
            </h2>
            <p className="font-body text-[#D4C5A9]/40 text-sm leading-relaxed max-w-xs">
              Premium streetwear born from faith and craft. Every piece is a statement. Every drop is an event.
            </p>
            <p className="font-condensed text-[#C9A84C]/50 text-xs tracking-[0.3em] mt-4 uppercase">
              Matthew 19:26
            </p>

            {/* Social links */}
            <div className="flex gap-4 mt-6">
              {[
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Youtube, label: 'YouTube' },
              ].map(({ Icon, label }) => (
                <button
                  key={label}
                  className="w-9 h-9 border border-[#1A1A1A] flex items-center justify-center text-[#F2EDE4]/30 hover:text-[#C9A84C] hover:border-[#C9A84C]/40 transition-all duration-300"
                  title={label}
                >
                  <Icon size={14} strokeWidth={1.5} />
                </button>
              ))}
            </div>
          </div>

          {/* Shop column */}
          <div>
            <h3 className="font-condensed font-bold text-[#F2EDE4]/60 text-xs tracking-[0.3em] uppercase mb-5">
              Shop
            </h3>
            <ul className="space-y-3">
              {['Shop All', 'Tops', 'Bottoms', 'New Arrivals', 'Sale'].map((item) => (
                <li key={item}>
                  <a
                    href="#products"
                    className="font-body text-[#F2EDE4]/30 text-sm hover:text-[#C9A84C] transition-colors duration-200"
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.getElementById('products');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help column */}
          <div>
            <h3 className="font-condensed font-bold text-[#F2EDE4]/60 text-xs tracking-[0.3em] uppercase mb-5">
              Help
            </h3>
            <ul className="space-y-3">
              {['Contact Us', 'Sizing Guide', 'Shipping & Returns', 'FAQ', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <button className="font-body text-[#F2EDE4]/30 text-sm hover:text-[#C9A84C] transition-colors duration-200 text-left">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Gold divider */}
      <div className="gold-divider opacity-20" />

      {/* Bottom bar */}
      <div className="container py-5 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="font-body text-[#F2EDE4]/15 text-xs">
          © 2026 Blissful. All rights reserved.
        </p>
        <p className="font-condensed text-[#C9A84C]/20 text-xs tracking-[0.2em] uppercase">
          With God, all things are possible.
        </p>
      </div>
    </footer>
  );
}
