# Example CURL Commands

## Health Check
Authorized:
```
curl -H "x-api-key: XXXXXX" http://localhost:8080/health
```
Unauthorized:
```
curl http://localhost:8080/health
```

## Chat (Find Places)
Valid:
```
curl -X POST http://localhost:8080/chat \
  -H "Content-Type: application/json" \
  -H "x-api-key: XXXXXX" \
  -d '{"message":"Where is the nearest mosque?","location":{"lat":-8.597081,"lng":116.100487}}'
```
Invalid Message:
```
curl -X POST http://localhost:8080/chat \
  -H "Content-Type: application/json" \
  -H "x-api-key: XXXXXX" \
  -d '{"message":""}'
```
Invalid Location:
```
curl -X POST http://localhost:8080/chat \
  -H "Content-Type: application/json" \
  -H "x-api-key: XXXXXX" \
  -d '{"message":"test","location":{"lat":"not-a-number","lng":116.100487}}'
```
Unauthorized:
```
curl -X POST http://localhost:8080/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Where is the nearest mosque?","location":{"lat":-8.597081,"lng":116.100487}}'
```

## Embed
By place_id:
```
curl -H "x-api-key: XXXXXX" "http://localhost:8080/embed?place_id=ChIJN1t_tDeuEmsRUsoyG83frY4"
```
By query:
```
curl -H "x-api-key: XXXXXX" "http://localhost:8080/embed?q=masjid"
```
Unauthorized:
```
curl "http://localhost:8080/embed?q=masjid"
```
# llm-maps-backend

Backend API for LLM-powered location and directions search using Google Maps and OpenWebUI.

## Features
- Find places (e.g. mosque, restaurant) near a location
- Get directions between two locations
- LLM router for natural language queries
- Rate limiting, security, and logging
- Clean architecture (controllers, usecases, interfaces, entities)

## Endpoints
### Health Check
`GET /health`
- Returns `{ ok: true }`

### Find Places / Chat
`POST /chat`
- Request body:
  ```json
  {
    "message": "Where is the nearest mosque?",
    "location": { "lat": -8.597081, "lng": 116.100487 }
  }
  ```
- Response: List of places or directions, depending on query

### Embed Google Maps
`GET /embed?place_id=...` or `GET /embed?q=...`
- Returns Google Maps embed iframe

## Environment Variables
Set in `.env` file:
```
PORT=8080
OPENWEBUI_BASE_URL=
OPENWEBUI_API_KEY=your-openwebui-api-key
OPENWEBUI_MODEL=llama3.1:latest
GOOGLE_MAPS_API_KEY=your-google-maps-api-key
```

## Development
- Install dependencies: `npm install`
- Start server: `npm start` or `node src/index.ts`
- Run tests: `npm test` (requires Jest, Node.js 18/20/22/24)

## Folder Structure
- `src/controllers` - Express route handlers
- `src/usecases` - Business logic
- `src/interfaces` - External service adapters
- `src/entities` - Schemas and models
- `src/config/env.ts` - Environment variable 

## Rate Limiting
- Default: 60 requests per minute per IP
- Can be configured in `src/index.ts`

