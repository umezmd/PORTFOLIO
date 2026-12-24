import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { REFERENCE_ASSETS } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface GlassBreakIntroProps {
  playerName: string;
  soundEnabled: boolean;
  reducedMotion: boolean;
  onToggleSound: () => void;
  onFinish: () => void;
}

interface GlassShard {
  id: number;
  clip: string;
  tx: number;
  ty: number;
  tz: number;
  rx: number;
  ry: number;
  rz: number;
  delay: number;
}

// 24 tightly tessellated polygon shards covering the entire viewport (100% x 100%)
const SHARDS: GlassShard[] = [
  // Row 1 (top edge)
  { id: 1, clip: 'polygon(0% 0%, 22% 0%, 16% 24%, 0% 22%)', tx: -34, ty: -30, tz: 140, rx: 42, ry: -35, rz: -24, delay: 0.02 },
  { id: 2, clip: 'polygon(22% 0%, 46% 0%, 44% 21%, 16% 24%)', tx: -18, ty: -36, tz: 180, rx: 56, ry: -12, rz: -14, delay: 0.04 },
  { id: 3, clip: 'polygon(46% 0%, 66% 0%, 58% 24%, 44% 21%)', tx: 4, ty: -38, tz: 210, rx: 64, ry: 18, rz: 10, delay: 0.0 },
  { id: 4, clip: 'polygon(66% 0%, 86% 0%, 78% 26%, 58% 24%)', tx: 22, ty: -34, tz: 160, rx: 48, ry: 32, rz: 19, delay: 0.03 },
  { id: 5, clip: 'polygon(86% 0%, 100% 0%, 100% 28%, 78% 26%)', tx: 38, ty: -26, tz: 120, rx: 36, ry: 44, rz: 28, delay: 0.05 },

  // Row 2 (upper-mid)
  { id: 6, clip: 'polygon(0% 22%, 16% 24%, 24% 46%, 0% 48%)', tx: -40, ty: -10, tz: 150, rx: -18, ry: -52, rz: -20, delay: 0.04 },
  { id: 7, clip: 'polygon(16% 24%, 44% 21%, 48% 42%, 24% 46%)', tx: -20, ty: -14, tz: 260, rx: 68, ry: -34, rz: -16, delay: 0.0 },
  { id: 8, clip: 'polygon(44% 21%, 58% 24%, 56% 47%, 48% 42%)', tx: 2, ty: -12, tz: 340, rx: -72, ry: 22, rz: 14, delay: 0.0 },
  { id: 9, clip: 'polygon(58% 24%, 78% 26%, 72% 48%, 56% 47%)', tx: 24, ty: -12, tz: 280, rx: 58, ry: 38, rz: 21, delay: 0.01 },
  { id: 10, clip: 'polygon(78% 26%, 100% 28%, 100% 52%, 72% 48%)', tx: 42, ty: -6, tz: 140, rx: -22, ry: 54, rz: 26, delay: 0.05 },

  // Row 3 (eye / impact center)
  { id: 11, clip: 'polygon(0% 48%, 24% 46%, 20% 72%, 0% 74%)', tx: -42, ty: 8, tz: 130, rx: -32, ry: -46, rz: -19, delay: 0.05 },
  { id: 12, clip: 'polygon(24% 46%, 48% 42%, 52% 62%, 34% 70%, 20% 72%)', tx: -24, ty: 12, tz: 310, rx: -58, ry: -40, rz: -26, delay: 0.0 },
  { id: 13, clip: 'polygon(48% 42%, 56% 47%, 64% 66%, 52% 62%)', tx: 8, ty: 10, tz: 390, rx: 78, ry: -28, rz: 22, delay: 0.0 },
  { id: 14, clip: 'polygon(56% 47%, 72% 48%, 82% 72%, 64% 66%)', tx: 26, ty: 14, tz: 290, rx: -52, ry: 44, rz: 18, delay: 0.01 },
  { id: 15, clip: 'polygon(72% 48%, 100% 52%, 100% 76%, 82% 72%)', tx: 44, ty: 12, tz: 140, rx: 28, ry: 48, rz: 24, delay: 0.04 },

  // Row 4 (lower-mid)
  { id: 16, clip: 'polygon(0% 74%, 20% 72%, 28% 86%, 0% 90%)', tx: -36, ty: 26, tz: 120, rx: -44, ry: -32, rz: -15, delay: 0.06 },
  { id: 17, clip: 'polygon(20% 72%, 34% 70%, 40% 88%, 28% 86%)', tx: -18, ty: 32, tz: 210, rx: -62, ry: -18, rz: -22, delay: 0.03 },
  { id: 18, clip: 'polygon(34% 70%, 52% 62%, 54% 84%, 40% 88%)', tx: -4, ty: 34, tz: 260, rx: -70, ry: 14, rz: -9, delay: 0.02 },
  { id: 19, clip: 'polygon(52% 62%, 64% 66%, 70% 88%, 54% 84%)', tx: 14, ty: 32, tz: 240, rx: -66, ry: -20, rz: 16, delay: 0.02 },
  { id: 20, clip: 'polygon(64% 66%, 82% 72%, 100% 76%, 100% 92%, 70% 88%)', tx: 34, ty: 28, tz: 150, rx: -48, ry: 34, rz: 21, delay: 0.05 },

  // Row 5 (bottom edge)
  { id: 21, clip: 'polygon(0% 90%, 28% 86%, 24% 100%, 0% 100%)', tx: -28, ty: 44, tz: 90, rx: -38, ry: -20, rz: -18, delay: 0.06 },
  { id: 22, clip: 'polygon(28% 86%, 40% 88%, 54% 84%, 50% 100%, 24% 100%)', tx: -8, ty: 48, tz: 130, rx: -54, ry: 8, rz: -12, delay: 0.04 },
  { id: 23, clip: 'polygon(54% 84%, 70% 88%, 78% 100%, 50% 100%)', tx: 12, ty: 46, tz: 120, rx: -48, ry: -10, rz: 14, delay: 0.05 },
  { id: 24, clip: 'polygon(70% 88%, 100% 92%, 100% 100%, 78% 100%)', tx: 32, ty: 42, tz: 90, rx: -34, ry: 22, rz: 19, delay: 0.07 },
];

export function GlassBreakIntro({
  playerName,
  soundEnabled,
  reducedMotion,
  onToggleSound,
  onFinish,
}: GlassBreakIntroProps) {
  const [phase, setPhase] = useState<'lock' | 'crack' | 'shatter'>('lock');
  const onFinishRef = useRef(onFinish);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    if (reducedMotion) {
      const t = window.setTimeout(() => onFinishRef.current(), 750);
      return () => clearTimeout(t);
    }

    // Immediate opening glass-break sequence: brief lock -> electric crack -> explosive 3D shatter
    const tCrack = window.setTimeout(() => {
      setPhase('crack');
      soundEngine.playSystemNotify();
    }, 680);

    const tShatter = window.setTimeout(() => {
      setPhase('shatter');
      soundEngine.playMirrorShatter();
    }, 1260);

    const tDone = window.setTimeout(() => {
      onFinishRef.current();
    }, 2480);

    return () => {
      clearTimeout(tCrack);
      clearTimeout(tShatter);
      clearTimeout(tDone);
    };
  }, [reducedMotion]);

  const handleShatterNow = () => {
    if (phase === 'shatter') return;
    soundEngine.playMirrorShatter();
    setPhase('shatter');
    window.setTimeout(() => onFinishRef.current(), 950);
  };

  const displayName = (playerName || 'MOHAMMAD UMEZ').toUpperCase();

  return (
    <div
      role="dialog"
      aria-label="Opening glass break introduction"
      onClick={handleShatterNow}
      className={`fixed inset-0 z-[110] overflow-hidden select-none cursor-pointer ${
        phase === 'shatter' ? 'pointer-events-none' : ''
      }`}
      style={{ perspective: '1300px' }}
    >
      {/* Top Controls (remain crisp before shatter) */}
      {phase !== 'shatter' && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="fixed top-6 inset-x-6 z-50 flex items-center justify-between"
        >
          <button
            type="button"
            onClick={onToggleSound}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-[11px] font-mono-sys tracking-[0.14em] uppercase text-slate-200 border border-white/25 bg-black/80 hover:border-blue-400 hover:text-white transition-colors chamfer-sm"
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-blue-400" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-slate-400" />
            )}
            <span>{soundEnabled ? 'SFX ON' : 'SFX OFF'}</span>
          </button>

          <button
            type="button"
            onClick={handleShatterNow}
            className="inline-flex items-center px-4 py-2 text-[11px] font-mono-sys tracking-[0.16em] uppercase text-white border border-violet-400/70 bg-[#5e31ba]/80 hover:bg-[#6d28d9] transition-colors chamfer-sm"
          >
            Break Now
          </button>
        </div>
      )}

      {/* Electric white-blue impact flash right when glass fractures */}
      {phase === 'crack' && !reducedMotion && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.85, 0.15] }}
          transition={{ duration: 0.45 }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30"
          style={{
            background:
              'radial-gradient(circle at 52% 50%, rgba(255,255,255,0.85) 0%, rgba(59,130,246,0.55) 22%, rgba(99,48,196,0.22) 48%, transparent 72%)',
          }}
        />
      )}

      {/* 24 Exploding Reflective Glass Shards carrying the Void Eye Artwork */}
      {SHARDS.map((shard) => (
        <motion.div
          key={shard.id}
          initial={{
            opacity: 1,
            x: '0vw',
            y: '0vh',
            z: 0,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: 1,
          }}
          animate={
            phase === 'shatter'
              ? {
                  opacity: 0,
                  x: `${shard.tx}vw`,
                  y: `${shard.ty}vh`,
                  z: shard.tz,
                  rotateX: shard.rx,
                  rotateY: shard.ry,
                  rotateZ: shard.rz,
                  scale: 0.88,
                }
              : {
                  opacity: 1,
                  x: '0vw',
                  y: '0vh',
                  z: 0,
                  rotateX: 0,
                  rotateY: 0,
                  rotateZ: 0,
                  scale: phase === 'crack' ? 1.015 : 1,
                }
          }
          transition={{
            duration: phase === 'shatter' ? 1.05 : 0.25,
            delay: phase === 'shatter' ? shard.delay : 0,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{
            clipPath: shard.clip,
            transformStyle: 'preserve-3d',
          }}
          className="absolute inset-0 bg-black will-change-transform"
        >
          {/* Reference artwork embedded inside every shard so the actual scene shatters */}
          <img
            src={REFERENCE_ASSETS.introEyeVoid}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-95"
          />

          {/* Glass specular sheen & subtle cobalt/violet edge tint */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                shard.id % 2 === 0
                  ? 'linear-gradient(135deg, rgba(59,130,246,0.12) 0%, transparent 45%, rgba(0,0,0,0.45) 100%)'
                  : 'linear-gradient(225deg, rgba(124,58,237,0.16) 0%, transparent 50%, rgba(0,0,0,0.52) 100%)',
            }}
          />

          {/* Center label duplicated cleanly across shards so the text itself fractures */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-6 bg-black/25">
            <p className="font-mono-sys text-xs sm:text-sm tracking-[0.34em] text-blue-300 mb-3">
              [ SYSTEM BREACH DETECTED ]
            </p>
            <h1 className="poster-italic text-5xl sm:text-7xl md:text-8xl uppercase text-white drop-shadow-[0_0_28px_rgba(59,130,246,0.65)]">
              {displayName}
            </h1>
            <p className="mt-4 font-mono-sys text-[11px] tracking-[0.26em] text-slate-200/90">
              {phase === 'lock' ? 'CLICK OR WAIT TO SHATTER' : 'AWAKENING...'}
            </p>
          </div>
        </motion.div>
      ))}

      {/* Razor-Sharp Lightning Fracture Web SVG on crack phase */}
      {phase === 'crack' && !reducedMotion && (
        <motion.svg
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.14 }}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-40 h-full w-full"
        >
          <g
            stroke="#e0f2fe"
            strokeWidth="0.32"
            fill="none"
            strokeLinecap="round"
            style={{ filter: 'drop-shadow(0 0 4px rgba(59,130,246,1))' }}
          >
            {/* Radiating fractures centered on the glowing eye (52, 47) */}
            <path d="M52 47 L46 0" />
            <path d="M52 47 L58 24 L66 0" />
            <path d="M52 47 L44 21 L22 0" />
            <path d="M52 47 L78 26 L100 28" />
            <path d="M52 47 L72 48 L100 52" />
            <path d="M52 47 L64 66 L82 72 L100 76" />
            <path d="M52 47 L54 84 L50 100" />
            <path d="M52 47 L40 88 L24 100" />
            <path d="M52 47 L34 70 L20 72 L0 74" />
            <path d="M52 47 L24 46 L0 48" />
            <path d="M52 47 L16 24 L0 22" />
            {/* Secondary spiderweb rings */}
            <path d="M44 21 L58 24 L78 26 L72 48 L64 66 L52 62 L34 70 L24 46 Z" />
            <path d="M16 24 L44 21 M58 24 L86 0 M72 48 L82 72 L70 88 L78 100" />
            <path d="M24 46 L16 24 M20 72 L28 86 L24 100 M40 88 L54 84 L70 88" />
          </g>
          <g stroke="#7c3aed" strokeWidth="0.18" fill="none" opacity="0.9">
            <path d="M48 42 L56 47 L64 66" />
            <path d="M52 47 L86 0" />
            <path d="M52 47 L0 90" />
          </g>
        </motion.svg>
      )}
    </div>
  );
}
