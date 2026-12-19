import { BlogPost, BlogPostType } from '@/types/blog-post';
import { Locale } from '@/types/types';
import { createPicker } from '@/utils/helpers';
import { cache } from 'react';
import { supabase } from './supabase';

//
export const mapToBlogPost = (row: BlogPostType, locale: Locale): BlogPost => {
  const pick = createPicker(locale);

  const category = row.category?.id
    ? {
        id: row.category.id,
        name: pick(row.category.name_en, row.category.name_ar) || null,
      }
    : null;

  return {
    id: row.id,
    slug: row.slug,
    category,
    title: pick(row.title_en, row.title_ar),
    excerpt: pick(row.excerpt_en, row.excerpt_ar),
    content: pick(row.content_en, row.content_ar),
    cover: row.cover_url ?? '',
    published_at: row.published_at,
  };
};

//
export const getPosts = cache(async (locale: Locale): Promise<BlogPost[]> => {
  const { data, error } = await supabase
    .from('articles')
    .select('*, category:categories(id, name_en, name_ar)')
    .eq('is_published', true)
    .order('published_at', { ascending: true });

  if (error) {
    console.error(error);
    return [];
  }

  return (data ?? []).map((post) => mapToBlogPost(post, locale));
});

//
export const getPost = cache(
  async (id: string, locale: Locale): Promise<BlogPost | null> => {
    const { data, error } = await supabase
      .from('articles')
      .select('*, category:categories(id, name_en, name_ar)')
      .eq('id', id)
      .eq('is_published', true)
      .maybeSingle();

    if (error) {
      console.error(error);
      return null;
    }

    return data ? mapToBlogPost(data, locale) : null;
  },
);
