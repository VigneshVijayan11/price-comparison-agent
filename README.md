# AI-Powered Smart Price Comparison Agent

This project uses environment variables for all secrets and runtime configuration. The backend reads the root .env file automatically, and the frontend uses Vite environment variables.

## Environment setup

1. Copy the root template:
   ```bash
   cp .env.example .env
   ```
2. Fill in the required values in .env.
3. Keep .env local and untracked.

### Required variables

- GEMINI_API_KEY
- GEMINI_API_URL
- JWT_SECRET
- JWT_EXPIRATION
- MONGODB_URI
- SERVER_PORT
- SPRING_PROFILES_ACTIVE
- VITE_API_URL

## Backend setup

```bash
cd backend
./mvnw spring-boot:run
```

The backend reads values from the root .env file through Spring Boot config import.

## Frontend setup

```bash
cd frontend
npm install
npm run dev
```

The frontend uses VITE_API_URL from the frontend .env file.

## MongoDB setup

- Local MongoDB: `mongodb://localhost:27017/price_agent_db`
- Docker Compose: the project includes a MongoDB container automatically

## Gemini API setup

Create a Gemini API key at Google AI Studio and place it in the root .env file as `GEMINI_API_KEY`.

## Build and run with Docker

```bash
docker compose up --build
```

## Production deployment notes

- Set the same variables in the deployment environment.
- Do not commit .env files.
- Rotate any previously exposed secrets before deploying.
