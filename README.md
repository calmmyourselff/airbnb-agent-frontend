# Airbnb Property Finder - Multi-Agent System

A sophisticated single-page React application powered by a **multi-agent system** with Google Gemini LLM as the brain. Users can search for Airbnb properties using natural language queries, and the system intelligently orchestrates multiple specialized agents to find the perfect properties.

## 🚀 Features

- **🤖 Multi-Agent Architecture**: Specialized agents work together (Query Understanding, Search, Filtering, Ranking)
- **🧠 Gemini LLM Brain**: Google Gemini Pro understands queries and orchestrates agents intelligently
- **🔍 Natural Language Search**: Enter requirements in plain English (e.g., "looking for a beach side property for a family of 4, the property must be clean and available under the budget of 3000 per night")
- **⚙️ N8n Workflow Integration**: Optional workflow automation for complex multi-step processes
- **300 Character Limit**: Input field with character limit to keep queries concise
- **Intelligent Filtering**: Automatically extracts budget, guest count, location preferences, and other requirements
- **Mock Data**: Pre-populated with sample Airbnb properties
- **Modern UI**: Beautiful, responsive design with gradient backgrounds and card-based layouts

## Setup

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Supabase account and project

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up Supabase:
   - Create a new Supabase project at [supabase.com](https://supabase.com)
   - Create a table named `properties` with the following schema:

```sql
CREATE TABLE properties (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  location TEXT NOT NULL,
  price_per_night NUMERIC NOT NULL,
  max_guests INTEGER NOT NULL,
  bedrooms INTEGER NOT NULL,
  bathrooms INTEGER NOT NULL,
  property_type TEXT NOT NULL,
  amenities TEXT[] NOT NULL,
  images TEXT[] NOT NULL,
  rating NUMERIC NOT NULL,
  review_count INTEGER NOT NULL,
  is_beachside BOOLEAN DEFAULT false,
  is_available BOOLEAN DEFAULT true
);
```

3. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Add your credentials:
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_GEMINI_API_KEY=your_gemini_api_key
```

   **Setup Guides:**
   - Supabase: See [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)
   - Gemini API: See [GEMINI_SETUP.md](./GEMINI_SETUP.md)
   - N8n (optional): See [N8N_SETUP.md](./N8N_SETUP.md)

4. Run the development server:
```bash
npm run dev
```

5. The app will automatically initialize mock data on first load.

## Usage

1. Enter your property requirements in the search field (max 300 characters)
2. Click "Search Properties" or press Enter
3. View matching properties with details including:
   - Property images
   - Location and description
   - Price per night
   - Guest capacity, bedrooms, bathrooms
   - Amenities
   - Ratings and reviews

## Example Queries

- "looking for a beach side property for a family of 4, the property must be clean and available under the budget of 3000 per night"
- "beachfront villa for 6 people, budget 2500"
- "ocean view apartment, family of 4, under 2000 per night"

## 🏗️ Architecture

### Multi-Agent System
- **Gemini LLM**: Query understanding and agent orchestration
- **Query Understanding Agent**: Parses and structures user requirements
- **Property Search Agent**: Searches Supabase database
- **Filtering Agent**: Applies intelligent filters
- **Ranking Agent**: Ranks results by relevance
- **Enrichment Agent**: (Future) Adds external data

### Backend
- **Supabase**: Backend-as-a-Service (PostgreSQL + REST API)
- **No custom backend server**: Uses Supabase's hosted service

### Frontend
- **React 18** with TypeScript
- **Vite** as build tool
- **Supabase JS Client** for database operations

### Workflow Automation (Optional)
- **N8n**: Workflow orchestration and automation

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Backend**: Supabase (BaaS)
- **AI/LLM**: Google Gemini Pro
- **Workflow**: N8n (optional)
- **Styling**: CSS3 (no external UI libraries)

## 📁 Project Structure

```
src/
  components/        # React components
  services/          # Multi-agent system & business logic
    - agentService.ts    # Agent orchestrator
    - geminiService.ts   # Gemini LLM integration
    - propertyService.ts # Property search logic
  types/             # TypeScript type definitions
  data/              # Mock data
  lib/               # Third-party library configurations
api/                 # Serverless functions (for N8n)
  - search.ts        # API endpoint for property search
```

## 📚 Documentation

- **[ARCHITECTURE.md](./ARCHITECTURE.md)**: System architecture overview
- **[MULTI_AGENT_GUIDE.md](./MULTI_AGENT_GUIDE.md)**: Multi-agent system guide
- **[SUPABASE_SETUP.md](./SUPABASE_SETUP.md)**: Supabase configuration
- **[GEMINI_SETUP.md](./GEMINI_SETUP.md)**: Google Gemini API setup
- **[N8N_SETUP.md](./N8N_SETUP.md)**: N8n workflow integration
- **[GITHUB_SETUP.md](./GITHUB_SETUP.md)**: GitHub repository setup
- **[DEPLOYMENT.md](./DEPLOYMENT.md)**: Free hosting options

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

