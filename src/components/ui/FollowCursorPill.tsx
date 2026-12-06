import { motion, useSpring, type MotionValue } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

interface FollowCursorPillProps {
  label: string | null;
  x: MotionValue<number>;
  y: MotionValue<number>;
}

/**
 * Smooth magnetic cursor-following pill (`Explore [Country] ->`) for desktop
 * fine-pointer devices. Automatically hidden on touch devices & reduced motion.
 */
export function FollowCursorPill({ label, x, y }: FollowCursorPillProps) {
  const prefersReduced = useReducedMotionPref();
  const smoothX = useSpring(x, { stiffness: 320, damping: 28 });
  const smoothY = useSpring(y, { stiffness: 320, damping: 28 });

  if (prefersReduced || !label) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
      }}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ duration: 0.16 }}
      className="pointer-events-none fixed top-0 left-0 z-40 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full border border-[#F6DFAB]/60 bg-[#071A35]/92 px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-white shadow-[0_12px_30px_rgba(3,10,24,0.45)] backdrop-blur-md lg:inline-flex"
    >
      <span>{label}</span>
      <ArrowRight className="h-3.5 w-3.5 text-[#C6A15B]" />
    </motion.div>
  );
}
