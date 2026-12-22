import SkeletonBox, { SkeletonText } from '@/components/ui/Skeleton';

export default function Loading() {
  return (
    <>
      {/* Header */}
      <section className="container pt-17.5 pb-14.5">
        <SkeletonBox className="mb-12 h-5 w-32 md:mb-18" />
        <SkeletonBox className="mb-4 h-3 w-24" />
        <SkeletonBox className="mb-5 h-11 w-full max-w-3xl" />
        <SkeletonBox className="h-5 w-full max-w-xl" />
      </section>

      {/* Metrics */}
      <section className="mb-2 border-y border-divider bg-band">
        <div className="container grid grid-cols-1 gap-6 py-8 md:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="space-y-3">
              <SkeletonBox className="h-9 w-28" />
              <SkeletonBox className="h-3 w-20" />
            </div>
          ))}
        </div>
      </section>

      {/* Meta */}
      <section className="container mb-8 grid grid-cols-2 gap-8 py-11 md:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="space-y-2">
            <SkeletonBox className="h-3 w-20" />
            <SkeletonBox className="h-4 w-32" />
          </div>
        ))}
      </section>

      {/* Story */}
      <section className="container mb-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="rounded-xl border border-line bg-card p-7.5">
            <SkeletonBox className="mb-6 h-3 w-24" />
            <SkeletonText lines={4} />
          </div>
        ))}
      </section>

      {/* Screenshot */}
      <div className="container mb-20">
        <SkeletonBox className="aspect-video w-full rounded-xl" />
      </div>
    </>
  );
}
