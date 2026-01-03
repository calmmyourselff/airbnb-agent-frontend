/**
 * N8n Webhook Handler
 * 
 * This file can be used as a serverless function (Vercel, Netlify, etc.)
 * or integrated into your backend to handle N8n webhook calls.
 * 
 * N8n can call this endpoint to trigger property searches
 */

import { agentOrchestrator } from '../src/services/agentService'

export interface N8nWebhookRequest {
  query: string
  userId?: string
  sessionId?: string
  metadata?: Record<string, any>
}

export interface N8nWebhookResponse {
  success: boolean
  query: string
  properties: any[]
  agentResults: any[]
  executionTime: number
  timestamp: number
  error?: string
}

/**
 * Example serverless function handler (Vercel/Netlify)
 */
export async function handler(event: any) {
  try {
    // Parse request
    const body: N8nWebhookRequest = JSON.parse(event.body || '{}')
    
    if (!body.query) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          success: false,
          error: 'Query is required'
        })
      }
    }

    // Execute multi-agent system
    const response = await agentOrchestrator.execute(body.query)

    // Format response for N8n
    const n8nResponse: N8nWebhookResponse = {
      success: true,
      query: body.query,
      properties: response.properties,
      agentResults: response.results,
      executionTime: response.executionTime,
      timestamp: Date.now()
    }

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(n8nResponse)
    }
  } catch (error: any) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        error: error.message
      })
    }
  }
}

/**
 * Example Express.js endpoint
 */
export const n8nWebhookEndpoint = async (req: any, res: any) => {
  try {
    const { query, userId, sessionId, metadata } = req.body

    if (!query) {
      return res.status(400).json({
        success: false,
        error: 'Query is required'
      })
    }

    const response = await agentOrchestrator.execute(query)

    res.json({
      success: true,
      query,
      properties: response.properties,
      agentResults: response.results,
      executionTime: response.executionTime,
      timestamp: Date.now()
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
}

