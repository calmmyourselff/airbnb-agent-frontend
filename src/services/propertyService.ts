import { supabase, isSupabaseConfigured } from '../lib/supabase'
import { Property } from '../types/property'

export const searchProperties = async (requirement: string): Promise<Property[]> => {
  try {
    // Parse the requirement to extract key information
    const lowerRequirement = requirement.toLowerCase()
    
    // Extract budget if mentioned
    const budgetMatch = lowerRequirement.match(/(?:budget|price|cost|under|below|less than|maximum|max)\s*(?:of|is|:)?\s*\$?(\d+)/)
    const maxBudget = budgetMatch ? parseInt(budgetMatch[1]) : null
    
    // Extract number of guests/family size
    const guestsMatch = lowerRequirement.match(/(?:family|people|guests|persons?)\s*(?:of|size|with)?\s*(\d+)/)
    const minGuests = guestsMatch ? parseInt(guestsMatch[1]) : null
    
    // Check for beach-related keywords
    const isBeachside = /beach|ocean|seaside|coastal|waterfront|shore/i.test(requirement)
    
    // Check for cleanliness keywords
    const needsClean = /clean|clear|tidy|spotless|well.?maintained/i.test(requirement)
    
    let results: Property[] = []
    
    // If Supabase is configured, query from database
    if (isSupabaseConfigured && supabase) {
      // Build query
      let query = supabase
        .from('properties')
        .select('*')
      
      // Apply filters
      if (maxBudget) {
        query = query.lte('price_per_night', maxBudget)
      }
      
      if (minGuests) {
        query = query.gte('max_guests', minGuests)
      }
      
      if (isBeachside) {
        query = query.eq('is_beachside', true)
      }
      
      // Execute query
      const { data, error } = await query
      
      if (error) {
        console.error('Error fetching properties:', error)
        // Fall back to mock data
        const { mockProperties } = await import('../data/mockProperties')
        results = mockProperties
      } else {
        results = (data || []) as Property[]
      }
    } else {
      // Use mock data if Supabase is not configured
      const { mockProperties } = await import('../data/mockProperties')
      results = mockProperties
    }
    
    // Apply client-side filters
    if (maxBudget) {
      results = results.filter((p: Property) => p.price_per_night <= maxBudget)
    }
    
    if (minGuests) {
      results = results.filter((p: Property) => p.max_guests >= minGuests)
    }
    
    if (isBeachside) {
      results = results.filter((p: Property) => p.is_beachside === true)
    }
    
    // Additional filtering for "clean" requirement
    if (needsClean) {
      results = results.filter((p: Property) => p.rating >= 4.5)
    }
    
    // Sort by relevance (beachside first if beach was mentioned, then by rating)
    if (isBeachside) {
      results.sort((a: Property, b: Property) => {
        if (a.is_beachside && !b.is_beachside) return -1
        if (!a.is_beachside && b.is_beachside) return 1
        return b.rating - a.rating
      })
    } else {
      results.sort((a: Property, b: Property) => b.rating - a.rating)
    }
    
    return results
  } catch (error) {
    console.error('Error in searchProperties:', error)
    // Fall back to mock data on error
    try {
      const { mockProperties } = await import('../data/mockProperties')
      return mockProperties
    } catch {
      return []
    }
  }
}

export const initializeProperties = async (): Promise<void> => {
  try {
    // Only initialize if Supabase is configured
    if (!isSupabaseConfigured || !supabase) {
      console.log('Supabase not configured. Using mock data for search.')
      return
    }
    
    // Check if properties already exist
    const { data: existing } = await supabase
      .from('properties')
      .select('id')
      .limit(1)
    
    if (existing && existing.length > 0) {
      console.log('Properties already initialized')
      return
    }
    
    // Import mock data
    const { mockProperties } = await import('../data/mockProperties')
    
    // Insert properties
    const { error } = await supabase
      .from('properties')
      .insert(mockProperties)
    
    if (error) {
      console.error('Error initializing properties:', error)
    } else {
      console.log('Properties initialized successfully')
    }
  } catch (error) {
    console.error('Error in initializeProperties:', error)
    // Don't throw - allow app to continue with mock data
  }
}

