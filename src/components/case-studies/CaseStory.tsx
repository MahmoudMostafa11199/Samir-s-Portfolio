type Block = { eyebrow: string; body: string };

export default function CaseStory({ blocks }: { blocks: Block[] }) {
  return (
    <section className="container">
      <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
        {blocks.map((b) => (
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
