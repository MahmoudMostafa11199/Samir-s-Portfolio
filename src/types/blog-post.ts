export type CategoryType = {
  id: string;
  name_en: string | null;
  name_ar: string | null;
  slug: string;
};
export type Category = {
  id: string;
  name: string | null;
  slug: string;
};

export type BlogPostType = {
  id: string;
  slug: string;
  category: CategoryType | null;
  title_en: string | null;
  title_ar: string | null;
  excerpt_en: string | null;
  excerpt_ar: string | null;
  content_en: string | null;
  content_ar: string | null;
  cover_url: string | null;
  is_published: boolean;
  published_at: string;
};

//
export type BlogPost = {
  id: string;
  slug: string;
  category: Category | null;
  title: string;
  excerpt: string;
  content: string;
  cover: string;
  readTime: number;
  published_at: string;
};
