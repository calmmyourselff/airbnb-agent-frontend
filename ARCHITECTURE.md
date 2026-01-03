# Architecture Overview

## Current Architecture

### Backend
**Supabase (Backend-as-a-Service - BaaS)**
- **Technology**: Supabase (PostgreSQL database with REST API)
- **Purpose**: Database storage and API layer
- **No custom backend server**: The app uses Supabase's hosted backend service
- **Location**: `src/lib/supabase.ts` - Supabase client configuration

### Frontend
- **React 18** with TypeScript
- **Vite** as build tool
- **Supabase JS Client** for database operations

### Data Flow
```
User Input → React Frontend → Supabase Client → Supabase Database
```

## Multi-Agent System Architecture (New)

### Components

1. **Gemini LLM (Brain)**
   - Understands user queries
   - Orchestrates agent workflow
   - Extracts requirements intelligently
   - Decides which agents to activate

2. **Agents**
   - **Query Understanding Agent**: Parses and structures user requirements
   - **Property Search Agent**: Searches Supabase database
   - **Ranking Agent**: Ranks results by relevance
   - **Filtering Agent**: Applies complex filters

3. **N8n Workflows**
   - Orchestrates agent execution
   - Handles complex multi-step processes
   - Manages agent communication
   - Triggers webhooks and API calls

### New Data Flow
```
User Input → React Frontend → API Endpoint → Gemini LLM → Agent Orchestration → N8n Workflow → Supabase → Results
```

