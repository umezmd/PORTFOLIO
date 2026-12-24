import { useEffect, useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { QUEST_PROJECTS, QuestProject } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface ProjectsSectionProps {
  reducedMotion: boolean;
}

interface TiltCardProps {
  project: QuestProject;
  reducedMotion: boolean;
  onSelect: (project: QuestProject) => void;
}

function QuestTiltCard({ project, reducedMotion, onSelect }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [imgError, setImgError] = useState(false);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current || e.pointerType !== 'mouse') return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 7, ry: px * 9 });
  };

  const handleLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div style={{ perspective: '1100px' }}>
      <div
        ref={cardRef}
        role="button"
        tabIndex={0}
        onPointerMove={handleMove}
        onPointerEnter={() => soundEngine.playUiHover()}
        onPointerLeave={handleLeave}
        onClick={() => {
          soundEngine.playPortalOpen();
          onSelect(project);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            soundEngine.playPortalOpen();
            onSelect(project);
          }
        }}
        style={{
          transform: reducedMotion
            ? undefined
            : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
        className="group relative flex flex-col h-full system-panel chamfer-panel overflow-hidden cursor-pointer transition-[transform,border-color,box-shadow] duration-200 hover:border-blue-400/80 hover:shadow-[0_24px_70px_rgba(94,49,186,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      >
        {/* Artwork Header with unified cobalt-violet color grade */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
          {!imgError ? (
            <img
              src={project.imageUrl}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover saturate-[0.72] contrast-[1.12] transition-transform duration-700 group-hover:scale-105 group-hover:saturate-100"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#06060f] via-black to-[#22104a]">
              <span className="poster-italic text-3xl uppercase text-violet-300/80">
                {project.title}
              </span>
            </div>
          )}
          {/* Subtle violet/black grade wash so card artwork matches reference images */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#4c1d95]/28 mix-blend-color pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05050a] via-black/35 to-transparent" />
        </div>

        {/* Content Body */}
        <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 space-y-6 bg-[#05050a]">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-sys text-[11px] tracking-[0.18em]">
              <span className="text-blue-400">{project.code}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-violet-400">{project.status}</span>
            </div>

            <h3 className="poster-italic text-3xl sm:text-4xl uppercase text-white group-hover:text-blue-200 transition-colors">
              {project.title}
            </h3>

            <p className="text-sm font-semibold text-violet-300">
              {project.achievement}
            </p>

            <p className="text-sm leading-relaxed text-slate-300">
              {project.summary}
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t border-white/10">
            <p className="font-mono-sys text-[11px] text-slate-400">
              {project.techStack.length > 0
                ? project.techStack.join(' · ')
                : project.techPlaceholderNote}
            </p>

            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 font-mono-sys text-xs tracking-[0.16em] uppercase text-white group-hover:text-blue-400 transition-colors">
                <span>Open Mission Briefing</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              <span className="font-mono-sys text-[11px] text-slate-500">
                Links Editable
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection({ reducedMotion }: ProjectsSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const [selected, setSelected] = useState<QuestProject | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <section
      id="projects"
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
            <p className="font-mono-sys text-xs tracking-[0.28em] text-blue-400">
              [ ACTIVE QUESTS ]
            </p>
            <h2 className="poster-italic text-4xl sm:text-6xl uppercase text-white">
              Quest Log
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md sm:text-right">
            Verified hackathon missions built under real pressure. Click any mission to open its full briefing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {QUEST_PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.65, delay: index * 0.12 }}
              className="h-full"
            >
              <QuestTiltCard
                project={project}
                reducedMotion={reducedMotion}
                onSelect={setSelected}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mission Briefing Modal */}
      <AnimatePresence>
        {selected && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.title} mission briefing`}
            className="fixed inset-0 z-[98] flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-black/90"
            />

            <motion.div
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto system-panel chamfer-panel bg-[#05050a]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
                <img
                  src={selected.imageUrl}
                  alt={selected.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover saturate-[0.75] contrast-[1.12]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#4c1d95]/28 mix-blend-color pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05050a] via-black/35 to-transparent" />
                <button
                  type="button"
                  aria-label="Close mission briefing"
                  onClick={() => {
                    soundEngine.playUiClick();
                    setSelected(null);
                  }}
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center border border-white/30 bg-black/90 text-white hover:border-blue-400 hover:bg-[#5e31ba] transition-colors chamfer-sm"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="absolute bottom-5 left-6 right-6">
                  <p className="font-mono-sys text-xs tracking-[0.22em] text-blue-400">
                    [ MISSION BRIEFING · {selected.code} ]
                  </p>
                  <h3 className="mt-1 poster-italic text-4xl sm:text-5xl uppercase text-white">
                    {selected.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono-sys tracking-[0.14em] border-b border-white/10 pb-4">
                  <span className="text-blue-400">{selected.achievement}</span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="text-violet-400">{selected.status}</span>
                </div>

                <p className="text-base leading-relaxed text-slate-200">
                  {selected.summary}
                </p>

                <div className="space-y-2.5">
                  <p className="font-mono-sys text-[11px] tracking-[0.2em] text-slate-400">
                    MISSION NOTES
                  </p>
                  <ul className="space-y-2.5">
                    {selected.missionDetails.map((detail, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-violet-400"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 border-t border-white/10 pt-5">
                  <p className="font-mono-sys text-[11px] tracking-[0.2em] text-slate-400">
                    TECHNOLOGY STACK
                  </p>
                  <p className="text-sm text-slate-400 font-mono-sys">
                    {selected.techStack.length > 0
                      ? selected.techStack.join(' · ')
                      : selected.techPlaceholderNote}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {selected.githubUrl ? (
                    <a
                      href={selected.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono-sys tracking-[0.14em] uppercase border border-blue-400/70 bg-blue-500/15 text-white hover:bg-blue-500/25 transition-colors chamfer-sm"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub Repository</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono-sys border border-dashed border-white/20 text-slate-400 chamfer-sm">
                      <Github className="h-4 w-4" />
                      <span>GitHub link placeholder</span>
                    </span>
                  )}

                  {selected.liveDemoUrl ? (
                    <a
                      href={selected.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono-sys tracking-[0.14em] uppercase border border-violet-400/70 bg-[#5e31ba]/40 text-white hover:bg-[#5e31ba] transition-colors chamfer-sm"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono-sys border border-dashed border-white/20 text-slate-400 chamfer-sm">
                      <ExternalLink className="h-4 w-4" />
                      <span>Live demo placeholder</span>
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
