import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type IdeaSubmission = {
  id?: string
  idea_title: string
  category: string
  summary: string
  impact_scope: string
  evidence_links?: string
  age_bracket?: string
  is_anonymous: boolean
  consent_to_publish: boolean
  created_at?: string
}