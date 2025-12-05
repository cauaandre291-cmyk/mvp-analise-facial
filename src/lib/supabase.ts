import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      user_profiles: {
        Row: {
          id: string;
          user_id: string;
          full_name: string | null;
          avatar_url: string | null;
          potential_score: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          full_name?: string | null;
          avatar_url?: string | null;
          potential_score?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          potential_score?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      analyses: {
        Row: {
          id: string;
          user_id: string;
          image_url: string;
          overall_score: number;
          symmetry: number;
          golden_ratio: number;
          skin_quality: number;
          facial_harmony: number;
          eye_appeal: number;
          smile_quality: number;
          jawline_definition: number;
          cheekbone_prominence: number;
          nose_harmony: number;
          lip_fullness: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          image_url: string;
          overall_score: number;
          symmetry: number;
          golden_ratio: number;
          skin_quality: number;
          facial_harmony: number;
          eye_appeal: number;
          smile_quality: number;
          jawline_definition: number;
          cheekbone_prominence: number;
          nose_harmony: number;
          lip_fullness: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          image_url?: string;
          overall_score?: number;
          symmetry?: number;
          golden_ratio?: number;
          skin_quality?: number;
          facial_harmony?: number;
          eye_appeal?: number;
          smile_quality?: number;
          jawline_definition?: number;
          cheekbone_prominence?: number;
          nose_harmony?: number;
          lip_fullness?: number;
          created_at?: string;
        };
      };
    };
  };
};
