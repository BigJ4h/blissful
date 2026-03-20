/* ============================================================
   BLISSFUL — Drop Countdown Section
   Design: Clean, premium — Supreme-style drop urgency
   Philosophy: Scarcity creates desire. Calm but urgent.
   ============================================================ */

import { useState, useEffect } from 'react';
import { toast } from 'sonner';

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
    <div className="flex flex-col items-center gap-2">
      <div
        className="countdown-digit text-[#F2EDE4] font-condensed font-black leading-none tabular-nums"
        style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', letterSpacing: '-0.02em' }}
      >
        {str}
      </div>
      <span
        className="font-condensed text-[#D4C5A9]/30 uppercase"
        style={{ fontSize: '9px', letterSpacing: '0.35em' }}
      >
        {label}
      </span>
    </div>
  );
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft());
  const [email, setEmail] = useState('');

  useEffect(() => {
    const interval = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(interval);
  }, []);

  const handleNotify = () => {
    if (!email.trim() || !email.includes('@')) {
      toast.error('Enter a valid email', {
        style: { background: '#0D0D0D', border: '1px solid rgba(201,168,76,0.3)', color: '#F2EDE4' },
      });
      return;
    }
    toast("You're on the list", {
      description: "We'll notify you when the drop goes live.",
      style: { background: '#0D0D0D', border: '1px solid rgba(201,168,76,0.5)', color: '#F2EDE4' },
    });
    setEmail('');
  };

  return (
    <section
      className="relative py-24 overflow-hidden"
      style={{
        background: '#060606',
        borderTop: '1px solid #141414',
        borderBottom: '1px solid #141414',
      }}
    >
      {/* Subtle warm glow center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="container relative z-10">
        <div className="max-w-xl mx-auto text-center">
          {/* Label */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-8 h-px bg-[#C9A84C]/40" />
            <span
              className="font-condensed text-[#C9A84C] uppercase"
              style={{ fontSize: '11px', letterSpacing: '0.5em' }}
            >
              Next Drop
            </span>
            <div className="w-8 h-px bg-[#C9A84C]/40" />
          </div>

          <h2
            className="font-condensed font-black text-[#F2EDE4] uppercase leading-none mb-3"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', letterSpacing: '0.08em' }}
          >
            SS26 Collection
          </h2>
          <p
            className="font-body text-[#D4C5A9]/35 mb-12"
            style={{ fontSize: '13px', letterSpacing: '0.05em' }}
          >
            Something exclusive is coming. No restocks.
          </p>

          {/* Countdown digits */}
          <div className="flex items-center justify-center gap-6 md:gap-10 mb-12">
            <DigitBlock value={timeLeft.days} label="Days" />
            <span className="font-condensed text-[#C9A84C]/25 font-black mb-5" style={{ fontSize: '2rem' }}>:</span>
            <DigitBlock value={timeLeft.hours} label="Hours" />
            <span className="font-condensed text-[#C9A84C]/25 font-black mb-5" style={{ fontSize: '2rem' }}>:</span>
            <DigitBlock value={timeLeft.minutes} label="Min" />
            <span className="font-condensed text-[#C9A84C]/25 font-black mb-5" style={{ fontSize: '2rem' }}>:</span>
            <DigitBlock value={timeLeft.seconds} label="Sec" />
          </div>

          {/* Email signup */}
          <div className="flex gap-0 max-w-sm mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleNotify()}
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 bg-[#0D0D0D] border border-[#2A2A2A] text-[#F2EDE4] outline-none font-body"
              style={{
                fontSize: '12px',
                letterSpacing: '0.05em',
                borderRight: 'none',
              }}
            />
            <button
              onClick={handleNotify}
              className="px-5 py-3 bg-[#C9A84C] text-[#080808] font-condensed font-bold uppercase transition-all duration-300 hover:bg-[#E0BA58] active:scale-[0.98] shrink-0"
              style={{ fontSize: '11px', letterSpacing: '0.25em' }}
            >
              NOTIFY ME
            </button>
          </div>
          <p
            className="font-body text-[#D4C5A9]/20 mt-3"
            style={{ fontSize: '10px', letterSpacing: '0.05em' }}
          >
            No spam. Drop notifications only.
          </p>
        </div>
      </div>
    </section>
  );
}
