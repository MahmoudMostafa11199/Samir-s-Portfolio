import ArticleContent from './ArticleContent';

type Props = { content: string };

export default function ParagraphSection({ content }: Props) {
  return (
    <article className="mx-auto max-w-240 text-muted mb-20 md:mb-26">
      <ArticleContent content={content} />
    </article>
  );
}
