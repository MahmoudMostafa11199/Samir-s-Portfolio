import CaseCard from './CaseCard';
import { CaseStudy } from '@/types/case-studies';

type Props = { cases: CaseStudy[] };

export default function CaseList({ cases }: Props) {
  return (
    <section className="container pt-12 pb-20 md:pt-16 md:pb-28">
      <div className="grid grid-cols-1 gap-x-4.5 gap-y-6 md:grid-cols-3">
        {cases.map((item,i) => (
          <CaseCard key={item.slug} item={item} priority={i<2} />
        ))}
      </div>
    </section>
  );
}
