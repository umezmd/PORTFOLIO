import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import {
  ABOUT_PARAGRAPHS,
  AFFINITY_TRAITS,
  INTERESTS_LIST,
  ProfileConfig,
  REFERENCE_ASSETS,
  VISION_TEXT,
} from '../data/portfolioData';

interface AboutSectionProps {
  profile: ProfileConfig;
  reducedMotion: boolean;
}

export function AboutSection({ profile, reducedMotion }: AboutSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.18 });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const artY = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);
  const artScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.0, 1.06]);

  const statusRows = [
    { label: 'NAME', value: profile.name },
    { label: 'CLASS', value: profile.playerClass },
    { label: 'RANK', value: profile.rank },
    { label: 'GUILD', value: profile.guild },
    { label: 'SPECIALIZATION', value: profile.specialization },
    { label: 'INSTITUTE', value: `${profile.college}, ${profile.location}` },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="relative z-10 py-16 sm:py-24 px-5 sm:px-8 bg-black"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-white/15 pb-6"
        >
          <div className="space-y-2">
            <p className="font-mono-sys text-xs tracking-[0.28em] text-blue-400">
              [ PLAYER STATUS ]
            </p>
            <h2 className="poster-italic text-4xl sm:text-6xl uppercase text-white">
              Character Window
            </h2>
          </div>
          <p className="font-mono-sys text-xs tracking-[0.16em] text-slate-400">
            01 / DOSSIER
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: High-Contrast Reference Silhouette Artwork with Scroll Shutter */}
          <div className="lg:col-span-5">
            <motion.div
              initial={
                reducedMotion
                  ? false
                  : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.3 }
              }
              animate={
                inView
                  ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
                  : undefined
              }
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-full min-h-[420px] lg:min-h-[640px] w-full overflow-hidden border border-blue-500/40 bg-[#04060d] ink-slash-card"
            >
              <motion.img
                style={reducedMotion ? undefined : { y: artY, scale: artScale }}
                src={REFERENCE_ASSETS.statusSilhouette}
                alt="High-contrast dark coat silhouette framed by jagged ink shadows and electric blue glow"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top will-change-transform"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/25" />

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono-sys text-[10px] tracking-[0.22em] text-blue-300">
                    AWAKENED PROFILE
                  </p>
                  <p className="poster-italic text-2xl sm:text-3xl uppercase text-white">
                    {profile.name}
                  </p>
                </div>
                <span className="font-mono-sys text-[11px] bg-[#5e31ba] text-white px-2.5 py-1">
                  AI · CSE
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right: Holographic Status Window */}
          <div className="lg:col-span-7 relative system-panel chamfer-panel p-6 sm:p-10 space-y-8 overflow-hidden flex flex-col justify-between">
            {inView && !reducedMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-blue-400/20 to-transparent border-b border-blue-400/60 animate-panel-scan"
              />
            )}

            {/* Status Key-Values */}
            <dl className="divide-y divide-white/10 border-b border-white/10">
              {statusRows.map((row) => (
                <div
                  key={row.label}
                  className="py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
                >
                  <dt className="font-mono-sys text-[11px] tracking-[0.2em] text-blue-400 shrink-0">
                    {row.label}
                  </dt>
                  <dd className="text-sm font-medium text-white sm:text-right">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Bio */}
            <div className="space-y-4">
              {ABOUT_PARAGRAPHS.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-sm sm:text-base leading-relaxed text-slate-300 max-w-[65ch]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Interests */}
            <div className="space-y-2 border-t border-white/10 pt-5">
              <p className="font-mono-sys text-[11px] tracking-[0.2em] text-violet-400">
                INTERESTS &amp; FOCUS
              </p>
              <p className="text-sm text-white/95 leading-relaxed">
                {INTERESTS_LIST.join(' · ')}
              </p>
            </div>

            {/* Qualitative Attribute Bars (No fake numeric scores) */}
            <div className="space-y-3.5 border-t border-white/10 pt-5">
              <div className="flex items-baseline justify-between">
                <h3 className="font-mono-sys text-[11px] tracking-[0.2em] text-slate-300">
                  ATTRIBUTES
                </h3>
                <span className="font-mono-sys text-[10px] text-slate-500">
                  Qualitative representation
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                {AFFINITY_TRAITS.map((trait, index) => (
                  <div key={trait.id} className="space-y-1.5">
                    <span className="text-xs font-semibold uppercase tracking-[0.08em] text-white">
                      {trait.label}
                    </span>
                    <div className="h-1.5 w-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={
                          reducedMotion
                            ? { scaleX: trait.visualFill / 100 }
                            : { scaleX: 0 }
                        }
                        animate={
                          inView
                            ? { scaleX: trait.visualFill / 100 }
                            : undefined
                        }
                        transition={{
                          duration: 0.85,
                          delay: 0.15 + index * 0.08,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        style={{ transformOrigin: 'left' }}
                        className={`h-full w-full ${
                          index % 2 === 0
                            ? 'bg-gradient-to-r from-[#3b82f6] to-[#93c5fd]'
                            : 'bg-gradient-to-r from-[#5e31ba] to-[#a78bfa]'
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Vision */}
            <div className="border-t border-white/10 pt-5 space-y-1.5">
              <p className="font-mono-sys text-[11px] tracking-[0.2em] text-blue-400">
                LONG-TERM VISION
              </p>
              <p className="text-sm text-slate-200 leading-relaxed">
                {VISION_TEXT}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
