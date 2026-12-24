import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import {
  DEFAULT_PROFILE,
  DEFAULT_SKILLS,
  NAV_ITEMS,
  ProfileConfig,
  SkillNode,
} from './data/portfolioData';
import { soundEngine } from './utils/soundEngine';
import { ShadowScene3D } from './components/ShadowScene3D';
import { CustomCursor } from './components/CustomCursor';
import { MirrorBreakTransition } from './components/MirrorBreakTransition';
import { GlassBreakIntro } from './components/GlassBreakIntro';
import { ScrollProgressHUD } from './components/ScrollProgressHUD';
import { ScrollKineticMarquee } from './components/ScrollKineticMarquee';
import { ScrollFractureDivider } from './components/ScrollFractureDivider';
import { PurplePosterSection } from './components/PurplePosterSection';
import { Navbar } from './components/Navbar';
import { SystemPanel } from './components/SystemPanel';
import { HeroSection } from './components/HeroSection';
import { MangaCollageShowcase } from './components/MangaCollageShowcase';
import { AboutSection } from './components/AboutSection';
import { SkillTreeSection } from './components/SkillTreeSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { JourneySection } from './components/JourneySection';
import { ContactSection } from './components/ContactSection';

const PROFILE_STORAGE_KEY = 'mohammad_umez_profile_v3';
const SKILLS_STORAGE_KEY = 'mohammad_umez_skills_v2';

function loadSavedProfile(): ProfileConfig {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      name:
        parsed?.name && parsed.name !== '[MY NAME]'
          ? parsed.name
          : DEFAULT_PROFILE.name,
      email: parsed?.email || DEFAULT_PROFILE.email,
      linkedinUrl: parsed?.linkedinUrl || DEFAULT_PROFILE.linkedinUrl,
      githubUrl: parsed?.githubUrl || DEFAULT_PROFILE.githubUrl,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

function loadSavedSkills(): SkillNode[] {
  try {
    const raw = localStorage.getItem(SKILLS_STORAGE_KEY);
    if (!raw) return DEFAULT_SKILLS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_SKILLS;
  } catch {
    return DEFAULT_SKILLS;
  }
}

export default function App() {
  const [profile, setProfile] = useState<ProfileConfig>(loadSavedProfile);
  const [skills, setSkills] = useState<SkillNode[]>(loadSavedSkills);
  const [showIntro, setShowIntro] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [systemOpen, setSystemOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [shatterActive, setShatterActive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const scrollProgressRef = useRef(0);
  const pendingScrollTargetRef = useRef<string | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      scrollProgressRef.current = Math.min(1, Math.max(0, window.scrollY / max));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (showIntro) return;
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [showIntro]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  }, []);

  const handleShatterMidpoint = useCallback(() => {
    const targetId = pendingScrollTargetRef.current;
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
        setActiveSection(targetId);
      }
      pendingScrollTargetRef.current = null;
    }
  }, []);

  const handleShatterComplete = useCallback(() => {
    setShatterActive(false);
  }, []);

  const handleNavigate = useCallback(
    (sectionId: string, useShatter = false) => {
      if (useShatter && !reducedMotion) {
        pendingScrollTargetRef.current = sectionId;
        soundEngine.playMirrorShatter();
        setShatterActive(true);
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        soundEngine.playSectionTransition();
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
        setActiveSection(sectionId);
      }
    },
    [reducedMotion],
  );

  const handleUpdateProfile = useCallback((next: ProfileConfig) => {
    setProfile(next);
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleUpdateSkill = useCallback(
    (skillId: string, name: string, description: string) => {
      setSkills((prev) => {
        const next = prev.map((node) =>
          node.id === skillId
            ? { ...node, name, description, state: 'core' as const }
            : node,
        );
        try {
          localStorage.setItem(SKILLS_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage errors
        }
        return next;
      });
    },
    [],
  );

  const handleResetAll = useCallback(() => {
    setProfile(DEFAULT_PROFILE);
    setSkills(DEFAULT_SKILLS);
    try {
      localStorage.removeItem(PROFILE_STORAGE_KEY);
      localStorage.removeItem(SKILLS_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleIntroFinish = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-[#f8fafc] overflow-x-clip">
      {/* Persistent Three.js Electric-Cobalt & Violet Portal Backdrop */}
      <ShadowScene3D
        scrollProgressRef={scrollProgressRef}
        reducedMotion={reducedMotion}
      />

      {/* Subtle scanline texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[2] scanline-overlay opacity-45"
      />

      {/* Custom Desktop Animated Cursor */}
      <CustomCursor enabled={!reducedMotion} />

      {/* Scroll Progress Beam + Chapter Navigation Rail */}
      {!showIntro && (
        <ScrollProgressHUD
          activeSection={activeSection}
          onNavigate={handleNavigate}
        />
      )}

      {/* Signature Mirror-Break Transition for section jumps */}
      <MirrorBreakTransition
        active={shatterActive}
        onMidpoint={handleShatterMidpoint}
        onComplete={handleShatterComplete}
        reducedMotion={reducedMotion}
      />

      {/* Immediate Opening Glass Break Intro */}
      {showIntro && (
        <GlassBreakIntro
          playerName={profile.name}
          soundEnabled={soundEnabled}
          reducedMotion={reducedMotion}
          onToggleSound={handleToggleSound}
          onFinish={handleIntroFinish}
        />
      )}

      {/* Navigation */}
      <Navbar
        brandLabel={profile.name}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenSystem={() => setSystemOpen(true)}
      />

      {/* Interactive System Drawer */}
      <SystemPanel
        open={systemOpen}
        onClose={() => setSystemOpen(false)}
        profile={profile}
        onUpdateProfile={handleUpdateProfile}
        onResetAll={handleResetAll}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onReplayIntro={() => {
          window.scrollTo({ top: 0, behavior: 'auto' });
          setShowIntro(true);
        }}
        onPreviewShatter={() => {
          soundEngine.playMirrorShatter();
          setShatterActive(true);
        }}
        onNavigate={handleNavigate}
      />

      {/* Main Content Flow */}
      <main className="relative z-10">
        <HeroSection
          profile={profile}
          reducedMotion={reducedMotion}
          onExplore={() => handleNavigate('about', false)}
          onViewProjects={() => handleNavigate('projects', true)}
        />

        <MangaCollageShowcase
          profile={profile}
          reducedMotion={reducedMotion}
        />

        <ScrollKineticMarquee
          tone="violet"
          items={[
            'MOHAMMAD UMEZ',
            'AI ENGINEERING',
            'PROOFBOARD',
            '2ND PLACE HACKAP',
            'BUILD YOUR OWN SYSTEM',
          ]}
        />

        <AboutSection profile={profile} reducedMotion={reducedMotion} />

        <PurplePosterSection reducedMotion={reducedMotion} />

        <ScrollFractureDivider
          label="02 · ABILITIES & SKILL TREE"
          reducedMotion={reducedMotion}
        />

        <SkillTreeSection
          skills={skills}
          reducedMotion={reducedMotion}
          onUpdateSkill={handleUpdateSkill}
        />

        <ScrollKineticMarquee
          tone="dark"
          items={[
            'ACTIVE QUESTS',
            'DOCUMENT VERIFICATION',
            'TOP 30 FINISH',
            'MENTORSHIP BOUND',
            'KEEP LEVELING UP',
          ]}
        />

        <ProjectsSection reducedMotion={reducedMotion} />

        <ScrollFractureDivider
          label="04 · HUNTER RANKING"
          reducedMotion={reducedMotion}
        />

        <AchievementsSection reducedMotion={reducedMotion} />

        <ScrollFractureDivider
          label="05 · THE LEVELING ARC"
          reducedMotion={reducedMotion}
        />

        <JourneySection reducedMotion={reducedMotion} />

        <ContactSection
          profile={profile}
          onOpenSystem={() => setSystemOpen(true)}
        />
      </main>

      {/* Compact Floating Sound Toggle (bottom-right, OFF by default) */}
      {!showIntro && (
        <button
          type="button"
          onClick={handleToggleSound}
          aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          title={soundEnabled ? 'Sound effects ON' : 'Sound effects OFF'}
          className="fixed bottom-5 right-5 z-40 inline-flex h-11 items-center gap-2 px-3.5 text-[11px] font-mono-sys tracking-[0.14em] uppercase border border-violet-500/55 bg-black/92 text-white hover:bg-[#5e31ba] shadow-[0_10px_30px_rgba(0,0,0,0.75)] transition-colors chamfer-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          {soundEnabled ? (
            <Volume2 className="h-4 w-4 text-blue-300" />
          ) : (
            <VolumeX className="h-4 w-4 text-slate-400" />
          )}
          <span className="hidden sm:inline">
            {soundEnabled ? 'SFX ON' : 'SFX OFF'}
          </span>
        </button>
      )}
    </div>
  );
}
