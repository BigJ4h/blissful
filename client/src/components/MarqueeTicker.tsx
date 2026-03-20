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
          ? 'bg-[#C9A84C] border-[#C9A84C]'
          : 'bg-[#0D0D0D] border-[#1A1A1A]'
      }`}
    >
      <div className="marquee-track">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className={`font-condensed font-bold text-xs tracking-[0.3em] uppercase mx-4 ${
              isGold ? 'text-[#080808]' : 'text-[#F2EDE4]/20'
            } ${item === '—' ? 'opacity-50' : ''}`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
