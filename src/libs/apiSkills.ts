import { supabase } from './supabase';

export const getTools = async (locale: string) => {
  const { data, error } = await supabase
    .from('skills')
    .select('name_en, name_ar')
    .eq('kind', 'tool')
    .eq('published', true)
    .order('created_at');

  if (error) console.error(error);

  const tools = data?.map((tool) => {
    return {
      name: locale === 'ar' ? tool.name_ar || tool.name_en : tool.name_en,
    };
  });

  return tools ?? [];
};
