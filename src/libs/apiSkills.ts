import { Locale } from '@/types/types';
import { supabase } from './supabase';

export const getTools = async (locale: Locale) => {
  const { data, error } = await supabase
    .from('skills')
    .select('name_en, name_ar')
    .eq('kind', 'tool')
    .eq('published', true)
    .order('created_at');

  if (error) {
    console.error(error);
    throw new Error('Failed to load tools');
  }

  const tools = data?.map((tool) => {
    return {
      name: locale === 'ar' ? tool.name_ar || tool.name_en : tool.name_en,
    };
  });

  return tools ?? [];
};

//
export const getSkillsAndTools = async (locale: Locale) => {
  const { data, error } = await supabase
    .from('skills')
    .select('name_en, name_ar, kind')
    .eq('published', true)
    .order('created_at');

  if (error) {
    console.error(error);
    throw new Error('Failed to load skills and tools');
  }

  const skills: string[] = [];
  const tools: string[] = [];

  for (const item of data ?? []) {
    const name = locale === 'ar' ? item.name_ar || item.name_en : item.name_en;
    (item.kind === 'tool' ? tools : skills).push(name);
  }

  return { skills, tools };
};
