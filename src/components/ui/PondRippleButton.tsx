import { useState, type ReactNode } from 'react';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

interface PondRippleButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  ariaLabel?: string;
  variant?: 'gold' | 'glass';
}

/**
 * Primary CTA button with subtle concentric champagne-gold ripple rings
 * on hover/click, using compositor-only transform + opacity animations.
 */
export function PondRippleButton({
  children,
  onClick,
  href,
  className = '',
  ariaLabel,
  variant = 'gold',
}: PondRippleButtonProps) {
  const prefersReduced = useReducedMotionPref();
  const [rippleKey, setRippleKey] = useState(0);

  const handleClick = () => {
    if (!prefersReduced) {
      setRippleKey((k) => k + 1);
    }
    onClick?.();
  };

  const baseStyles =
    variant === 'gold'
      ? 'bg-[#C6A15B] text-[#071A35] shadow-[0_14px_34px_rgba(198,161,91,0.34)] hover:bg-[#D9BC82]'
      : 'liquid-glass text-white hover:border-[#C6A15B]/60 hover:bg-white/15';

  const content = (
    <>
      {!prefersReduced && (
        <span
          key={rippleKey}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full border border-[#F6DFAB]/55 opacity-0 transition-opacity duration-300 group-hover:animate-pond-ripple group-hover:opacity-100"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={handleClick}
        aria-label={ariaLabel}
        className={`group relative inline-flex cursor-pointer items-center justify-center rounded-full font-semibold transition-transform duration-200 hover:-translate-y-0.5 ${baseStyles} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={ariaLabel}
      className={`group relative inline-flex cursor-pointer items-center justify-center rounded-full font-semibold transition-transform duration-200 hover:-translate-y-0.5 ${baseStyles} ${className}`}
    >
      {content}
    </button>
  );
}
