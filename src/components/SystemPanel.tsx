import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Volume2, VolumeX, RotateCcw, Sparkles, Save } from 'lucide-react';
import { NAV_ITEMS, ProfileConfig } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface SystemPanelProps {
  open: boolean;
  onClose: () => void;
  profile: ProfileConfig;
  onUpdateProfile: (next: ProfileConfig) => void;
  onResetAll: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onReplayIntro: () => void;
  onPreviewShatter: () => void;
  onNavigate: (id: string, shatter?: boolean) => void;
}

export function SystemPanel({
  open,
  onClose,
  profile,
  onUpdateProfile,
  onResetAll,
  soundEnabled,
  onToggleSound,
  onReplayIntro,
  onPreviewShatter,
  onNavigate,
}: SystemPanelProps) {
  const [draft, setDraft] = useState<ProfileConfig>(profile);
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    setDraft(profile);
  }, [profile, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(draft);
    soundEngine.playSystemNotify();
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2200);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="System interface panel"
          className="fixed inset-0 z-[95] flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/82"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/15 bg-[#05050a] shadow-[0_0_60px_rgba(0,0,0,0.9)] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-white/15 px-6 py-5">
              <div>
                <p className="font-mono-sys text-[11px] tracking-[0.22em] text-blue-400">
                  [ SYSTEM INTERFACE ]
                </p>
                <h2 className="mt-1 poster-italic text-2xl uppercase text-white">
                  Status &amp; Controls
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close system panel"
                onClick={() => {
                  soundEngine.playUiClick();
                  onClose();
                }}
                className="inline-flex h-9 w-9 items-center justify-center border border-white/25 text-white hover:border-blue-400 hover:bg-[#5e31ba] transition-colors chamfer-sm"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-7 px-6 py-6">
              {/* Environment Controls */}
              <div className="space-y-3">
                <p className="font-mono-sys text-[11px] tracking-[0.18em] text-slate-400">
                  ENVIRONMENT CONTROLS
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={onToggleSound}
                    className={`flex items-center justify-between px-3.5 py-2.5 text-xs font-mono-sys border transition-colors chamfer-sm ${
                      soundEnabled
                        ? 'border-blue-400 bg-blue-500/20 text-white'
                        : 'border-white/15 bg-black text-slate-300 hover:border-blue-400/60'
                    }`}
                  >
                    <span>Audio</span>
                    <span className="inline-flex items-center gap-1.5">
                      {soundEnabled ? (
                        <Volume2 className="h-3.5 w-3.5 text-blue-400" />
                      ) : (
                        <VolumeX className="h-3.5 w-3.5 text-slate-400" />
                      )}
                      {soundEnabled ? 'ON' : 'OFF'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onPreviewShatter();
                    }}
                    className="flex items-center justify-between px-3.5 py-2.5 text-xs font-mono-sys border border-violet-500/50 bg-black text-white hover:border-white hover:bg-[#5e31ba]/40 transition-colors chamfer-sm"
                  >
                    <span>Mirror Break</span>
                    <Sparkles className="h-3.5 w-3.5 text-violet-400" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onReplayIntro();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-mono-sys tracking-[0.14em] uppercase border border-violet-400/60 bg-[#5e31ba]/30 text-white hover:bg-[#5e31ba] transition-colors chamfer-sm"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Replay Glass Break Intro</span>
                </button>
              </div>

              {/* Quick Navigation */}
              <div className="space-y-3 border-t border-white/10 pt-6">
                <p className="font-mono-sys text-[11px] tracking-[0.18em] text-slate-400">
                  QUICK JUMP
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {NAV_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        onNavigate(item.id, true);
                      }}
                      className="text-left px-3 py-2 text-xs text-slate-300 border border-white/15 bg-black hover:border-blue-400 hover:text-white transition-colors chamfer-sm"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Editable Identity Fields */}
              <form
                onSubmit={handleSave}
                className="space-y-4 border-t border-white/10 pt-6"
              >
                <div>
                  <p className="font-mono-sys text-[11px] tracking-[0.18em] text-blue-400">
                    EDIT PLAYER DETAILS
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Customize details locally in this browser (saved in localStorage).
                  </p>
                </div>

                <label className="block space-y-1">
                  <span className="text-[11px] font-mono-sys text-slate-300">
                    DISPLAY NAME
                  </span>
                  <input
                    type="text"
                    value={draft.name}
                    onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                    placeholder="MOHAMMAD UMEZ"
                    className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-mono-sys text-slate-300">
                    EMAIL ADDRESS
                  </span>
                  <input
                    type="email"
                    value={draft.email}
                    onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-mono-sys text-slate-300">
                    LINKEDIN URL
                  </span>
                  <input
                    type="url"
                    value={draft.linkedinUrl}
                    onChange={(e) =>
                      setDraft({ ...draft, linkedinUrl: e.target.value })
                    }
                    placeholder="https://linkedin.com/in/..."
                    className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-mono-sys text-slate-300">
                    GITHUB URL
                  </span>
                  <input
                    type="url"
                    value={draft.githubUrl}
                    onChange={(e) =>
                      setDraft({ ...draft, githubUrl: e.target.value })
                    }
                    placeholder="https://github.com/..."
                    className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-mono-sys text-slate-300">
                    OTHER SOCIAL URL
                  </span>
                  <input
                    type="url"
                    value={draft.otherSocialUrl}
                    onChange={(e) =>
                      setDraft({ ...draft, otherSocialUrl: e.target.value })
                    }
                    placeholder="https://..."
                    className="w-full border border-white/20 bg-black px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                  />
                </label>

                <div className="flex items-center gap-2.5 pt-2">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-mono-sys tracking-[0.14em] uppercase bg-[#5e31ba] border border-white/40 text-white hover:bg-[#6d28d9] transition-colors chamfer-sm"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>Save Locally</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playUiClick();
                      onResetAll();
                    }}
                    className="px-3.5 py-2.5 text-xs font-mono-sys uppercase border border-white/20 text-slate-400 hover:border-white/50 hover:text-white transition-colors chamfer-sm"
                  >
                    Reset
                  </button>
                </div>

                {savedToast && (
                  <p className="font-mono-sys text-[11px] text-blue-400">
                    Saved locally to browser storage.
                  </p>
                )}
              </form>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
