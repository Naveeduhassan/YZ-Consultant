interface SectionSkeletonProps {
  theme?: 'dark' | 'light';
}

/**
 * CLS-safe placeholder rendered while below-the-fold lazy sections load.
 */
export function SectionSkeleton({ theme = 'dark' }: SectionSkeletonProps) {
  const isDark = theme === 'dark';

  return (
    <div
      aria-hidden="true"
      className={`min-h-[420px] w-full py-20 ${
        isDark ? 'bg-[#071A35]' : 'bg-[#F7F5EF]'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`h-3 w-32 rounded-full ${
            isDark ? 'bg-white/10' : 'bg-[#071A35]/10'
          }`}
        />
        <div
          className={`mt-4 h-9 w-72 max-w-full rounded-xl ${
            isDark ? 'bg-white/10' : 'bg-[#071A35]/10'
          }`}
        />
      </div>
    </div>
  );
}
