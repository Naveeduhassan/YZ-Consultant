import { motion, useScroll, useTransform } from 'framer-motion';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

/**
 * SUNSET SCROLL: Ambient scroll-linked glow layer that shifts color temperature
 * from Deep Midnight Navy (Hero) -> Golden-Hour Warm Ivory (Destinations) ->
 * Twilight Navy (Services & Process) -> Warm Dawn Ivory (About & Contact).
 */
export function SunsetAtmosphere() {
  const prefersReduced = useReducedMotionPref();
  const { scrollYProgress } = useScroll();

  const warmGlowOpacity = useTransform(
    scrollYProgress,
    [0, 0.22, 0.5, 0.78, 1],
    [0.08, 0.26, 0.12, 0.28, 0.16],
  );

  const glowColor = useTransform(
    scrollYProgress,
    [0, 0.25, 0.55, 0.85, 1],
    [
      'rgba(31, 93, 168, 0.35)',
      'rgba(198, 161, 91, 0.32)',
      'rgba(21, 62, 117, 0.35)',
      'rgba(217, 188, 130, 0.3)',
      'rgba(198, 161, 91, 0.22)',
    ],
  );

  if (prefersReduced) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity: warmGlowOpacity, backgroundColor: glowColor }}
      className="pointer-events-none fixed -top-48 right-[-15%] z-0 h-[32rem] w-[32rem] rounded-full blur-[140px]"
    />
  );
}
