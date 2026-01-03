import { useState, useEffect } from 'react'
import { SearchInput } from './components/SearchInput'
import { PropertyList } from './components/PropertyList'
import { agentOrchestrator } from './services/agentService'
import { initializeProperties } from './services/propertyService'
import { Property } from './types/property'
import './App.css'

function App() {
  const [properties, setProperties] = useState<Property[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [agentInfo, setAgentInfo] = useState<any>(null)

  useEffect(() => {
    console.log('App mounted - Multi-Agent System Ready')
    // Initialize properties in Supabase on app load (non-blocking)
    initializeProperties().catch((error) => {
      console.error('Failed to initialize properties:', error)
      // App continues to work with mock data
    })
  }, [])

  const handleSearch = async (query: string) => {
    setIsLoading(true)
    setHasSearched(true)
    setAgentInfo(null)
    
    try {
      console.log('🧠 Multi-Agent System: Processing query...')
      const response = await agentOrchestrator.execute(query)
      
      console.log('✅ Multi-Agent System: Search complete', response)
      setProperties(response.properties)
      setAgentInfo({
        agents: response.orchestration.agents,
        reasoning: response.orchestration.reasoning,
        executionTime: response.executionTime,
        analysis: response.analysis
      })
    } catch (error) {
      console.error('Multi-agent search error:', error)
      setProperties([])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="app">
      <SearchInput onSearch={handleSearch} isLoading={isLoading} />
      {agentInfo && (
        <div className="agent-info">
          <div className="agent-badge">
            🤖 {agentInfo.agents.length} Agents Active
            <span className="execution-time">({agentInfo.executionTime}ms)</span>
          </div>
          {process.env.NODE_ENV === 'development' && (
            <details className="agent-details">
              <summary>Agent Details</summary>
              <div className="agent-content">
                <p><strong>Agents:</strong> {agentInfo.agents.join(', ')}</p>
                <p><strong>Reasoning:</strong> {agentInfo.reasoning}</p>
                {agentInfo.analysis && (
                  <div>
                    <strong>Analysis:</strong>
                    <pre>{JSON.stringify(agentInfo.analysis, null, 2)}</pre>
                  </div>
                )}
              </div>
            </details>
          )}
        </div>
      )}
      {hasSearched && (
        <PropertyList properties={properties} isLoading={isLoading} />
      )}
      {/* Debug: Remove this in production */}
      {process.env.NODE_ENV === 'development' && (
        <div style={{ 
          position: 'fixed', 
          bottom: '10px', 
          right: '10px', 
          background: 'rgba(0,0,0,0.7)', 
          color: 'white', 
          padding: '8px', 
          fontSize: '12px',
          borderRadius: '4px',
          zIndex: 9999
        }}>
          Multi-Agent System ✓
        </div>
      )}
    </div>
  )
}

export default App

