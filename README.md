# Local Visibility AI

A SaaS prototype to help businesses optimize their Google Business Profile using AI.

## Features
- AI-powered post generation (via Groq API)
- Visibility score tracking
- Competitor analysis
- Review response generator
- Demo login (instant access, no OAuth needed)

## Tech Stack
- **Frontend**: React 18 + Vite + TailwindCSS
- **Backend**: Node.js + Express
- **Auth**: GitHub OAuth + Demo login
- **AI**: Groq API (llama-3.1-8b-instant)

## Setup

### 1. Install dependencies
```bash
cd server && npm install
cd ../client && npm install
```

### 2. Configure environment
```bash
cp server/.env.example server/.env
# Fill in your API keys in server/.env
```

### 3. Run the app (two terminals)
```bash
# Terminal 1 - Server
cd server && npm start

# Terminal 2 - Client
cd client && npm run dev
```

### 4. Open in browser
Go to http://localhost:5173 and click **Enter Demo**
