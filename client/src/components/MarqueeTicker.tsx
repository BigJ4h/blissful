/* ============================================================
   BLISSFUL — Marquee Ticker
   Design: Infinite scrolling text band — Supreme-inspired
   Philosophy: Brand voice as ambient texture
   ============================================================ */

const items = [
  'BLISSFUL',
  '·',
  'SS26 COLLECTION',
  '·',
  'LIMITED DROP',
  '·',
  'NO RESTOCKS',
  '·',
  'MATTHEW 19:26',
  '·',
  'PREMIUM DENIM',
  '·',
  'BUILT DIFFERENT',
  '·',
  'BLISSFUL',
  '·',
  'SS26 COLLECTION',
  '·',
  'LIMITED DROP',
  '·',
  'NO RESTOCKS',
  '·',
  'MATTHEW 19:26',
  '·',
  'PREMIUM DENIM',
  '·',
  'BUILT DIFFERENT',
  '·',
];

interface MarqueeTickerProps {
  variant?: 'gold' | 'dark';
}

export default function MarqueeTicker({ variant = 'gold' }: MarqueeTickerProps) {
  const isGold = variant === 'gold';

  return (
    <div
      className={`overflow-hidden py-3 border-y ${
        isGold
          ? 'bg-[#212529] border-[#212529]'
          : 'bg-[#212529] border-[#212529]'
      }`}
    >
      <div className="marquee-track">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className={`font-condensed font-bold text-xs tracking-[0.3em] uppercase mx-4 ${
              isGold ? 'text-[#212529]' : 'text-[#f5f5f5]/30'
            } ${item === '—' ? 'opacity-50' : ''}`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
