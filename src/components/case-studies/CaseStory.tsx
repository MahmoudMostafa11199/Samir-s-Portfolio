type Block = { eyebrow: string; body: string | null };

export default function CaseStory({ blocks }: { blocks: Block[] }) {
  const visible = blocks.filter((b) => b.body?.trim());
  if (!visible.length) return null;

  const cols = ['md:grid-cols-1', 'md:grid-cols-2', 'md:grid-cols-3'][
    visible.length - 1
  ];

  return (
    <section className="container">
      <div className={`grid grid-cols-1 gap-5 mb-12 ${cols}`}>
        {visible.map((b) => (
          <article
            key={b.eyebrow}
            className="rounded-xl border border-line bg-card p-7.5 transition-colors duration-200 hover:border-accent"
          >
            <p className="eyebrow mb-4">{b.eyebrow}</p>

            <p className="text-[15px] leading-8">{b.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
