import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { PHILOSOPHY_QUOTE, REFERENCE_ASSETS } from '../data/portfolioData';

interface PurplePosterSectionProps {
  reducedMotion: boolean;
}

function IlluminatedWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.65;
  const end = start + 0.16;
  const opacity = useTransform(progress, [start, end], [0.24, 1]);
  const y = useTransform(progress, [start, end], [8, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className="inline-block mr-[0.28em] will-change-transform"
    >
      {word}
    </motion.span>
  );
}

export function PurplePosterSection({ reducedMotion }: PurplePosterSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const posterY = useTransform(scrollYProgress, [0, 1], ['8%', '-10%']);
  const posterScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1.03, 0.98]);
  const words = PHILOSOPHY_QUOTE.split(' ');

  return (
    <section
      ref={sectionRef}
      aria-label="Philosophy manifesto"
      className="relative z-10 overflow-hidden text-white py-24 sm:py-32 px-5 sm:px-8 border-y border-violet-500/35"
      style={{
        background:
          'linear-gradient(135deg, #000000 0%, #0d061f 36%, #2f1469 70%, #5e31ba 100%)',
      }}
    >
      {/* Top & bottom soft vignette fades so it never feels like a harsh abrupt slab */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent"
      />

      {/* Diagonal black ink slashes matching the reference poster */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-12 h-64 w-2/3 bg-black/75 -skew-x-[32deg] opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-12 h-52 w-3/4 bg-black/75 -skew-x-[28deg] opacity-40"
      />

      <div className="relative z-10 mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Monumental Poster Headline + Scroll-Illuminated Philosophy */}
        <div className="lg:col-span-7 space-y-8">
          <p className="font-mono-sys text-xs tracking-[0.28em] text-blue-400">
            [ MANIFESTO ]
          </p>

          <h2 className="poster-italic text-[clamp(3.2rem,8vw,6.8rem)] leading-[0.88] uppercase text-white drop-shadow-[6px_6px_0_rgba(0,0,0,0.85)]">
            LEVEL UP.
            <br />
            BUILD YOUR
            <br />
            OWN SYSTEM.
          </h2>

          {/* Scroll-driven word-by-word illumination reveal */}
          <p className="text-xl sm:text-3xl font-semibold leading-snug text-white max-w-2xl">
            {reducedMotion
              ? PHILOSOPHY_QUOTE
              : words.map((word, idx) => (
                  <IlluminatedWord
                    key={idx}
                    word={word}
                    index={idx}
                    total={words.length}
                    progress={scrollYProgress}
                  />
                ))}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 font-mono-sys text-xs tracking-[0.18em] uppercase text-white/90">
            <span>MOHAMMAD UMEZ</span>
            <span aria-hidden="true" className="text-black font-bold">/</span>
            <span>CSE · ARTIFICIAL INTELLIGENCE</span>
            <span aria-hidden="true" className="text-black font-bold">/</span>
            <span>BUILD · INNOVATE · LEAD</span>
          </div>
        </div>

        {/* Right: Attached Reference Poster Artwork with Scroll Parallax */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div
            style={reducedMotion ? undefined : { y: posterY, scale: posterScale }}
            className="relative w-full max-w-[380px] border-4 border-black bg-black shadow-[14px_14px_0_rgba(0,0,0,0.92)] overflow-hidden will-change-transform"
          >
            <img
              src={REFERENCE_ASSETS.purplePoster}
              alt="Bold purple manga poster reading Level Up Your Self with glowing violet eyes"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
