import { cache } from 'react';
import { supabase } from './supabase';
import { SiteSettingsType } from '@/types/setting';

export const getSiteSettings = cache(
  async (): Promise<SiteSettingsType | null> => {
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .eq('id', 1)
      .single();

    if (error) {
      console.error(error);
    }

    return data;
  },
);
