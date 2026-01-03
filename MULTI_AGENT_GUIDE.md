# Multi-Agent System Guide

## Architecture Overview

Your app now uses a **multi-agent system** where:

1. **Gemini LLM** acts as the "brain" that:
   - Understands user queries intelligently
   - Orchestrates which agents to use
   - Extracts requirements better than simple regex

2. **Specialized Agents** work together:
   - **Query Understanding Agent**: Parses and structures requirements
   - **Property Search Agent**: Searches Supabase database
   - **Filtering Agent**: Applies intelligent filters
   - **Ranking Agent**: Ranks results by relevance
   - **Enrichment Agent**: (Future) Adds external data

3. **N8n Workflows** (optional):
   - Orchestrates complex multi-step processes
   - Handles agent communication
   - Integrates with external services

## How It Works

```
User Query
    ↓
Gemini Brain (Query Understanding)
    ↓
Gemini Brain (Orchestration - decides agents)
    ↓
Agent 1: Property Search
    ↓
Agent 2: Filtering
    ↓
Agent 3: Ranking
    ↓
Results to User
```

## Agent Details

### 1. Query Understanding Agent (Gemini)
- **Input**: Natural language query
- **Output**: Structured analysis (budget, guests, location, etc.)
- **Technology**: Google Gemini Pro

### 2. Property Search Agent
- **Input**: Structured requirements
- **Output**: Properties from Supabase
- **Technology**: Supabase queries

### 3. Filtering Agent
- **Input**: Properties + requirements
- **Output**: Filtered properties
- **Logic**: Applies all filters intelligently

### 4. Ranking Agent
- **Input**: Filtered properties
- **Output**: Ranked properties
- **Logic**: Multi-factor scoring (rating, price, reviews, etc.)

### 5. Enrichment Agent (Future)
- **Input**: Properties
- **Output**: Enriched properties with external data
- **Future**: Images, reviews, weather, etc.

## Configuration

### Required
- **Supabase**: For database (see SUPABASE_SETUP.md)
- **Gemini API**: For LLM brain (see GEMINI_SETUP.md)

### Optional
- **N8n**: For workflow automation (see N8N_SETUP.md)

## Environment Variables

```env
# Required
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...

# Recommended (for intelligent search)
VITE_GEMINI_API_KEY=...

# Optional (for N8n workflows)
VITE_N8N_WEBHOOK_URL=...
```

## Testing the System

1. **Without Gemini**: Uses fallback regex (still works)
2. **With Gemini**: More intelligent understanding
3. **With N8n**: Can orchestrate complex workflows

## Monitoring

Check browser console for:
- `🤖 Agent: [agent name]` - Agent execution
- `🧠 Brain: Orchestrating agents` - Gemini orchestration
- `✅ Multi-Agent System: Search complete` - Success

## Extending the System

### Add New Agent

1. Create agent function in `src/services/agentService.ts`:

```typescript
private async myNewAgent(analysis: QueryAnalysis): Promise<any> {
  // Your agent logic
  return result
}
```

2. Register in constructor:

```typescript
this.agents.set('my_agent', this.myNewAgent.bind(this))
```

3. Gemini will automatically consider it in orchestration

### Customize Orchestration

Edit `orchestrateAgents()` in `src/services/geminiService.ts` to change how agents are selected.

## Performance

- **Typical execution**: 500-2000ms
- **With Gemini**: +300-800ms (worth it for intelligence)
- **Caching**: Can be added for faster responses

## Best Practices

1. **Always have fallbacks**: System works without Gemini
2. **Error handling**: Each agent handles its own errors
3. **Logging**: Check console for agent execution
4. **Testing**: Test with and without Gemini

## Next Steps

- Add agent result caching
- Add agent performance metrics
- Add agent A/B testing
- Add more specialized agents
- Integrate with more external services via N8n

