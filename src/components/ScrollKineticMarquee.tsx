import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useVelocity,
  useSpring,
} from 'framer-motion';

interface ScrollKineticMarqueeProps {
  items: string[];
  tone?: 'dark' | 'violet';
  skewed?: boolean;
}

export function ScrollKineticMarquee({
  items,
  tone = 'dark',
  skewed = false,
}: ScrollKineticMarqueeProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });

  // Shift marquee subtly with scroll velocity for tactile momentum
  const skewX = useTransform(smoothVelocity, [-2500, 2500], [-6, 6]);
  const xShift = useTransform(scrollY, [0, 3200], [0, -320]);

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`relative z-20 w-full overflow-hidden py-4 select-none ${
        skewed ? '-rotate-1 scale-[1.03] my-6' : ''
      } ${
        tone === 'violet'
          ? 'bg-gradient-to-r from-[#06030d] via-[#4a2299] to-[#06030d] border-y border-violet-400/35 text-white'
          : 'bg-[#04040a] border-y border-blue-500/25 text-slate-200'
      }`}
    >
      <motion.div
        style={{ skewX, x: xShift }}
        className="flex w-max items-center gap-10 whitespace-nowrap will-change-transform"
      >
        {repeated.map((text, idx) => (
          <span key={idx} className="inline-flex items-center gap-10">
            <span className="poster-italic text-2xl sm:text-4xl uppercase tracking-[0.04em]">
              {text}
            </span>
            <span
              className={`h-2.5 w-2.5 rotate-45 ${
                tone === 'violet' ? 'bg-blue-400' : 'bg-violet-400'
              }`}
            />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
