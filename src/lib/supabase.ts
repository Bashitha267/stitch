import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'bags' | 'hats' | 'croptops';
  color: 'Earthy Red' | 'Sage Green' | 'Warm Beige' | 'Light Cream' | 'Soft Pink' | 'Olive Dark';
  featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface Page {
  id: string;
  slug: string;
  title: string;
  body: string;
  created_at: string;
  updated_at: string;
}
