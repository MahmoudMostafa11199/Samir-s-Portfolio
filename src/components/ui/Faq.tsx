type Props = { question: string; answer: string };

export default function Faq({ question, answer }: Props) {
  return (
    <details className="group py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
        {question}
        <span
          aria-hidden
          className="text-2xl leading-none text-accent transition-transform group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <p className="mt-3 ps-2 max-w-3xl text-muted">{answer}</p>
    </details>
  );
}
