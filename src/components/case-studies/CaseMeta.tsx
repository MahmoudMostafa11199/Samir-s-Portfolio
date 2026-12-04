import { getTranslations } from 'next-intl/server';

const metaKeys = ['client', 'role', 'duration', 'tools'] as const;

export default async function CaseMeta() {
  const t = await getTranslations('CaseDetail');

  return (
    <section className="container grid grid-cols-2 gap-5 py-10.5 md:grid-cols-4">
      {metaKeys.map((key) => (
        <div key={key} className="flex flex-col gap-1.75">
          <span className="text-xs tracking-[.08em] text-muted uppercase rtl:tracking-normal">
            {t(`meta.${key}`)}
          </span>
          <strong className="text-sm">[..]</strong>
        </div>
      ))}
    </section>
  );
}
