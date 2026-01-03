import { QueryAnalysis, analyzeQuery, orchestrateAgents } from './geminiService'
import { supabase, isSupabaseConfigured } from '../lib/supabase'
import { Property } from '../types/property'

export interface AgentResult {
  agent: string
  success: boolean
  data?: any
  error?: string
  timestamp: number
}

export interface MultiAgentResponse {
  query: string
  analysis: QueryAnalysis
  orchestration: {
    agents: string[]
    priority: string[]
    reasoning: string
  }
  results: AgentResult[]
  properties: Property[]
  executionTime: number
}

/**
 * Multi-Agent System Orchestrator
 */
export class AgentOrchestrator {
  private agents: Map<string, (analysis: QueryAnalysis) => Promise<any>> = new Map()

  constructor() {
    // Register agents
    this.agents.set('property_search', this.searchAgent.bind(this))
    this.agents.set('filtering', this.filterAgent.bind(this))
    this.agents.set('ranking', this.rankAgent.bind(this))
    this.agents.set('enrichment', this.enrichAgent.bind(this))
  }

  /**
   * Execute multi-agent workflow
   */
  async execute(query: string): Promise<MultiAgentResponse> {
    const startTime = Date.now()
    const results: AgentResult[] = []

    try {
      // Step 1: Query Understanding Agent (Gemini)
      console.log('🤖 Agent: Query Understanding')
      const analysis = await analyzeQuery(query)
      results.push({
        agent: 'query_understanding',
        success: true,
        data: analysis,
        timestamp: Date.now()
      })

      // Step 2: Orchestration (Gemini decides which agents to use)
      console.log('🧠 Brain: Orchestrating agents')
      const orchestration = await orchestrateAgents(query, analysis)
      results.push({
        agent: 'orchestration',
        success: true,
        data: orchestration,
        timestamp: Date.now()
      })

      // Step 3: Execute agents in priority order
      let properties: Property[] = []
      
      for (const agentName of orchestration.priority) {
        if (this.agents.has(agentName)) {
          console.log(`🤖 Agent: ${agentName}`)
          try {
            const agentResult = await this.agents.get(agentName)!(analysis)
            
            if (agentName === 'property_search') {
              properties = agentResult
            } else if (agentName === 'filtering') {
              properties = agentResult
            } else if (agentName === 'ranking') {
              properties = agentResult
            }
            
            results.push({
              agent: agentName,
              success: true,
              data: agentResult,
              timestamp: Date.now()
            })
          } catch (error: any) {
            results.push({
              agent: agentName,
              success: false,
              error: error.message,
              timestamp: Date.now()
            })
          }
        }
      }

      // If no properties found, use mock data
      if (properties.length === 0) {
        const { mockProperties } = await import('../data/mockProperties')
        properties = mockProperties
      }

      const executionTime = Date.now() - startTime

      return {
        query,
        analysis,
        orchestration,
        results,
        properties,
        executionTime
      }
    } catch (error: any) {
      console.error('Multi-agent execution error:', error)
      // Fallback to mock data
      const { mockProperties } = await import('../data/mockProperties')
      return {
        query,
        analysis: await analyzeQuery(query),
        orchestration: {
          agents: [],
          priority: [],
          reasoning: 'Error fallback'
        },
        results: [...results, {
          agent: 'error',
          success: false,
          error: error.message,
          timestamp: Date.now()
        }],
        properties: mockProperties,
        executionTime: Date.now() - startTime
      }
    }
  }

  /**
   * Property Search Agent
   */
  private async searchAgent(analysis: QueryAnalysis): Promise<Property[]> {
    let properties: Property[] = []

    if (isSupabaseConfigured && supabase) {
      try {
        let query = supabase.from('properties').select('*')

        // Apply basic filters
        if (analysis.budget) {
          query = query.lte('price_per_night', analysis.budget)
        }
        if (analysis.guests) {
          query = query.gte('max_guests', analysis.guests)
        }
        if (analysis.isBeachside) {
          query = query.eq('is_beachside', true)
        }

        const { data, error } = await query

        if (error) {
          console.error('Search agent error:', error)
        } else {
          properties = (data || []) as Property[]
        }
      } catch (error) {
        console.error('Search agent error:', error)
      }
    }

    // Fallback to mock data
    if (properties.length === 0) {
      const { mockProperties } = await import('../data/mockProperties')
      properties = mockProperties
    }

    return properties
  }

  /**
   * Filtering Agent
   */
  private async filterAgent(analysis: QueryAnalysis): Promise<Property[]> {
    // Get properties from previous agent or search
    const { mockProperties } = await import('../data/mockProperties')
    let properties = mockProperties

    if (isSupabaseConfigured && supabase) {
      const { data } = await supabase.from('properties').select('*')
      if (data) {
        properties = data as Property[]
      }
    }

    // Apply intelligent filters
    if (analysis.budget) {
      properties = properties.filter(p => p.price_per_night <= analysis.budget!)
    }

    if (analysis.guests) {
      properties = properties.filter(p => p.max_guests >= analysis.guests!)
    }

    if (analysis.isBeachside) {
      properties = properties.filter(p => p.is_beachside === true)
    }

    if (analysis.needsClean) {
      properties = properties.filter(p => p.rating >= 4.5)
    }

    // Filter by property type if specified
    if (analysis.propertyType && analysis.propertyType.length > 0) {
      properties = properties.filter(p =>
        analysis.propertyType!.some(type =>
          p.property_type.toLowerCase().includes(type.toLowerCase())
        )
      )
    }

    // Filter by amenities if specified
    if (analysis.amenities && analysis.amenities.length > 0) {
      properties = properties.filter(p =>
        analysis.amenities!.some(amenity =>
          p.amenities.some(a => a.toLowerCase().includes(amenity.toLowerCase()))
        )
      )
    }

    return properties
  }

  /**
   * Ranking Agent
   */
  private async rankAgent(analysis: QueryAnalysis): Promise<Property[]> {
    // Get filtered properties
    const { mockProperties } = await import('../data/mockProperties')
    let properties = mockProperties

    if (isSupabaseConfigured && supabase) {
      const { data } = await supabase.from('properties').select('*')
      if (data) {
        properties = data as Property[]
      }
    }

    // Apply filters first
    if (analysis.budget) {
      properties = properties.filter(p => p.price_per_night <= analysis.budget!)
    }
    if (analysis.guests) {
      properties = properties.filter(p => p.max_guests >= analysis.guests!)
    }
    if (analysis.isBeachside) {
      properties = properties.filter(p => p.is_beachside === true)
    }
    if (analysis.needsClean) {
      properties = properties.filter(p => p.rating >= 4.5)
    }

    // Intelligent ranking
    properties.sort((a, b) => {
      let scoreA = 0
      let scoreB = 0

      // Rating score (40% weight)
      scoreA += a.rating * 0.4
      scoreB += b.rating * 0.4

      // Review count score (20% weight)
      scoreA += Math.min(a.review_count / 100, 1) * 0.2
      scoreB += Math.min(b.review_count / 100, 1) * 0.2

      // Price score (20% weight) - lower is better if budget specified
      if (analysis.budget) {
        const priceRatioA = a.price_per_night / analysis.budget
        const priceRatioB = b.price_per_night / analysis.budget
        scoreA += (1 - Math.min(priceRatioA, 1)) * 0.2
        scoreB += (1 - Math.min(priceRatioB, 1)) * 0.2
      }

      // Beachside bonus (20% weight)
      if (analysis.isBeachside) {
        if (a.is_beachside) scoreA += 0.2
        if (b.is_beachside) scoreB += 0.2
      }

      return scoreB - scoreA // Higher score first
    })

    return properties
  }

  /**
   * Enrichment Agent (for future use)
   */
  private async enrichAgent(analysis: QueryAnalysis): Promise<any> {
    // Future: Add external data, images, reviews, etc.
    return { enriched: true }
  }
}

// Export singleton instance
export const agentOrchestrator = new AgentOrchestrator()

