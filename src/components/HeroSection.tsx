import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ChevronDown } from 'lucide-react';
import { ProfileConfig, REFERENCE_ASSETS } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  profile: ProfileConfig;
  reducedMotion: boolean;
  onExplore: () => void;
  onViewProjects: () => void;
}

export function HeroSection({
  profile,
  reducedMotion,
  onExplore,
  onViewProjects,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Dramatic scroll-driven parallax choreography
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const portraitOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.2]);

  const nameLeftX = useTransform(scrollYProgress, [0, 1], ['0%', '-16%']);
  const nameRightX = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const nameParts = profile.name.trim().split(/\s+/);
  const firstName = nameParts[0] || 'MOHAMMAD';
  const lastName = nameParts.slice(1).join(' ') || 'UMEZ';

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[92vh] w-full flex items-center overflow-hidden bg-black"
    >
      {/* Pure black void + Attached cobalt-lit portrait blended seamlessly on right */}
      <motion.div
        aria-hidden="true"
        style={
          reducedMotion
            ? undefined
            : { scale: portraitScale, y: portraitY, opacity: portraitOpacity }
        }
        className="pointer-events-none absolute inset-0 z-[1] flex justify-end will-change-transform"
      >
        <div className="relative h-full w-full md:w-[68%] lg:w-[58%] overflow-hidden">
          <img
            src={REFERENCE_ASSETS.heroPortrait}
            alt="Dark silhouette portrait lit by electric cobalt rim light"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[50%_22%] opacity-95"
          />
          {/* Seamless edge fades into pure #000000 void */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/75" />
        </div>
      </motion.div>

      {/* Diagonal subtle royal-violet ink slash accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[36%] z-[2] h-72 w-24 -skew-x-[30deg] bg-gradient-to-t from-[#5e31ba]/40 to-transparent blur-sm"
      />

      {/* Left Editorial Poster Typography */}
      <motion.div
        style={reducedMotion ? undefined : { opacity: contentOpacity, y: contentY }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 pt-28 pb-24"
      >
        <div className="max-w-3xl space-y-6">
          {/* Sharp unboxed kicker */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-sys text-xs tracking-[0.26em] uppercase">
            <span className="text-blue-400">[ SHADOW MONARCH ]</span>
            <span className="text-slate-600" aria-hidden="true">/</span>
            <span className="text-slate-300">VIIT · VISAKHAPATNAM</span>
          </div>

          {/* Split-Scrolling Monumental Name Display */}
          <h1 className="poster-italic uppercase leading-[0.88] text-white select-none">
            <motion.span
              style={reducedMotion ? undefined : { x: nameLeftX }}
              className="block text-[clamp(3.6rem,10vw,8.2rem)] drop-shadow-[0_6px_30px_rgba(59,130,246,0.3)] will-change-transform"
            >
              {firstName}
            </motion.span>
            <motion.span
              style={reducedMotion ? undefined : { x: nameRightX }}
              className="block text-[clamp(3.6rem,10vw,8.2rem)] bg-gradient-to-r from-[#ffffff] via-[#93c5fd] to-[#a78bfa] bg-clip-text text-transparent will-change-transform"
            >
              {lastName}
            </motion.span>
          </h1>

          {/* Signature Manifesto Line */}
          <p className="max-w-xl text-base sm:text-xl font-semibold tracking-[0.02em] text-white/95 leading-snug">
            I am not here to follow the system. I am here to build my own.
          </p>

          {/* Identity metadata */}
          <p className="max-w-xl text-sm sm:text-base text-slate-300 leading-relaxed">
            {profile.roleLine} · Developer · Innovator · Aspiring Entrepreneur
          </p>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-4 pt-3">
            <MagneticButton variant="primary" onClick={onExplore}>
              <span>Explore My World</span>
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton variant="secondary" onClick={onViewProjects}>
              <span>View Projects</span>
            </MagneticButton>
          </div>

          {/* Verified Milestone Strip */}
          <div className="pt-8 mt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono-sys tracking-[0.14em] text-slate-300">
            <span>
              <strong className="text-violet-400">2ND PLACE</strong> · HACKAP
            </span>
            <span className="text-slate-700" aria-hidden="true">|</span>
            <span>
              <strong className="text-blue-400">TOP 30</strong> · 24-HR HACKATHON
            </span>
            <span className="text-slate-700" aria-hidden="true">|</span>
            <span>
              <strong className="text-white">PROOFBOARD</strong>
            </span>
          </div>
        </div>
      </motion.div>

      {/* Scroll Prompt */}
      <button
        type="button"
        onClick={onExplore}
        aria-label="Scroll to About section"
        className="group absolute bottom-7 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-400 hover:text-blue-300 transition-colors focus-visible:outline-none"
      >
        <span className="font-mono-sys text-[10px] tracking-[0.28em] uppercase">
          Scroll
        </span>
        <span className="relative h-7 w-4 border border-white/30 group-hover:border-blue-400 transition-colors overflow-hidden flex justify-center">
          <span className="h-2 w-0.5 bg-blue-400 animate-scroll-drop mt-1" />
        </span>
        <ChevronDown className="h-3.5 w-3.5 -mt-1 text-violet-400" />
      </button>
    </section>
  );
}
