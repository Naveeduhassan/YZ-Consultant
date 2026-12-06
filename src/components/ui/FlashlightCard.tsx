import { useRef, type ReactNode } from 'react';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

interface FlashlightCardProps {
  children: ReactNode;
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * Interactive spotlight card tracking pointer coordinates directly via CSS custom
 * properties (--mouse-x, --mouse-y) with zero React re-renders.
 * Disabled automatically on touch devices and prefers-reduced-motion.
 */
export function FlashlightCard({
  children,
  variant = 'dark',
  className = '',
}: FlashlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotionPref();

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      prefersReduced ||
      e.pointerType !== 'mouse' ||
      (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches)
    ) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--mouse-x', '-999px');
    el.style.setProperty('--mouse-y', '-999px');
  };

  const surfaceStyles =
    variant === 'dark'
      ? 'liquid-glass-dark text-white'
      : 'bg-white border border-[#071A35]/10 text-[#071A35] shadow-[0_14px_34px_rgba(7,26,53,0.06)]';

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`flashlight-surface relative overflow-hidden rounded-2xl transition-transform duration-300 ${surfaceStyles} ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
