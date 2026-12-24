import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ACHIEVEMENTS } from '../data/portfolioData';

interface AchievementsSectionProps {
  reducedMotion: boolean;
}

function RankCrest({ accent }: { accent: 'cobalt' | 'violet' | 'silver' }) {
  const stroke =
    accent === 'cobalt'
      ? '#3b82f6'
      : accent === 'violet'
        ? '#a78bfa'
        : '#f8fafc';
  const fill =
    accent === 'cobalt'
      ? 'rgba(59,130,246,0.16)'
      : accent === 'violet'
        ? 'rgba(94,49,186,0.28)'
        : 'rgba(255,255,255,0.08)';

  return (
    <svg
      viewBox="0 0 64 64"
      className="h-14 w-14 shrink-0"
      aria-hidden="true"
    >
      <polygon
        points="32,4 58,20 58,44 32,60 6,44 6,20"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.6"
      />
      <polygon
        points="32,14 48,32 32,50 16,32"
        fill="none"
        stroke={stroke}
        strokeWidth="1.2"
        opacity="0.85"
      />
      <circle cx="32" cy="32" r="3.5" fill={stroke} />
    </svg>
  );
}

export function AchievementsSection({ reducedMotion }: AchievementsSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      id="achievements"
      ref={ref}
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 bg-black"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-white/15 pb-6"
        >
          <div className="space-y-2">
            <p className="font-mono-sys text-xs tracking-[0.28em] text-violet-400">
              [ HUNTER RANKING ]
            </p>
            <h2 className="poster-italic text-4xl sm:text-6xl uppercase text-white">
              Earned Milestones
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md sm:text-right">
            Every rank reflects verified effort across competitive hackathons and applied engineering builds.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={reducedMotion ? false : { opacity: 0, y: 22 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative flex flex-col justify-between system-panel chamfer-panel p-7 sm:p-8 transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-blue-400/75"
            >
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <RankCrest accent={item.accent} />
                  <span className="font-mono-sys text-[11px] tracking-[0.18em] text-slate-400">
                    {item.stageTag}
                  </span>
                </div>

                <div className="space-y-2">
                  <p
                    className={`font-mono-sys text-xs tracking-[0.2em] ${
                      item.accent === 'cobalt'
                        ? 'text-blue-400'
                        : item.accent === 'violet'
                          ? 'text-violet-400'
                          : 'text-white'
                    }`}
                  >
                    {item.rankLabel}
                  </p>
                  <h3 className="poster-italic text-3xl uppercase text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-400">
                    {item.context}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>

              <div className="mt-8 h-[2px] w-full bg-gradient-to-r from-[#3b82f6] via-[#7c3aed] to-transparent" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
