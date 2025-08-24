import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '../../lib/supabaseClient'

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    // Server-side validation
    if (!data.idea_title?.trim()) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 })
    }
    
    if (!data.category) {
      return NextResponse.json({ error: 'Category is required' }, { status: 400 })
    }
    
    if (!data.summary?.trim()) {
      return NextResponse.json({ error: 'Summary is required' }, { status: 400 })
    }
    
    if (data.summary.length > 500) {
      return NextResponse.json({ error: 'Summary too long' }, { status: 400 })
    }
    
    if (!data.impact_scope) {
      return NextResponse.json({ error: 'Impact scope is required' }, { status: 400 })
    }
    
    if (!data.consent_to_publish) {
      return NextResponse.json({ error: 'Consent to publish is required' }, { status: 400 })
    }

    // Insert into Supabase
    const { data: result, error } = await supabase
      .from('ideas')
      .insert([
        {
          idea_title: data.idea_title.trim(),
          category: data.category,
          summary: data.summary.trim(),
          impact_scope: data.impact_scope,
          evidence_links: data.evidence_links?.trim() || null,
          age_bracket: data.age_bracket || null,
          is_anonymous: Boolean(data.is_anonymous),
          consent_to_publish: Boolean(data.consent_to_publish),
        }
      ])
      .select()
      .single()

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json({ error: 'Database error' }, { status: 500 })
    }

    return NextResponse.json({ success: true, id: result.id })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}