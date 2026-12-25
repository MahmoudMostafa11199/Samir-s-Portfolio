import SkeletonBox, { SkeletonText } from '@/components/ui/Skeleton';

export default function Loading() {
  return (
    <div className="container pt-16 pb-20">
      <div className="mx-auto max-w-3xl">
        <SkeletonBox className="mb-4 h-3 w-28" />
        <SkeletonBox className="mb-3 h-10 w-full" />
        <SkeletonBox className="mb-6 h-10 w-2/3" />
        <SkeletonBox className="mb-10 h-3 w-48" />

        <SkeletonText lines={3} className="mb-10" />
        <SkeletonBox className="mb-5 h-7 w-1/2" />
        <SkeletonText lines={5} />
      </div>
    </div>
  );
}
