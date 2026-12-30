import CountUp from '../ui/CountUp';

export default function MetricCell({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center border-b border-line p-8 text-center last:border-b-0 md:border-b-0 md:border-e md:last:border-e-0">
      <strong className="text-[26px] font-medium text-accent">
        <CountUp value={value} />
      </strong>
      <span className="mt-2 text-[13px] text-muted">{label}</span>
    </div>
  );
}
