import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://nqracomanuvtjchwagma.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5xcmFjb21hbnV2dGpjaHdhZ21hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQwMzU5MTYsImV4cCI6MjA2OTYxMTkxNn0.zLQ2HbDHKrgA0MNM6-SZAJ4IsOd3oGbuDFgA-hzxAdM'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface Product {
  id: number
  name: string
  description?: string
  price: number
  original_price?: number
  image_url?: string
  category: string
  rating: number
  reviews: number
  discount: number
  is_featured: boolean
  is_new: boolean
  is_on_sale: boolean
  created_at: string
  updated_at: string
}

export interface Category {
  id: number
  name: string
  slug: string
  description?: string
  created_at: string
}
