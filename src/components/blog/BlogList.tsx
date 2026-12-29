import { BlogPost } from '@/types/blog-post';
import BlogCard from './BlogCard';
import { Reveal } from '../ui/Reveal';

type Props = { posts: BlogPost[] };

export default async function BlogList({ posts }: Props) {
  return (
    <div className="grid grid-cols-1 gap-x-4.5 gap-y-6 md:grid-cols-3">
      {posts.map((post, i) => (
        <Reveal key={post.slug} delay={(i % 3) * 0.1}>
          <BlogCard post={post} />
        </Reveal>
      ))}
    </div>
  );
}
