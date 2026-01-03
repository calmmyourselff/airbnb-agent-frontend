import type { VercelRequest, VercelResponse } from '@vercel/node'

// Note: This is a serverless function for Vercel
// For local development, you'll need to set up the environment differently

export default async function handler(
  request: VercelRequest,
  response: VercelResponse
) {
  // Enable CORS
  response.setHeader('Access-Control-Allow-Credentials', 'true')
  response.setHeader('Access-Control-Allow-Origin', '*')
  response.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT')
  response.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  )

  if (request.method === 'OPTIONS') {
    response.status(200).end()
    return
  }

  if (request.method !== 'POST') {
    return response.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { query } = request.body

    if (!query || typeof query !== 'string') {
      return response.status(400).json({
        success: false,
        error: 'Query is required and must be a string'
      })
    }

    // Import agent orchestrator
    // Note: In Vercel, you may need to bundle this differently
    const { agentOrchestrator } = await import('../src/services/agentService')
    
    const result = await agentOrchestrator.execute(query)

    return response.status(200).json({
      success: true,
      query,
      properties: result.properties,
      agentResults: result.results,
      orchestration: result.orchestration,
      executionTime: result.executionTime,
      timestamp: Date.now()
    })
  } catch (error: any) {
    console.error('API Error:', error)
    return response.status(500).json({
      success: false,
      error: error.message || 'Internal server error'
    })
  }
}

