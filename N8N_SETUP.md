# N8n Integration Guide

## What is N8n?

N8n is a workflow automation tool that can orchestrate your multi-agent system. It allows you to:
- Chain multiple agents together
- Add conditional logic
- Integrate with external services
- Schedule automated tasks
- Handle complex workflows

## Setup Options

### Option 1: N8n Cloud (Easiest)

1. Go to [https://n8n.io](https://n8n.io)
2. Sign up for free account
3. Create a new workflow
4. Use the webhook node to receive requests
5. Call your API endpoint

### Option 2: Self-Hosted N8n

1. Install Docker
2. Run N8n:
   ```bash
   docker run -it --rm \
     --name n8n \
     -p 5678:5678 \
     -v ~/.n8n:/home/node/.n8n \
     n8nio/n8n
   ```
3. Access at `http://localhost:5678`

## Creating the Workflow

### Step 1: Webhook Trigger

1. Add **Webhook** node
2. Set method to **POST**
3. Copy the webhook URL (e.g., `https://your-n8n.com/webhook/search`)

### Step 2: Extract Query

1. Add **Code** node
2. Extract query from webhook body:
   ```javascript
   const query = $input.item.json.body.query || $input.item.json.query;
   return { query };
   ```

### Step 3: Call Your API

1. Add **HTTP Request** node
2. Method: **POST**
3. URL: Your API endpoint (e.g., `https://your-app.vercel.app/api/search`)
4. Body:
   ```json
   {
     "query": "{{ $json.query }}"
   }
   ```

### Step 4: Process Results

1. Add **Code** node to process agent results
2. Format data for your needs
3. Add conditional logic based on agent results

### Step 5: Return Response

1. Add **Respond to Webhook** node
2. Return formatted results

## Example Workflow

```
[Webhook] → [Extract Query] → [Call Multi-Agent API] → [Process Results] → [Respond]
```

## Advanced: Multi-Step Agent Workflow

```
[Webhook] 
  → [Query Understanding Agent]
  → [Decision: Which agents to use?]
  → [Property Search Agent]
  → [Filtering Agent]
  → [Ranking Agent]
  → [Enrichment Agent (optional)]
  → [Format Results]
  → [Respond]
```

## Integration with Your App

### Frontend Integration

Your React app can call N8n webhook:

```typescript
const searchViaN8n = async (query: string) => {
  const response = await fetch('https://your-n8n.com/webhook/search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query })
  })
  return response.json()
}
```

### API Endpoint Setup

You'll need to create an API endpoint that N8n can call. Options:

1. **Vercel Serverless Function** (recommended)
   - Create `api/search.ts`
   - Deploy to Vercel
   - N8n calls this endpoint

2. **Netlify Function**
   - Create `netlify/functions/search.ts`
   - Deploy to Netlify

3. **Express.js Backend**
   - Create Express server
   - Deploy to Railway, Render, etc.

## Example N8n Workflow JSON

Save this as `n8n-workflow.json` and import into N8n:

```json
{
  "name": "Airbnb Multi-Agent Search",
  "nodes": [
    {
      "parameters": {},
      "name": "Webhook",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 1,
      "position": [250, 300],
      "webhookId": "search-webhook"
    },
    {
      "parameters": {
        "jsCode": "const query = $input.item.json.body.query;\nreturn { query };"
      },
      "name": "Extract Query",
      "type": "n8n-nodes-base.code",
      "typeVersion": 1,
      "position": [450, 300]
    },
    {
      "parameters": {
        "method": "POST",
        "url": "https://your-api.vercel.app/api/search",
        "bodyParameters": {
          "parameters": [
            {
              "name": "query",
              "value": "={{ $json.query }}"
            }
          ]
        }
      },
      "name": "Call Multi-Agent API",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 1,
      "position": [650, 300]
    },
    {
      "parameters": {},
      "name": "Respond to Webhook",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1,
      "position": [850, 300]
    }
  ],
  "connections": {
    "Webhook": {
      "main": [[{ "node": "Extract Query", "type": "main", "index": 0 }]]
    },
    "Extract Query": {
      "main": [[{ "node": "Call Multi-Agent API", "type": "main", "index": 0 }]]
    },
    "Call Multi-Agent API": {
      "main": [[{ "node": "Respond to Webhook", "type": "main", "index": 0 }]]
    }
  }
}
```

## Testing

1. Start your N8n instance
2. Import the workflow
3. Test with:
   ```bash
   curl -X POST https://your-n8n.com/webhook/search \
     -H "Content-Type: application/json" \
     -d '{"query": "beach property for 4 people under 3000"}'
   ```

## Next Steps

- Add error handling nodes
- Add logging/monitoring
- Add rate limiting
- Add authentication
- Connect to other services (email, SMS, etc.)

