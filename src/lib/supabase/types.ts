export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          full_name: string | null
          avatar_url: string | null
          units: 'metric' | 'imperial'
          theme: 'system' | 'light' | 'dark'
        }
        Insert: {
          id: string
          created_at?: string
          updated_at?: string
          full_name?: string | null
          avatar_url?: string | null
          units?: 'metric' | 'imperial'
          theme?: 'system' | 'light' | 'dark'
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          full_name?: string | null
          avatar_url?: string | null
          units?: 'metric' | 'imperial'
          theme?: 'system' | 'light' | 'dark'
        }
      }
      trails: {
        Row: {
          id: string
          created_at: string
          slug: string
          name: string
          country: string
          region: string
          difficulty: 'Easy' | 'Moderate' | 'Hard' | 'Expert'
          distance_km: number
          elevation_gain_m: number
          max_altitude_m: number
          duration_days: number
          lat: number
          lng: number
          tags: string[]
          best_months: number[]
          description: string
        }
        Insert: {
          id?: string
          created_at?: string
          slug: string
          name: string
          country: string
          region: string
          difficulty: 'Easy' | 'Moderate' | 'Hard' | 'Expert'
          distance_km: number
          elevation_gain_m: number
          max_altitude_m: number
          duration_days: number
          lat: number
          lng: number
          tags?: string[]
          best_months?: number[]
          description: string
        }
        Update: {
          id?: string
          created_at?: string
          slug?: string
          name?: string
          country?: string
          region?: string
          difficulty?: 'Easy' | 'Moderate' | 'Hard' | 'Expert'
          distance_km?: number
          elevation_gain_m?: number
          max_altitude_m?: number
          duration_days?: number
          lat?: number
          lng?: number
          tags?: string[]
          best_months?: number[]
          description?: string
        }
      }
      favorites: {
        Row: {
          id: string
          created_at: string
          user_id: string
          trail_id: string
        }
        Insert: {
          id?: string
          created_at?: string
          user_id: string
          trail_id: string
        }
        Update: {
          id?: string
          created_at?: string
          user_id?: string
          trail_id?: string
        }
      }
      completed_hikes: {
        Row: {
          id: string
          created_at: string
          user_id: string
          trail_id: string
          completed_on: string
          notes: string | null
        }
        Insert: {
          id?: string
          created_at?: string
          user_id: string
          trail_id: string
          completed_on: string
          notes?: string | null
        }
        Update: {
          id?: string
          created_at?: string
          user_id?: string
          trail_id?: string
          completed_on?: string
          notes?: string | null
        }
      }
      reviews: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          user_id: string
          trail_id: string
          rating: number
          body: string | null
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          user_id: string
          trail_id: string
          rating: number
          body?: string | null
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          user_id?: string
          trail_id?: string
          rating?: number
          body?: string | null
        }
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
  }
}
