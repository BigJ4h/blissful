/* ============================================================
   BLISSFUL — Ambient Sound Toggle
   Design: Minimal floating button, bottom-left
   Easter Egg: Konami code reveals hidden message
   ============================================================ */

import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { toast } from 'sonner';

// Konami code sequence
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

export default function AmbientSound() {
  const [playing, setPlaying] = useState(false);
  const [konamiProgress, setKonamiProgress] = useState(0);
  const [easterEggFound, setEasterEggFound] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);

  // Ambient drone using Web Audio API (no external file needed)
  const startAmbient = () => {
    if (audioCtxRef.current) return;
    const ctx = new AudioContext();
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 2);
    gain.connect(ctx.destination);

    // Create a subtle ambient drone — three detuned oscillators
    const freqs = [55, 82.5, 110]; // A1, E2, A2
    const oscs: OscillatorNode[] = freqs.map((freq) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      // Slow LFO modulation
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.1, ctx.currentTime);
      lfoGain.gain.setValueAtTime(0.5, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start();
      osc.connect(gain);
      osc.start();
      return osc;
    });

    audioCtxRef.current = ctx;
    gainNodeRef.current = gain;
    oscillatorsRef.current = oscs;
  };

  const stopAmbient = () => {
    if (!audioCtxRef.current || !gainNodeRef.current) return;
    gainNodeRef.current.gain.linearRampToValueAtTime(0, audioCtxRef.current.currentTime + 1.5);
    setTimeout(() => {
      oscillatorsRef.current.forEach((osc) => { try { osc.stop(); } catch {} });
      audioCtxRef.current?.close();
      audioCtxRef.current = null;
      gainNodeRef.current = null;
      oscillatorsRef.current = [];
    }, 2000);
  };

  const toggleSound = () => {
    if (playing) {
      stopAmbient();
      setPlaying(false);
    } else {
      startAmbient();
      setPlaying(true);
      toast('Ambient mode activated', {
        description: 'Immersive soundscape enabled.',
        style: { background: '#0D0D0D', border: '1px solid rgba(201,168,76,0.2)', color: '#F2EDE4' },
      });
    }
  };

  // Konami code Easter egg
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === KONAMI[konamiProgress]) {
        const next = konamiProgress + 1;
        setKonamiProgress(next);
        if (next === KONAMI.length) {
          setKonamiProgress(0);
          setEasterEggFound(true);
          toast('🎉 You found the Easter egg!', {
            description: '"With God, all things are possible." — Matthew 19:26',
            duration: 8000,
            style: {
              background: 'linear-gradient(135deg, #0D0D0D, #1A1200)',
              border: '1px solid #C9A84C',
              color: '#F2EDE4',
            },
          });
          // Gold rain effect
          triggerGoldRain();
        }
      } else {
        setKonamiProgress(0);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [konamiProgress]);

  const triggerGoldRain = () => {
    const container = document.createElement('div');
    container.style.cssText = `
      position: fixed; inset: 0; pointer-events: none; z-index: 99990; overflow: hidden;
    `;
    document.body.appendChild(container);

    for (let i = 0; i < 60; i++) {
      const particle = document.createElement('div');
      const size = Math.random() * 8 + 4;
      particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: ${Math.random() > 0.5 ? '#C9A84C' : '#E8C96A'};
        border-radius: 50%;
        left: ${Math.random() * 100}vw;
        top: -20px;
        opacity: ${Math.random() * 0.8 + 0.2};
        animation: goldFall ${Math.random() * 2 + 1.5}s ease-in ${Math.random() * 1}s forwards;
      `;
      container.appendChild(particle);
    }

    const style = document.createElement('style');
    style.textContent = `
      @keyframes goldFall {
        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(110vh) rotate(${Math.random() * 360}deg); opacity: 0; }
      }
    `;
    document.head.appendChild(style);

    setTimeout(() => {
      document.body.removeChild(container);
      document.head.removeChild(style);
    }, 4000);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-2">
      {/* Sound toggle */}
      <button
        onClick={toggleSound}
        className={`group flex items-center gap-2 px-3 py-2 border transition-all duration-300 ${
          playing
            ? 'border-[#C9A84C]/60 bg-[#C9A84C]/10 text-[#C9A84C]'
            : 'border-[#2A2A2A] bg-[#080808]/80 text-[#F2EDE4]/30 hover:border-[#C9A84C]/30 hover:text-[#C9A84C]/60'
        } backdrop-blur-sm`}
        title={playing ? 'Mute ambient' : 'Play ambient'}
      >
        {playing ? (
          <Volume2 size={12} strokeWidth={1.5} className="animate-pulse" />
        ) : (
          <VolumeX size={12} strokeWidth={1.5} />
        )}
        <span className="font-condensed text-[9px] tracking-[0.2em] uppercase">
          {playing ? 'Ambient On' : 'Ambient'}
        </span>
      </button>

      {/* Easter egg hint (subtle) */}
      {!easterEggFound && (
        <p className="font-condensed text-[#F2EDE4]/8 text-[8px] tracking-[0.1em] select-none">
          ↑↑↓↓←→←→BA
        </p>
      )}
    </div>
  );
}
