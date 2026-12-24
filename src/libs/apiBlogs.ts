import { BlogPost, BlogPostType, CategoryType } from '@/types/blog-post';
import { Locale } from '@/types/types';
import { createPicker, getReadTime, pickField } from '@/utils/helpers';
import { cache } from 'react';
import { supabase } from './supabase';
import { PAGE_SIZE } from '@/utils/constants';

//
export const mapToBlogPost = (row: BlogPostType, locale: Locale): BlogPost => {
  const pick = createPicker(locale);

  const content = pickField(row, 'content', locale);

  const category = row.category?.id
    ? {
        id: row.category.id,
        name: pick(row.category.name_en, row.category.name_ar) || null,
        slug: row.category.slug,
      }
    : null;

  return {
    id: row.id,
    slug: row.slug,
    category,
    title: pickField(row, 'title', locale),
    excerpt: pickField(row, 'excerpt', locale),
    content,
    cover: row.cover_url ?? '',
    published_at: row.published_at,
    readTime: getReadTime(content),
  };
};

//
export const getCategories = cache(async (locale: Locale) => {
  const { data, error } = await supabase.from('categories').select('*');

  if (error) {
    console.error(error);
    throw new Error('Failed to load categories');
  }

  const mapTocategory = (row: CategoryType) => ({
    id: row.id,
    name: pickField(row, 'name', locale) || null,
    slug: row.slug,
  });

  return (data ?? []).map(mapTocategory);
});

//
export const getPostsCount = async (catId: string | null = null) => {
  //
  let query = supabase
    .from('articles')
    .select('id', { count: 'exact', head: true })
    .eq('is_published', true);

  //
  if (catId) {
    query = query.eq('category_id', catId);
  }

  //
  const { count, error } = await query;

  //
  if (error || count === null) {
    console.error(error);
    throw new Error('Failed to load posts count');
  }

  //
  return count ?? 0;
};

//
export const getPosts = cache(
  async (
    locale: Locale,
    page: number | null = null,
  ): Promise<{ count: number | null; posts: BlogPost[] }> => {
    let query = supabase
      .from('articles')
      .select('*, category:categories(*)', { count: 'exact' })
      .eq('is_published', true)
      .order('published_at', { ascending: false });

    if (page) {
      const from = (page - 1) * PAGE_SIZE;
      query = query.range(from, from + PAGE_SIZE - 1);
    }

    const { data, count, error } = await query;

    if (error) {
      console.error(error);
      throw new Error('Failed to load posts');
    }

    return {
      count,
      posts: (data ?? []).map((post) => mapToBlogPost(post, locale)),
    };
  },
);

//
export const getPostsByCategoryId = cache(
  async (
    id: string,
    page: number,
    locale: Locale,
  ): Promise<{ count: number | null; posts: BlogPost[] }> => {
    const from = (page - 1) * PAGE_SIZE;

    const { data, count, error } = await supabase
      .from('articles')
      .select('*, category:categories(*)', { count: 'exact' })
      .eq('category_id', id)
      .eq('is_published', true)
      .order('published_at', { ascending: true })
      .range(from, from + PAGE_SIZE - 1);

    if (error) {
      console.error(error);
      throw new Error('Failed to load posts');
    }

    return {
      count,
      posts: (data ?? []).map((post) => mapToBlogPost(post, locale)),
    };
  },
);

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
      throw new Error('Failed to load post');
    }

    return data ? mapToBlogPost(data, locale) : null;
  },
);
