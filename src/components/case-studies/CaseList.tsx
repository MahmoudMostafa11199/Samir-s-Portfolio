import { placeholderCases } from '@/utils/constants';
import CaseCard from './CaseCard';

export default function CaseList() {
  return (
    <section className="container pt-12 pb-20 md:pt-16 md:pb-28">
      <div className="grid grid-cols-1 gap-x-4.5 gap-y-6 md:grid-cols-3">
        {placeholderCases.map((item) => (
          <CaseCard key={item.slug} item={item} />
        ))}
      </div>
    </section>
  );
}
