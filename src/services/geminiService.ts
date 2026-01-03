import { GoogleGenerativeAI } from '@google/generative-ai'

// Initialize Gemini
const apiKey = import.meta.env.VITE_GEMINI_API_KEY || ''
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null

export interface QueryAnalysis {
  budget?: number
  guests?: number
  location?: string[]
  propertyType?: string[]
  amenities?: string[]
  isBeachside?: boolean
  needsClean?: boolean
  otherRequirements?: string[]
  intent: string
  confidence: number
}

/**
 * Gemini Brain - Analyzes user query and extracts structured requirements
 */
export const analyzeQuery = async (userQuery: string): Promise<QueryAnalysis> => {
  if (!genAI) {
    // Fallback to regex parsing if Gemini not configured
    return fallbackAnalysis(userQuery)
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' })
    
    const prompt = `Analyze this Airbnb property search query and extract structured information. Return ONLY a valid JSON object with this exact structure:
{
  "budget": number or null,
  "guests": number or null,
  "location": array of location keywords or [],
  "propertyType": array of property types or [],
  "amenities": array of amenities or [],
  "isBeachside": boolean,
  "needsClean": boolean,
  "otherRequirements": array of other requirements or [],
  "intent": "search" or "browse",
  "confidence": number between 0 and 1
}

Query: "${userQuery}"

Extract:
- budget: maximum price per night mentioned (number only, no currency symbols)
- guests: number of people/guests/family size
- location: any location names or keywords (beach, ocean, city, etc.)
- propertyType: villa, apartment, house, condo, etc.
- amenities: pool, wifi, kitchen, parking, etc.
- isBeachside: true if beach/ocean/seaside/coastal/waterfront mentioned
- needsClean: true if clean/clear/tidy/spotless mentioned
- otherRequirements: any other specific requirements
- intent: "search" if specific requirements, "browse" if general
- confidence: how confident you are in the extraction (0-1)

Return ONLY the JSON, no explanations:`

    const result = await model.generateContent(prompt)
    const response = result.response
    const text = response.text()
    
    // Extract JSON from response (handle markdown code blocks)
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      const analysis = JSON.parse(jsonMatch[0]) as QueryAnalysis
      return analysis
    }
    
    return fallbackAnalysis(userQuery)
  } catch (error) {
    console.error('Gemini API error:', error)
    return fallbackAnalysis(userQuery)
  }
}

/**
 * Fallback analysis using regex (when Gemini not available)
 */
function fallbackAnalysis(query: string): QueryAnalysis {
  const lowerQuery = query.toLowerCase()
  
  // Extract budget
  const budgetMatch = lowerQuery.match(/(?:budget|price|cost|under|below|less than|maximum|max)\s*(?:of|is|:)?\s*\$?(\d+)/)
  const budget = budgetMatch ? parseInt(budgetMatch[1]) : undefined
  
  // Extract guests
  const guestsMatch = lowerQuery.match(/(?:family|people|guests|persons?)\s*(?:of|size|with)?\s*(\d+)/)
  const guests = guestsMatch ? parseInt(guestsMatch[1]) : undefined
  
  // Check for beach
  const isBeachside = /beach|ocean|seaside|coastal|waterfront|shore/i.test(query)
  
  // Check for clean
  const needsClean = /clean|clear|tidy|spotless|well.?maintained/i.test(query)
  
  // Extract location keywords
  const locationKeywords = []
  const locationPatterns = ['beach', 'ocean', 'city', 'downtown', 'mountain', 'lake']
  locationPatterns.forEach(pattern => {
    if (lowerQuery.includes(pattern)) {
      locationKeywords.push(pattern)
    }
  })
  
  return {
    budget,
    guests,
    location: locationKeywords.length > 0 ? locationKeywords : undefined,
    isBeachside,
    needsClean,
    intent: (budget || guests || isBeachside) ? 'search' : 'browse',
    confidence: 0.7
  }
}

/**
 * Gemini orchestrator - Decides which agents to activate
 */
export const orchestrateAgents = async (
  query: string,
  analysis: QueryAnalysis
): Promise<{
  agents: string[]
  priority: string[]
  reasoning: string
}> => {
  if (!genAI) {
    // Simple fallback orchestration
    return {
      agents: ['search', 'filter', 'rank'],
      priority: ['search', 'filter', 'rank'],
      reasoning: 'Standard search workflow'
    }
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' })
    
    const prompt = `You are orchestrating a multi-agent system for Airbnb property search. Based on this query analysis, decide which agents to activate and in what order.

Query: "${query}"
Analysis: ${JSON.stringify(analysis, null, 2)}

Available agents:
- query_understanding: Already done (this analysis)
- property_search: Searches database
- filtering: Applies filters
- ranking: Ranks by relevance
- enrichment: Adds additional data

Return ONLY a JSON object:
{
  "agents": ["agent1", "agent2", ...],
  "priority": ["agent1", "agent2", ...],
  "reasoning": "brief explanation"
}

Return ONLY the JSON:`

    const result = await model.generateContent(prompt)
    const response = result.response.text()
    
    const jsonMatch = response.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
    
    return {
      agents: ['search', 'filter', 'rank'],
      priority: ['search', 'filter', 'rank'],
      reasoning: 'Standard workflow'
    }
  } catch (error) {
    console.error('Orchestration error:', error)
    return {
      agents: ['search', 'filter', 'rank'],
      priority: ['search', 'filter', 'rank'],
      reasoning: 'Fallback workflow'
    }
  }
}

