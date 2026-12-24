import { useState } from 'react';
import {
  Mail,
  Github,
  Linkedin,
  Globe,
  Copy,
  Check,
  Send,
  AlertCircle,
} from 'lucide-react';
import { GENERATED_ASSETS, ProfileConfig } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { soundEngine } from '../utils/soundEngine';

interface ContactSectionProps {
  profile: ProfileConfig;
  onOpenSystem: () => void;
}

interface FormState {
  name: string;
  email: string;
  message: string;
}

export function ContactSection({ profile, onOpenSystem }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submittedDraft, setSubmittedDraft] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<FormState> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please share a short message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      soundEngine.playUiClick();
      return;
    }
    const formatted = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\nMessage:\n${form.message.trim()}`;
    setSubmittedDraft(formatted);
    soundEngine.playSystemNotify();
  };

  const handleCopyDraft = async () => {
    if (!submittedDraft) return;
    try {
      await navigator.clipboard.writeText(submittedDraft);
      setCopied(true);
      soundEngine.playUiClick();
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref =
    profile.email && submittedDraft
      ? `mailto:${encodeURIComponent(profile.email)}?subject=${encodeURIComponent(
          `Portfolio Inquiry from ${form.name.trim()}`,
        )}&body=${encodeURIComponent(submittedDraft)}`
      : null;

  const socialItems = [
    {
      label: 'Email',
      value: profile.email || 'Add via System panel',
      href: profile.email ? `mailto:${profile.email}` : '',
      icon: Mail,
    },
    {
      label: 'LinkedIn',
      value: profile.linkedinUrl || 'Add LinkedIn URL via System panel',
      href: profile.linkedinUrl,
      icon: Linkedin,
    },
    {
      label: 'GitHub',
      value: profile.githubUrl || 'Add GitHub URL via System panel',
      href: profile.githubUrl,
      icon: Github,
    },
    {
      label: profile.otherSocialLabel || 'Social',
      value: profile.otherSocialUrl || 'Add social URL via System panel',
      href: profile.otherSocialUrl,
      icon: Globe,
    },
  ];

  return (
    <section
      id="contact"
      className="relative z-10 overflow-hidden pt-24 pb-20 sm:pt-32 sm:pb-24 px-5 sm:px-8 bg-black"
    >
      {/* Unified obsidian-violet Guild Hall backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src={GENERATED_ASSETS.guildHall}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-25 saturate-[0.6] contrast-[1.15]"
        />
        <div className="absolute inset-0 bg-[#4c1d95]/28 mix-blend-color" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/78 to-black" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-14 space-y-3 text-center max-w-2xl mx-auto">
          <p className="font-mono-sys text-xs tracking-[0.28em] text-violet-400">
            [ LOOKING FOR A NEW ALLY? ]
          </p>
          <h2 className="poster-italic text-5xl sm:text-7xl uppercase text-white">
            Join the Guild
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            Let&apos;s build something extraordinary.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5">
            <div className="system-panel chamfer-panel p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <p className="font-mono-sys text-xs tracking-[0.2em] text-blue-400">
                  DIRECT CHANNELS
                </p>
                <button
                  type="button"
                  onClick={onOpenSystem}
                  className="text-[11px] font-mono-sys text-slate-400 hover:text-white underline underline-offset-4"
                >
                  Edit links
                </button>
              </div>

              <div className="divide-y divide-white/10">
                {socialItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="py-4 flex items-start gap-4">
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-violet-400/50 bg-[#5e31ba]/20 text-white chamfer-sm">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono-sys text-[11px] tracking-[0.16em] text-slate-400">
                          {item.label.toUpperCase()}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith('http') ? '_blank' : undefined}
                            rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                            className="mt-0.5 block text-sm text-white hover:text-blue-400 break-all transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-0.5 text-sm text-slate-500">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="system-panel chamfer-panel p-6 sm:p-8 space-y-5"
            >
              <p className="font-mono-sys text-xs tracking-[0.2em] text-violet-400 border-b border-white/10 pb-4">
                TRANSMISSION DRAFT
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block space-y-1.5">
                  <span className="font-mono-sys text-[11px] tracking-[0.16em] text-slate-300">
                    YOUR NAME
                  </span>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Enter your name"
                    className={`w-full border bg-black px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none ${
                      errors.name
                        ? 'border-rose-400/80'
                        : 'border-white/20 focus:border-blue-400'
                    }`}
                  />
                  {errors.name && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-rose-300">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.name}
                    </span>
                  )}
                </label>

                <label className="block space-y-1.5">
                  <span className="font-mono-sys text-[11px] tracking-[0.16em] text-slate-300">
                    YOUR EMAIL
                  </span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    className={`w-full border bg-black px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none ${
                      errors.email
                        ? 'border-rose-400/80'
                        : 'border-white/20 focus:border-blue-400'
                    }`}
                  />
                  {errors.email && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-rose-300">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.email}
                    </span>
                  )}
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="font-mono-sys text-[11px] tracking-[0.16em] text-slate-300">
                  MESSAGE
                </span>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Share your idea, collaboration, or opportunity..."
                  className={`w-full border bg-black px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none resize-y ${
                    errors.message
                      ? 'border-rose-400/80'
                      : 'border-white/20 focus:border-blue-400'
                  }`}
                />
                {errors.message && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-rose-300">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.message}
                  </span>
                )}
              </label>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <MagneticButton type="submit" variant="primary">
                  <Send className="h-3.5 w-3.5" />
                  <span>Prepare Message</span>
                </MagneticButton>
                <p className="text-xs text-slate-400 max-w-xs">
                  Client-side validation active. No live email server is connected yet.
                </p>
              </div>

              {submittedDraft && (
                <div
                  role="status"
                  className="mt-4 border border-violet-400/60 bg-[#0b0a18] p-5 space-y-3 chamfer-sm"
                >
                  <p className="font-mono-sys text-xs tracking-[0.16em] text-blue-400">
                    DRAFT READY — NO EMAIL SENT AUTOMATICALLY
                  </p>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Because this portfolio does not currently have a live email backend connected, your message was validated locally instead of pretending to send. Copy your draft below or open it in your email app once an email address is configured.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono-sys uppercase border border-blue-400/70 bg-blue-500/15 text-white hover:bg-blue-500/25 transition-colors chamfer-sm"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-blue-300" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copied ? 'Copied' : 'Copy Message Draft'}</span>
                    </button>
                    {mailtoHref && (
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono-sys uppercase border border-violet-400/70 bg-[#5e31ba]/40 text-white hover:bg-[#5e31ba] transition-colors chamfer-sm"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open Email Client</span>
                      </a>
                    )}
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Final Cinematic Closing Message */}
        <footer className="mt-24 pt-16 border-t border-white/15 text-center space-y-5">
          <p className="poster-italic text-3xl sm:text-5xl uppercase text-white">
            &ldquo;THE NEXT CHAPTER HAS NOT BEEN WRITTEN YET.&rdquo;
          </p>
          <p className="font-mono-sys text-xs tracking-[0.28em] text-blue-400">
            [ SYSTEM MESSAGE: END OF TRANSMISSION ]
          </p>
          <p className="pt-4 text-xs text-slate-500">
            {profile.name} · {profile.college}, {profile.location}
          </p>
        </footer>
      </div>
    </section>
  );
}
