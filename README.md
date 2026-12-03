# CyberRakshak

**CyberRakshak** is a cyber-safety and digital-literacy web application focused on helping people understand common online threats, learn safer digital habits, and submit scam reports.

The project combines a React frontend with a Node.js/Express API and MongoDB. Its chat assistant can use a configurable OpenAI-compatible API; the provider credentials stay on the backend.

## What it includes

- **Account access:** user registration, sign-in, and JWT-based authentication.
- **Cyber-safety learning:** focused learning pages covering cybercrime awareness, UPI safety, password security, and social-media safety.
- **Digital-literacy quizzes:** quiz flows and saved quiz results.
- **Scam reporting:** submit scam reports and support report-management workflows.
- **Cyber-safety assistant:** a chat interface backed by the configured server-side AI provider.
- **Feedback:** collect user feedback through the application.
- **Emergency help:** a dedicated page for guidance and next steps.

> **Project status:** This is an evolving educational project. Do not treat chatbot responses or application content as official legal, banking, or incident-response advice. Users should verify urgent matters with the relevant bank, service provider, or official cybercrime-reporting channel.

## Technology

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, React Router |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens, bcrypt |
| API protection | Helmet, express-rate-limit |
| Assistant integration | Configurable OpenAI-compatible chat API |

## Architecture

```text
React + Vite frontend
        |
        | HTTP / JSON (JWT where required)
        v
Node.js + Express API
        |
        +------> MongoDB (Mongoose)
        |
        +------> Optional AI chat provider
```

The AI key and provider configuration belong in the backend environment only. Never place them in frontend variables or commit them to Git.

## Repository layout

```text
CyberRakshak/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # API business logic
│   ├── middleware/      # Authentication and request middleware
│   ├── models/          # Mongoose data models
│   ├── routes/          # Express API routes
│   ├── tests/           # Backend tests
│   └── server.js        # API entry point
├── frontend/
│   ├── src/
│   │   ├── components/  # Shared UI components
│   │   ├── pages/       # Application pages
│   │   └── services/    # API client and feature services
│   └── vite.config.js
├── docs/                # Project planning and requirements
└── README.md
```

## Run locally

### Requirements

- Node.js 20.19+ or 22.12+ (required by the current Vite 8 toolchain)
- npm
- A MongoDB database (MongoDB Atlas or a local MongoDB instance)

### 1. Configure and start the backend

Open a terminal at the repository root:

```bash
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env` and configure:

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Long, random token-signing secret |
| `PORT` | API port; defaults to `5000` |
| `FRONTEND_URL` | Allowed frontend origin |
| `AI_API_KEY` | Optional server-side AI provider key |
| `AI_API_URL` | Optional chat-completions endpoint |
| `AI_MODEL` | Optional provider model identifier |

Start the API:

```bash
npm run dev
```

### 2. Configure and start the frontend

Open a second terminal at the repository root:

```bash
cd frontend
npm install
```

Copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_BASE_URL` to the backend API URL (the example uses `http://localhost:5000/api`).

Start Vite:

```bash
npm run dev
```

Open the local URL printed by Vite in the terminal.

## Checks

Backend tests:

```bash
cd backend
npm test
```

Frontend lint and production build:

```bash
cd frontend
npm run lint
npm run build
```

## Security and contribution notes

- Keep `.env` files, API keys, database credentials, and JWT secrets out of Git.
- Keep AI provider keys on the backend; never expose them through `VITE_*` variables.
- Use a strong, unique `JWT_SECRET` outside local development.
- Validate authentication and role permissions on the server, not only in the UI.
- Treat assistant output as educational guidance and verify important cyber-safety actions through official sources.
- Before presenting this project as production-ready, review authorization, rate limits, input validation, logging, dependency health, deployment configuration, and end-to-end tests.

## Project goal

Make practical cyber-safety education easier to understand and use by combining structured learning, quizzes, scam reporting, and a clearly bounded assistant in one application.
