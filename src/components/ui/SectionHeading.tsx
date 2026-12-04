export function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="text-[30px] leading-9.5 font-semibold tracking-[-1.5px] md:text-4xl md:leading-11 rtl:tracking-normal">
        {title}
      </h2>
    </div>
  );
}
