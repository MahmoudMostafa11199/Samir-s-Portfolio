import { placeholderPosts } from '@/utils/constants';
import BlogCard from './BlogCard';

export default function BlogList() {
  return (
    <section className="container pt-12 pb-20 md:pt-16 md:pb-28">
      <div className="grid grid-cols-1 gap-x-4.5 gap-y-6 md:grid-cols-3">
        {placeholderPosts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
