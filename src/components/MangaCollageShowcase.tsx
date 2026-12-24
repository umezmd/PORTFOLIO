import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import { ProfileConfig, REFERENCE_ASSETS } from '../data/portfolioData';

interface MangaCollageShowcaseProps {
  profile: ProfileConfig;
  reducedMotion: boolean;
}

export function MangaCollageShowcase({
  profile,
  reducedMotion,
}: MangaCollageShowcaseProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Opposite-speed parallax layers so the small background manga panels feel deep & alive
  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const fgY = useTransform(scrollYProgress, [0, 1], ['4%', '-4%']);
  const fgScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.97, 1.02, 0.99]);

  return (
    <section
      ref={sectionRef}
      aria-label="Shadow Monarch visual interlude and quote"
      className="relative z-10 w-full overflow-hidden bg-black border-y border-violet-500/35"
    >
      {/* Full-bleed crisp manga-panel wall background (no blur so small panels stay clearly visible!) */}
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { y: bgY }}
        className="pointer-events-none absolute -inset-y-12 inset-x-0 grid grid-cols-1 md:grid-cols-3 gap-0 opacity-65 will-change-transform"
      >
        <div className="relative overflow-hidden border-r border-white/15">
          <img
            src={REFERENCE_ASSETS.mangaCollage}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top contrast-[1.08]"
          />
          <div className="absolute inset-0 bg-black/48" />
        </div>
        <div className="relative hidden md:block overflow-hidden border-r border-white/15">
          <img
            src={REFERENCE_ASSETS.mangaCollage}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center contrast-[1.1] grayscale-[0.35]"
          />
          <div className="absolute inset-0 bg-black/58" />
        </div>
        <div className="relative hidden md:block overflow-hidden">
          <img
            src={REFERENCE_ASSETS.mangaCollage}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-bottom contrast-[1.08]"
          />
          <div className="absolute inset-0 bg-black/48" />
        </div>
      </motion.div>

      {/* Subtle top & bottom seam fades into surrounding black sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black to-transparent"
      />

      {/* Foreground Content: Full-detail un-cropped main collage + compatible quote */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left/Primary: Crystal-clear un-cropped manga collage frame */}
          <div className="lg:col-span-6 flex justify-center">
            <motion.div
              style={reducedMotion ? undefined : { y: fgY, scale: fgScale }}
              className="relative w-full max-w-[460px] border-2 border-violet-400/80 bg-black shadow-[0_0_55px_rgba(94,49,186,0.45)] overflow-hidden will-change-transform"
            >
              <img
                src={REFERENCE_ASSETS.mangaCollage}
                alt="Detailed manga collage behind a glowing violet-eyed figure radiating shadow aura"
                referrerPolicy="no-referrer"
                className="w-full h-auto block object-contain contrast-[1.06] brightness-[1.02]"
              />
              {/* Razor-thin cobalt-violet inner accent frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/15"
              />
            </motion.div>
          </div>

          {/* Right: Compatible high-contrast quote panel & real direct links */}
          <div className="lg:col-span-6">
            <div className="bg-black/88 border border-white/20 chamfer-panel p-7 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.9)] space-y-6">
              <p className="font-mono-sys text-xs tracking-[0.28em] text-blue-400">
                [ SHADOW MONARCH · DOCTRINE ]
              </p>

              <blockquote className="space-y-4">
                <p className="poster-italic text-[clamp(2.2rem,5vw,3.9rem)] leading-[0.95] uppercase text-white">
                  &ldquo;POWER IS NOT GIVEN.
                  <span className="block text-violet-400">
                    IT IS FORGED IN THE SHADOWS.
                  </span>
                  &rdquo;
                </p>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg">
                  Every failure is experience points. Every sleepless sprint, hackathon, and prototype is another level unlocked.
                </p>
              </blockquote>

              <div className="pt-5 border-t border-white/15 flex flex-wrap items-center gap-3">
                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono-sys tracking-[0.14em] uppercase border border-white/25 bg-[#090912] text-white hover:border-blue-400 hover:bg-blue-500/20 transition-colors chamfer-sm"
                  >
                    <Github className="h-4 w-4 text-blue-400" />
                    <span>GitHub</span>
                  </a>
                )}
                {profile.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono-sys tracking-[0.14em] uppercase border border-violet-400/60 bg-[#5e31ba]/35 text-white hover:bg-[#5e31ba] transition-colors chamfer-sm"
                  >
                    <Linkedin className="h-4 w-4 text-violet-200" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {profile.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono-sys tracking-[0.14em] uppercase border border-white/25 bg-[#090912] text-white hover:border-violet-400 hover:bg-[#5e31ba]/25 transition-colors chamfer-sm"
                  >
                    <Mail className="h-4 w-4 text-blue-300" />
                    <span>Email</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
