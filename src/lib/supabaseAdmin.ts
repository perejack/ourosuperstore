import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://nqracomanuvtjchwagma.supabase.co'
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5xcmFjb21hbnV2dGpjaHdhZ21hIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NDAzNTkxNiwiZXhwIjoyMDY5NjExOTE2fQ.NraGtxgdJr-lRC1vtVLexJ-lF5WQdD2YwSipldqI1ao'

// Admin client with service role key for admin operations
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

// Check if user is admin (simple check for demo purposes)
export const isAdmin = () => {
  return localStorage.getItem('adminAuth') === 'true'
}

// Get the appropriate Supabase client based on admin status
export const getSupabaseClient = () => {
  if (isAdmin()) {
    return supabaseAdmin
  }
  // Return regular client for non-admin operations
  const { supabase } = require('./supabase')
  return supabase
}
