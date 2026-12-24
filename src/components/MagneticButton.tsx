import { useRef, useState } from 'react';
import { soundEngine } from '../utils/soundEngine';

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  onClick,
  variant = 'primary',
  type = 'button',
  className = '',
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled || !ref.current || e.pointerType !== 'mouse') return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * 0.16, y: dy * 0.22 });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  const styles = {
    primary:
      'bg-[#5e31ba] border border-[#a78bfa]/70 text-white hover:bg-[#6d28d9] hover:border-white hover:shadow-[0_0_28px_rgba(124,58,237,0.45)]',
    secondary:
      'bg-black border border-blue-400/70 text-white hover:bg-blue-500/20 hover:border-white hover:shadow-[0_0_24px_rgba(59,130,246,0.35)]',
    ghost:
      'bg-transparent border border-white/25 text-slate-200 hover:border-blue-400 hover:text-white',
  };

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      data-magnetic
      onPointerMove={handleMove}
      onPointerEnter={() => soundEngine.playUiHover()}
      onPointerLeave={handleLeave}
      onClick={() => {
        soundEngine.playUiClick();
        onClick?.();
      }}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      className={`group relative inline-flex items-center justify-center gap-2.5 px-6 py-3 text-xs sm:text-[13px] font-mono-sys tracking-[0.16em] uppercase whitespace-nowrap shrink-0 chamfer-sm transition-[transform,background-color,border-color,color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:opacity-50 ${styles[variant]} ${className}`}
    >
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </button>
  );
}
