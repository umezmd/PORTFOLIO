import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MirrorBreakTransitionProps {
  active: boolean;
  onComplete: () => void;
  onMidpoint?: () => void;
  reducedMotion?: boolean;
}

interface ShardSpec {
  id: number;
  clip: string;
  tx: number;
  ty: number;
  rotZ: number;
  rotX: number;
  rotY: number;
  delay: number;
}

// Precisely tessellated reflective mirror shards covering the full 100x100 viewport
const SHARDS: ShardSpec[] = [
  { id: 1, clip: 'polygon(0% 0%, 34% 0%, 22% 28%, 0% 34%)', tx: -26, ty: -24, rotZ: -18, rotX: 35, rotY: -22, delay: 0.02 },
  { id: 2, clip: 'polygon(34% 0%, 66% 0%, 52% 22%, 22% 28%)', tx: -6, ty: -30, rotZ: -8, rotX: 45, rotY: 12, delay: 0.04 },
  { id: 3, clip: 'polygon(66% 0%, 100% 0%, 100% 32%, 74% 26%, 52% 22%)', tx: 28, ty: -26, rotZ: 16, rotX: 38, rotY: 28, delay: 0.01 },
  { id: 4, clip: 'polygon(0% 34%, 22% 28%, 36% 52%, 14% 68%, 0% 62%)', tx: -32, ty: 2, rotZ: -22, rotX: -14, rotY: -40, delay: 0.05 },
  { id: 5, clip: 'polygon(22% 28%, 52% 22%, 50% 48%, 36% 52%)', tx: -12, ty: -10, rotZ: -14, rotX: 50, rotY: -35, delay: 0.0 },
  { id: 6, clip: 'polygon(52% 22%, 74% 26%, 68% 54%, 50% 48%)', tx: 16, ty: -8, rotZ: 14, rotX: -48, rotY: 32, delay: 0.0 },
  { id: 7, clip: 'polygon(74% 26%, 100% 32%, 100% 66%, 80% 58%, 68% 54%)', tx: 34, ty: 4, rotZ: 22, rotX: 18, rotY: 42, delay: 0.04 },
  { id: 8, clip: 'polygon(0% 62%, 14% 68%, 28% 100%, 0% 100%)', tx: -28, ty: 28, rotZ: -16, rotX: -32, rotY: -25, delay: 0.06 },
  { id: 9, clip: 'polygon(14% 68%, 36% 52%, 50% 48%, 54% 78%, 28% 100%)', tx: -10, ty: 32, rotZ: -9, rotX: -42, rotY: 18, delay: 0.03 },
  { id: 10, clip: 'polygon(50% 48%, 68% 54%, 80% 58%, 74% 100%, 54% 78%)', tx: 12, ty: 30, rotZ: 11, rotX: -44, rotY: -16, delay: 0.02 },
  { id: 11, clip: 'polygon(80% 58%, 100% 66%, 100% 100%, 74% 100%)', tx: 30, ty: 28, rotZ: 20, rotX: -36, rotY: 26, delay: 0.05 },
  { id: 12, clip: 'polygon(28% 100%, 54% 78%, 74% 100%)', tx: 2, ty: 42, rotZ: 6, rotX: -55, rotY: 12, delay: 0.04 },
];

export function MirrorBreakTransition({
  active,
  onComplete,
  onMidpoint,
  reducedMotion = false,
}: MirrorBreakTransitionProps) {
  const [phase, setPhase] = useState<'idle' | 'crack' | 'shatter'>('idle');

  useEffect(() => {
    if (!active) {
      setPhase('idle');
      return;
    }

    if (reducedMotion) {
      const tMid = window.setTimeout(() => onMidpoint?.(), 80);
      const tDone = window.setTimeout(() => onComplete(), 240);
      return () => {
        clearTimeout(tMid);
        clearTimeout(tDone);
      };
    }

    setPhase('crack');
    const tCrack = window.setTimeout(() => {
      onMidpoint?.();
      setPhase('shatter');
    }, 290);
    const tDone = window.setTimeout(() => {
      setPhase('idle');
      onComplete();
    }, 1180);

    return () => {
      clearTimeout(tCrack);
      clearTimeout(tDone);
    };
  }, [active, onComplete, onMidpoint, reducedMotion]);

  return (
    <AnimatePresence>
      {active && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[100] pointer-events-none overflow-hidden"
          style={{ perspective: '1200px' }}
        >
          {/* Flash pulse at crack origin */}
          {!reducedMotion && (
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{
                opacity: phase === 'crack' ? 0.65 : 0,
                scale: phase === 'crack' ? 1.1 : 1.7,
              }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 48%, rgba(255,255,255,0.5), rgba(59,130,246,0.32) 24%, rgba(94,49,186,0.2) 48%, transparent 66%)',
              }}
            />
          )}

          {/* Shards layer */}
          {!reducedMotion ? (
            SHARDS.map((shard) => (
              <motion.div
                key={shard.id}
                initial={{
                  opacity: 0,
                  scale: 1,
                  x: '0vw',
                  y: '0vh',
                  rotateZ: 0,
                  rotateX: 0,
                  rotateY: 0,
                }}
                animate={
                  phase === 'crack'
                    ? {
                        opacity: 0.96,
                        scale: 1,
                        x: '0vw',
                        y: '0vh',
                        rotateZ: 0,
                        rotateX: 0,
                        rotateY: 0,
                      }
                    : {
                        opacity: 0,
                        scale: 0.82,
                        x: `${shard.tx}vw`,
                        y: `${shard.ty}vh`,
                        rotateZ: shard.rotZ,
                        rotateX: shard.rotX,
                        rotateY: shard.rotY,
                      }
                }
                transition={{
                  duration: phase === 'crack' ? 0.16 : 0.78,
                  delay: phase === 'crack' ? 0 : shard.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  clipPath: shard.clip,
                  background:
                    shard.id % 2 === 0
                      ? 'linear-gradient(135deg, rgba(16,24,62,0.9) 0%, rgba(2,2,6,0.96) 55%, rgba(59,130,246,0.22) 100%)'
                      : 'linear-gradient(225deg, rgba(46,20,96,0.88) 0%, rgba(2,2,6,0.96) 60%, rgba(124,58,237,0.28) 100%)',
                  boxShadow: 'inset 0 0 24px rgba(59, 130, 246, 0.28)',
                }}
                className="absolute inset-0 will-change-transform"
              />
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black"
            />
          )}

          {/* Hairline luminous fracture lines radiating from center */}
          {!reducedMotion && phase === 'crack' && (
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <g
                stroke="#e0e7ff"
                strokeWidth="0.24"
                fill="none"
                strokeLinecap="round"
                opacity="0.95"
                style={{ filter: 'drop-shadow(0 0 4px rgba(59,130,246,1))' }}
              >
                <path d="M50 48 L34 0" />
                <path d="M50 48 L52 22 L66 0" />
                <path d="M50 48 L74 26 L100 32" />
                <path d="M50 48 L68 54 L80 58 L100 66" />
                <path d="M50 48 L54 78 L74 100" />
                <path d="M50 48 L36 52 L14 68 L0 62" />
                <path d="M50 48 L22 28 L0 34" />
                <path d="M36 52 L28 100" />
                <path d="M22 28 L52 22 L74 26" />
                <path d="M68 54 L54 78 L14 68" />
                <path d="M80 58 L74 100" />
                <path d="M14 68 L28 100" />
              </g>
            </svg>
          )}
        </div>
      )}
    </AnimatePresence>
  );
}
