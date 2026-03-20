/* ============================================================
   BLISSFUL — Countdown Timer Component
   Design: Drop-style countdown for next release
   Philosophy: Scarcity creates desire — time is the ultimate luxury
   ============================================================ */

import { useState, useEffect } from 'react';
import { toast } from 'sonner';

// Next drop: 7 days from now
const getDropDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 7);
  d.setHours(12, 0, 0, 0);
  return d;
};

const DROP_DATE = getDropDate();

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const diff = DROP_DATE.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function DigitBlock({ value, label }: { value: number; label: string }) {
  const str = String(value).padStart(2, '0');
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative">
        <div className="countdown-digit text-[#F2EDE4] font-display font-black leading-none"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
          {str}
        </div>
        {/* Gold underline */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-[#C9A84C]/40" />
      </div>
      <span className="font-condensed text-[#F2EDE4]/30 text-[9px] tracking-[0.3em] uppercase">{label}</span>
    </div>
  );
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-20 overflow-hidden bg-[#080808]">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("https://d2xsxph8kpxj0f.cloudfront.net/310519663459776877/eUWUzvNfqA9otG44WJEivs/blissful_particles_texture-DCQQtwGJW7sZicoVLUkDgv.webp")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-transparent to-[#080808]" />

      <div className="container relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          {/* Label */}
          <div className="inline-flex items-center gap-3 mb-8">
            <div className="w-8 h-px bg-[#C9A84C]/50" />
            <span className="font-condensed text-[#C9A84C] text-xs tracking-[0.4em] uppercase font-semibold">
              Next Drop
            </span>
            <div className="w-8 h-px bg-[#C9A84C]/50" />
          </div>

          <h2 className="font-display font-black text-[#F2EDE4] text-2xl md:text-4xl tracking-tight mb-2">
            SS26 Collection
          </h2>
          <p className="font-body text-[#D4C5A9]/50 text-sm mb-10">
            Something exclusive is coming. Be ready.
          </p>

          {/* Countdown */}
          <div className="flex items-center justify-center gap-6 md:gap-10">
            <DigitBlock value={timeLeft.days} label="Days" />
            <span className="text-[#C9A84C]/40 font-display font-black text-3xl mb-4">:</span>
            <DigitBlock value={timeLeft.hours} label="Hours" />
            <span className="text-[#C9A84C]/40 font-display font-black text-3xl mb-4">:</span>
            <DigitBlock value={timeLeft.minutes} label="Min" />
            <span className="text-[#C9A84C]/40 font-display font-black text-3xl mb-4">:</span>
            <DigitBlock value={timeLeft.seconds} label="Sec" />
          </div>

          {/* Notify button */}
          <button
            className="mt-10 px-8 py-3 border border-[#C9A84C]/40 text-[#C9A84C] font-condensed text-xs tracking-[0.3em] uppercase hover:bg-[#C9A84C]/10 transition-all duration-300"
          onClick={() => {
            toast('You\'re on the list', {
                description: 'We\'ll notify you when the drop goes live.',
                style: { background: '#0D0D0D', border: '1px solid rgba(201,168,76,0.3)', color: '#F2EDE4' },
              });
            }}
          >
            NOTIFY ME
          </button>
        </div>
      </div>
    </section>
  );
}
