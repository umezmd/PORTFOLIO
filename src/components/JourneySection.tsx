import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { JOURNEY_STAGES } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface JourneySectionProps {
  reducedMotion: boolean;
}

export function JourneySection({ reducedMotion }: JourneySectionProps) {
  const wrapperRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !wrapperRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      const wrapper = wrapperRef.current;
      if (!track || !wrapper) return;

      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - wrapper.clientWidth + 64);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: () => `+=${getScrollAmount() + 260}`,
          scrub: 0.7,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top top',
              end: () => `+=${getScrollAmount() + 260}`,
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section
      id="journey"
      ref={wrapperRef}
      className="relative z-10 py-24 lg:py-0 lg:min-h-screen flex flex-col justify-center overflow-hidden bg-black"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 mb-10 lg:mb-12">
        <p className="font-mono-sys text-xs tracking-[0.28em] text-blue-400">
          [ THE LEVELING ARC ]
        </p>
        <div className="mt-2 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <h2 className="poster-italic text-4xl sm:text-6xl uppercase text-white">
            My Journey
          </h2>
          <p className="text-xs font-mono-sys tracking-[0.16em] text-slate-400">
            Scroll to progress through Stage 01 → Stage 05
          </p>
        </div>

        <div className="mt-6 h-[2px] w-full bg-white/10 overflow-hidden">
          <div
            ref={progressBarRef}
            style={{ transformOrigin: 'left' }}
            className="h-full w-full bg-gradient-to-r from-[#3b82f6] via-[#7c3aed] to-[#ffffff]"
          />
        </div>
      </div>

      <div className="w-full overflow-x-auto lg:overflow-visible px-5 sm:px-8 lg:px-16 pb-6 snap-x snap-mandatory lg:snap-none">
        <div
          ref={trackRef}
          className="relative flex flex-row gap-6 sm:gap-8 w-max items-stretch"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-9 left-8 right-8 h-px bg-gradient-to-r from-[#3b82f6]/60 via-[#7c3aed]/75 to-[#3b82f6]/45"
          />

          {JOURNEY_STAGES.map((stage, idx) => (
            <article
              key={stage.id}
              className="relative snap-start w-[300px] sm:w-[360px] lg:w-[390px] shrink-0 system-panel chamfer-panel p-7 sm:p-8 flex flex-col justify-between"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-5 w-5 rotate-45 items-center justify-center border border-blue-400 bg-black shadow-[0_0_16px_rgba(59,130,246,0.55)]">
                    <span className="h-1.5 w-1.5 bg-violet-400" />
                  </span>
                  <span className="font-mono-sys text-[11px] tracking-[0.22em] text-blue-400">
                    {stage.stageNumber}
                  </span>
                </div>

                <div className="pt-2 space-y-1.5">
                  <h3 className="poster-italic text-3xl uppercase text-white">
                    {stage.title}
                  </h3>
                  <p className="text-xs font-mono-sys tracking-[0.14em] uppercase text-violet-400">
                    {stage.subtitle}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-slate-300">
                  {stage.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono-sys">
                <span className="text-slate-500">0{idx + 1} / 05</span>
                {stage.highlight ? (
                  <span className="text-blue-400">{stage.highlight}</span>
                ) : (
                  <span className="text-slate-500">Ongoing Arc</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
