import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ScrollFractureDividerProps {
  label: string;
  reducedMotion?: boolean;
}

export function ScrollFractureDivider({
  label,
  reducedMotion = false,
}: ScrollFractureDividerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const gapY = useTransform(scrollYProgress, [0.15, 0.5, 0.85], [0, 14, 2]);
  const negGapY = useTransform(gapY, (v) => -v);
  const glowOpacity = useTransform(scrollYProgress, [0.15, 0.5, 0.85], [0.15, 1, 0.25]);
  const lineScale = useTransform(scrollYProgress, [0.1, 0.5], [0.25, 1]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative z-10 w-full py-12 overflow-hidden bg-black"
    >
      {/* Glowing internal rift revealed as the fracture opens on scroll */}
      <motion.div
        style={reducedMotion ? undefined : { opacity: glowOpacity }}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-14 bg-gradient-to-r from-transparent via-blue-500/25 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-center">
        <motion.div
          style={reducedMotion ? undefined : { scaleX: lineScale, y: gapY }}
          className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-blue-400 to-violet-500"
        />

        <span className="mx-6 font-mono-sys text-[11px] tracking-[0.28em] uppercase text-blue-300/90 whitespace-nowrap">
          {label}
        </span>

        <motion.div
          style={reducedMotion ? undefined : { scaleX: lineScale, y: negGapY }}
          className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-violet-400 to-blue-500"
        />
      </div>

      {/* Subtle diagonal glass crack hairline */}
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-10 w-full opacity-40"
      >
        <path
          d="M0 20 L180 18 L240 28 L390 14 L510 22 L600 10 L710 26 L860 15 L990 25 L1200 20"
          fill="none"
          stroke="#60a5fa"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
