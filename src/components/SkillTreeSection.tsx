import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Check,
  Code2,
  BrainCircuit,
  Layers,
  Wrench,
  Users,
  Pencil,
} from 'lucide-react';
import {
  SKILL_CATEGORIES,
  SkillCategory,
  SkillNode,
} from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface SkillTreeSectionProps {
  skills: SkillNode[];
  reducedMotion: boolean;
  onUpdateSkill: (skillId: string, name: string, description: string) => void;
}

const CATEGORY_ICONS: Record<SkillCategory, React.ComponentType<{ className?: string }>> = {
  PROGRAMMING: Code2,
  'ARTIFICIAL INTELLIGENCE': BrainCircuit,
  DEVELOPMENT: Layers,
  TOOLS: Wrench,
  'SOFT SKILLS': Users,
};

export function SkillTreeSection({
  skills,
  reducedMotion,
  onUpdateSkill,
}: SkillTreeSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  const [selectedCategory, setSelectedCategory] = useState<'ALL' | SkillCategory>('ALL');
  const [hoveredSkill, setHoveredSkill] = useState<SkillNode | null>(
    skills.find((s) => s.state === 'core') ?? skills[0] ?? null,
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editDesc, setEditDesc] = useState('');

  const visibleCategories =
    selectedCategory === 'ALL' ? SKILL_CATEGORIES : [selectedCategory];

  const startEdit = (node: SkillNode) => {
    soundEngine.playUiClick();
    setEditingId(node.id);
    setEditName(node.name.startsWith('[') ? '' : node.name);
    setEditDesc(node.description);
    setHoveredSkill(node);
  };

  const commitEdit = (nodeId: string) => {
    const trimmed = editName.trim();
    if (!trimmed) {
      setEditingId(null);
      return;
    }
    onUpdateSkill(
      nodeId,
      trimmed,
      editDesc.trim() || 'Custom ability added locally in your portfolio.',
    );
    soundEngine.playSystemNotify();
    setHoveredSkill({
      ...(skills.find((s) => s.id === nodeId) as SkillNode),
      name: trimmed,
      description: editDesc.trim(),
      state: 'core',
    });
    setEditingId(null);
  };

  return (
    <section
      id="skills"
      ref={ref}
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 bg-black"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading — Unified with About / Projects / Achievements */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-white/15 pb-6"
        >
          <div className="space-y-2">
            <p className="font-mono-sys text-xs tracking-[0.28em] text-blue-400">
              [ ABILITY SKILL TREE ]
            </p>
            <h2 className="poster-italic text-4xl sm:text-6xl uppercase text-white">
              My Abilities
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md sm:text-right">
            Confirmed focus areas are illuminated. Click any slot to customize it locally in your browser.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skill categories"
          className="mb-10 flex flex-wrap gap-2"
        >
          {(['ALL', ...SKILL_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => {
                  soundEngine.playUiClick();
                  setSelectedCategory(cat);
                }}
                onMouseEnter={() => soundEngine.playUiHover()}
                className={`px-4 py-2 text-[11px] font-mono-sys tracking-[0.14em] uppercase whitespace-nowrap shrink-0 border transition-colors chamfer-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  active
                    ? 'border-white bg-[#5e31ba] text-white shadow-[0_0_22px_rgba(124,58,237,0.35)]'
                    : 'border-white/15 bg-[#06060c] text-slate-400 hover:border-blue-400/60 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Main Skill Tree Grid + Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            {visibleCategories.map((category, cIdx) => {
              const Icon = CATEGORY_ICONS[category];
              const branchNodes = skills.filter((s) => s.category === category);
              return (
                <motion.div
                  key={category}
                  initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: 0.5, delay: cIdx * 0.06 }}
                  className="system-panel chamfer-panel p-5 sm:p-6"
                >
                  <div className="flex items-center gap-3 pb-4 mb-5 border-b border-white/10">
                    <span className="inline-flex h-8 w-8 items-center justify-center border border-violet-400/60 bg-[#5e31ba]/25 text-white chamfer-sm">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-mono-sys text-xs sm:text-sm tracking-[0.2em] text-white">
                      {category}
                    </h3>
                  </div>

                  <div className="relative grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div
                      aria-hidden="true"
                      className="hidden md:block pointer-events-none absolute top-1/2 left-8 right-8 h-px -translate-y-1/2 bg-gradient-to-r from-[#3b82f6]/50 via-[#7c3aed]/65 to-[#3b82f6]/50"
                    />

                    {branchNodes.map((node) => {
                      const isSelected = hoveredSkill?.id === node.id;
                      const isPlaceholder = node.state === 'placeholder';
                      const isEditing = editingId === node.id;

                      return (
                        <div
                          key={node.id}
                          onMouseEnter={() => {
                            setHoveredSkill(node);
                            soundEngine.playUiHover();
                          }}
                          className={`group relative z-10 border p-4 transition-[border-color,background-color,box-shadow,transform] duration-200 chamfer-sm ${
                            isSelected
                              ? 'border-blue-400 bg-[#0d1024] shadow-[0_0_24px_rgba(59,130,246,0.28)] -translate-y-0.5'
                              : isPlaceholder
                                ? 'border-dashed border-white/20 bg-[#04040a] hover:border-violet-400/70'
                                : 'border-violet-500/45 bg-[#080814] hover:border-blue-400/80'
                          }`}
                        >
                          {isEditing ? (
                            <div className="space-y-2">
                              <input
                                type="text"
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                                placeholder="Ability name"
                                autoFocus
                                className="w-full border border-blue-400/70 bg-black px-2.5 py-1.5 text-xs text-white focus:outline-none"
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') commitEdit(node.id);
                                  if (e.key === 'Escape') setEditingId(null);
                                }}
                              />
                              <textarea
                                value={editDesc}
                                onChange={(e) => setEditDesc(e.target.value)}
                                rows={2}
                                placeholder="Short description"
                                className="w-full border border-white/20 bg-black px-2.5 py-1.5 text-xs text-slate-200 focus:border-blue-400 focus:outline-none resize-none"
                              />
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => commitEdit(node.id)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono-sys bg-[#5e31ba] border border-white/40 text-white hover:bg-[#6d28d9]"
                                >
                                  <Check className="h-3 w-3" />
                                  Save
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingId(null)}
                                  className="px-2 py-1 text-[11px] font-mono-sys text-slate-400 hover:text-white"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => startEdit(node)}
                              className="w-full text-left space-y-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`font-mono-sys text-[11px] tracking-[0.14em] ${
                                    isPlaceholder
                                      ? 'text-slate-500'
                                      : 'text-blue-400'
                                  }`}
                                >
                                  {isPlaceholder ? 'EDITABLE SLOT' : `TIER 0${node.tier}`}
                                </span>
                                <Pencil className="h-3 w-3 text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                              </div>
                              <p
                                className={`text-sm font-medium leading-snug ${
                                  isPlaceholder ? 'text-slate-400' : 'text-white'
                                }`}
                              >
                                {node.name}
                              </p>
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Sticky Ability Inspector */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="system-panel chamfer-panel p-6 sm:p-7 space-y-5 min-h-[260px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {hoveredSkill ? (
                  <motion.div
                    key={hoveredSkill.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <p className="font-mono-sys text-[11px] tracking-[0.22em] text-blue-400">
                      [ ABILITY INSPECTOR ]
                    </p>
                    <div>
                      <p className="font-mono-sys text-[11px] tracking-[0.16em] text-violet-400">
                        {hoveredSkill.category} ·{' '}
                        {hoveredSkill.state === 'core'
                          ? 'CONFIRMED FOCUS'
                          : 'PLACEHOLDER'}
                      </p>
                      <h3 className="mt-2 poster-italic text-3xl uppercase text-white">
                        {hoveredSkill.name}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-300">
                      {hoveredSkill.description}
                    </p>
                  </motion.div>
                ) : (
                  <p className="text-sm text-slate-400">
                    Hover over any ability node to inspect its details.
                  </p>
                )}
              </AnimatePresence>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono-sys text-slate-400">
                <span>Click any node to edit</span>
                {hoveredSkill && (
                  <button
                    type="button"
                    onClick={() => startEdit(hoveredSkill)}
                    className="text-blue-400 hover:text-white underline underline-offset-4"
                  >
                    Customize
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
