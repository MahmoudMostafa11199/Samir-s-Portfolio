type Props = { className?: string };

//
export default function SkeletonBox({ className = '' }: Props) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded bg-gray-200 motion-reduce:animate-none dark:bg-gray-800 ${className}`}
    />
  );
}

//
export function SkeletonText({
  lines = 3,
  className = '',
}: Props & { lines?: number }) {
  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: lines }, (_, i) => (
        <SkeletonBox
          key={i}
          className={`h-3.5 ${i === lines - 1 ? 'w-2/3' : 'w-full'}`}
        />
      ))}
    </div>
  );
}

//
export function PageHeaderSkeleton() {
  return (
    <section className="border-b border-divider">
      <div className="container pt-18 pb-12 md:pt-26 md:pb-16">
        <SkeletonBox className="mb-4 h-3 w-28" />
        <SkeletonBox className="h-11 w-full max-w-xl" />
        <SkeletonText lines={2} className="mt-6 max-w-2xl" />
      </div>
    </section>
  );
}

//
export function CardSkeleton() {
  return (
    <div className="space-y-4 rounded-xl border border-divider p-4">
      <SkeletonBox className="aspect-video w-full rounded-lg" />
      <SkeletonBox className="h-3 w-24" />
      <SkeletonBox className="h-6 w-3/4" />
      <SkeletonText lines={2} />
    </div>
  );
}
