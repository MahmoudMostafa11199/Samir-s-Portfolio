import { CardSkeleton } from '@/components/ui/Skeleton';

export default function Loading() {
  return (
    <section className="container pt-12 pb-20 md:pt-16 md:pb-28">
      <div className="grid grid-cols-1 gap-x-4.5 gap-y-6 md:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    </section>
  );
}
