import { CardSkeleton, PageHeaderSkeleton } from '@/components/ui/Skeleton';

export default function Loading() {
  return (
    <>
      <PageHeaderSkeleton />
      <div className="container grid grid-cols-1 gap-x-4.5 gap-y-6 pt-12 pb-20 md:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    </>
  );
}
