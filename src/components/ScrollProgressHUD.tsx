import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { NAV_ITEMS } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface ScrollProgressHUDProps {
  activeSection: string;
  onNavigate: (id: string, useShatter?: boolean) => void;
}

export function ScrollProgressHUD({
  activeSection,
  onNavigate,
}: ScrollProgressHUDProps) {
  const { scrollYProgress } = useScroll();
  const smoothScale = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      setPercent(Math.round(latest * 100));
    });
  }, [scrollYProgress]);

  return (
    <>
      {/* Razor-thin top scroll progress beam */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothScale, transformOrigin: 'left' }}
        className="fixed inset-x-0 top-0 z-[70] h-[3px] bg-gradient-to-r from-[#3b82f6] via-[#a855f7] to-[#ffffff]"
      />

      {/* Minimal Right-Edge Chapter Index Rail (Desktop only) */}
      <aside
        aria-label="Chapter progress navigation"
        className="fixed right-5 top-1/2 z-40 hidden xl:flex -translate-y-1/2 flex-col items-end gap-2.5"
      >
        {NAV_ITEMS.map((item, idx) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                soundEngine.playUiClick();
                onNavigate(item.id, false);
              }}
              onMouseEnter={() => soundEngine.playUiHover()}
              className="group flex items-center gap-2.5 focus-visible:outline-none"
              aria-label={`Jump to ${item.label}`}
            >
              <span
                className={`font-mono-sys text-[10px] tracking-[0.18em] uppercase transition-opacity duration-200 ${
                  isActive
                    ? 'opacity-100 text-white'
                    : 'opacity-0 group-hover:opacity-80 text-slate-400'
                }`}
              >
                {item.label}
              </span>
              <span
                className={`block transition-[width,background-color] duration-200 ${
                  isActive
                    ? 'h-[3px] w-7 bg-gradient-to-r from-blue-400 to-violet-400'
                    : 'h-[2px] w-3 bg-slate-600 group-hover:w-5 group-hover:bg-blue-400'
                }`}
              />
              <span
                className={`font-mono-sys text-[10px] ${
                  isActive ? 'text-blue-300' : 'text-slate-600'
                }`}
              >
                0{idx + 1}
              </span>
            </button>
          );
        })}

        <div className="mt-2 pt-2 border-t border-white/10 font-mono-sys text-[10px] tracking-[0.16em] text-violet-300">
          {String(percent).padStart(3, '0')}%
        </div>
      </aside>
    </>
  );
}
