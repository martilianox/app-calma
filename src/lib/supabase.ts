import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types for database tables
export interface AnxietyRecord {
  id: string
  user_id?: string
  level: number
  description: string
  date: string
  time: string
  created_at: string
}

export interface CrisisRecord {
  id: string
  user_id?: string
  before_symptoms: string[]
  before_notes: string
  during_symptoms: string[]
  during_notes: string
  after_symptoms: string[]
  after_notes: string
  timestamp: string
  created_at: string
}

export interface EmergencyContact {
  id: string
  user_id?: string
  name: string
  phone: string
  label: string
  created_at: string
}
