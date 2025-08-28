import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Room {
  id: string
  title: string
  description: string
  price: number
  location: string
  room_type: 'PG' | 'Shared Flat' | 'Private Room' | 'Hostel'
  amenities: string[]
  images: string[]
  owner_id: string
  contact_number: string
  available_from: string
  created_at: string
  updated_at: string
  is_available: boolean
  area: string
  city: string
  state: string
  pincode: string
  gender_preference?: 'Male' | 'Female' | 'Any'
  deposit_amount?: number
  monthly_rent: number
}

export interface User {
  id: string
  email: string
  full_name: string
  phone_number?: string
  avatar_url?: string
  created_at: string
  updated_at: string
}

export interface AuthUser {
  id: string
  email: string
  user_metadata: {
    full_name?: string
    phone_number?: string
  }
}
