import Markdown from 'react-markdown';
import remarkBreaks from 'remark-breaks';
import remarkGfm from 'remark-gfm';

const styles = [
  'min-w-0 wrap-break-word text-base leading-8 md:text-[17px] md:leading-9',
  '[&>p:first-child]:text-lg [&>p:first-child]:leading-8 md:[&>p:first-child]:text-xl md:[&>p:first-child]:leading-9',
  '[&_p]:mb-4 md:[&_p]:mb-5',
  '[&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:border-s-4 [&_h2]:border-accent [&_h2]:ps-3 [&_h2]:text-xl [&_h2]:leading-8 [&_h2]:font-semibold [&_h2]:text-gray-800 dark:[&_h2]:text-gray-300',
  'md:[&_h2]:mt-12 md:[&_h2]:mb-5 md:[&_h2]:ps-4 md:[&_h2]:text-2xl md:[&_h2]:leading-9',
  '[&_h3]:mt-6 [&_h3]:mb-3 [&_h3]:text-lg [&_h3]:font-semibold md:[&_h3]:text-xl',
  '[&_ul]:mb-4 [&_ul]:list-disc [&_ul]:ps-5 [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:ps-5 md:[&_ul]:ps-6 md:[&_ol]:ps-6',
  '[&_li]:mb-2 [&_li]:marker:text-accent',
  '[&_strong]:font-semibold',
  '[&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4',
  '[&_p:has(a)]:-mt-5  [&_p:has(a)]:mb-2',
  '[&_img]:my-6 [&_img]:rounded-xl',
  '[&_pre]:mb-4 [&_pre]:overflow-x-auto [&_table]:mb-4 [&_table]:block [&_table]:overflow-x-auto [&_th]:border [&_th]:border-line [&_th]:p-3 [&_td]:border [&_td]:border-line [&_td]:p-3',
  '[&_blockquote]:my-6 [&_blockquote]:rounded-xl [&_blockquote]:border [&_blockquote]:border-accent/40 [&_blockquote]:bg-accent/10 [&_blockquote]:p-4 md:[&_blockquote]:my-8 md:[&_blockquote]:p-6 [&_blockquote_p:last-child]:mb-0',
].join(' ');

export default function ArticleContent({ content }: { content: string }) {
  const formatted = content.replace(
    /^#{2,3}\s*(الخلاصة|Summary|Bottom line)\s*:?\s*\n([\s\S]*?)(?=\n#{1,6}\s|(?![\s\S]))/m,
    (_, title, body) => {
      const quoted = body
        .trim()
        .split(/\n{2,}/)
        .map((p: string) => `> ${p.trim()}`)
        .join('\n>\n');

      return `> **${title}**\n>\n${quoted}`;
    },
  );

  return (
    <div className={styles}>
      <Markdown
        remarkPlugins={[remarkGfm, remarkBreaks]}
        components={{
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          a: ({ node, href = '', children, ...props }) => {
            const external = /^https?:\/\//.test(href);

            return (
              <a
                href={href}
                {...(external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                dir="auto"
                {...props}
              >
                {children}
              </a>
            );
          },
        }}
      >
        {formatted}
      </Markdown>
    </div>
  );
}
