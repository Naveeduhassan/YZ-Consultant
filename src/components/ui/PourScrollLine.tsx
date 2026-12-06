import { type RefObject } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

interface PourScrollLineProps {
  targetRef: RefObject<HTMLElement | null>;
  className?: string;
}

/**
 * Sleek 2px liquid-gold vertical progress line that pours downward
 * as the user scrolls through the tracked section.
 */
export function PourScrollLine({ targetRef, className = '' }: PourScrollLineProps) {
  const prefersReduced = useReducedMotionPref();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start 75%', 'end 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div
      className={`relative w-[2px] overflow-hidden rounded-full bg-[#071A35]/12 ${className}`}
      aria-hidden="true"
    >
      {prefersReduced ? (
        <div className="h-full w-full bg-gradient-to-b from-[#C6A15B] to-[#153E75]" />
      ) : (
        <motion.div
          style={{ scaleY: smoothProgress, transformOrigin: 'top' }}
          className="h-full w-full rounded-full bg-gradient-to-b from-[#C6A15B] via-[#D9BC82] to-[#153E75]"
        />
      )}
    </div>
  );
}
