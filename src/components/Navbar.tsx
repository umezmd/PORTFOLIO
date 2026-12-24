import { useEffect, useState } from 'react';
import { Menu, X, SlidersHorizontal } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_ITEMS } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface NavbarProps {
  brandLabel: string;
  activeSection: string;
  onNavigate: (sectionId: string, useShatter?: boolean) => void;
  onOpenSystem: () => void;
}

export function Navbar({
  brandLabel,
  activeSection,
  onNavigate,
  onOpenSystem,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    soundEngine.playUiClick();
    setMobileOpen(false);
    const currentIdx = NAV_ITEMS.findIndex((item) => item.id === activeSection);
    const targetIdx = NAV_ITEMS.findIndex((item) => item.id === id);
    const farJump = Math.abs(targetIdx - currentIdx) >= 2;
    onNavigate(id, farJump);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-300 ${
        scrolled
          ? 'bg-black/94 border-b border-white/15 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.85)]'
          : 'bg-transparent border-b border-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="poster-italic text-lg sm:text-xl tracking-[0.08em] uppercase text-white whitespace-nowrap shrink-0 hover:text-blue-400 transition-colors focus-visible:outline-none"
        >
          {brandLabel || 'MOHAMMAD UMEZ'}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                onMouseEnter={() => soundEngine.playUiHover()}
                className={`relative py-1 text-xs font-medium tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-gradient-to-r from-[#3b82f6] to-[#7c3aed]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              soundEngine.playSystemNotify();
              onOpenSystem();
            }}
            onMouseEnter={() => soundEngine.playUiHover()}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-[11px] font-mono-sys tracking-[0.16em] uppercase text-white border border-violet-500/70 bg-[#5e31ba]/25 hover:bg-[#5e31ba] transition-colors chamfer-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>System</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => {
              soundEngine.playUiClick();
              setMobileOpen((prev) => !prev);
            }}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center border border-white/25 bg-black/90 text-white hover:border-blue-400 transition-colors chamfer-sm"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-b border-white/20 bg-black px-5 pb-6 pt-3 shadow-2xl"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`flex items-center justify-between py-3.5 text-sm font-medium tracking-[0.14em] uppercase ${
                      isActive ? 'text-blue-400' : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="font-mono-sys text-[11px] text-violet-400">
                        ACTIVE
                      </span>
                    )}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
