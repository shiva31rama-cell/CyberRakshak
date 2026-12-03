# CyberRakshak

**CyberRakshak** is a cyber-safety and digital-literacy web application focused on helping people understand common online threats, learn safer digital habits, and submit scam reports.

The project combines a React frontend with a Node.js/Express API and MongoDB. Its chat assistant can use a configurable OpenAI-compatible API; provider credentials stay on the backend.

## Features represented in this repository

- User registration and sign-in with JWT-based authentication
- Cyber-safety learning pages covering cybercrime awareness, UPI safety, password security, and social-media safety
- Digital-literacy quizzes and saved quiz results
- Scam-report submission and management workflows
- A cyber-safety chat interface with an optional server-side AI provider
- User feedback and emergency-help pages

Treat assistant responses as educational guidance, not official banking, legal, or law-enforcement advice. Verify urgent incidents through the relevant official channel.

## Technology

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, React Router |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens, bcrypt |
| Configuration | dotenv |
| Optional AI | Configurable OpenAI-compatible chat API |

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
        +------> Optional server-side AI provider
```

## Repository structure

```text
CyberRakshak/
├── .github/workflows/       # CI checks
├── backend/
│   ├── config/              # Database configuration
│   ├── controllers/         # API business logic
│   ├── middleware/          # Authentication and request middleware
│   ├── models/              # Mongoose data models
│   ├── routes/              # Express API routes
│   ├── tests/               # Backend tests
│   ├── .env.example         # Safe environment template
│   └── server.js            # API entry point
├── frontend/
│   ├── src/
│   │   ├── components/      # Shared UI components
│   │   ├── pages/           # Application pages
│   │   └── services/        # API service layer
│   └── .env.example         # Frontend API URL template
├── docs/                    # Project documentation
├── research-paper/          # Research material
├── testing/                 # Test material
├── package.json             # Root development scripts
└── README.md
```

## Requirements

- Node.js 20.19+ (the Vite 8 frontend toolchain requires a current Node release)
- npm
- MongoDB Atlas or a local MongoDB instance
- Optional server-side AI provider credentials for chat

## Local setup

From the repository root, install the two applications:

```bash
npm run install:all
```

Copy the environment templates:

PowerShell:
```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

macOS / Linux:
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Configure `backend/.env` with your MongoDB URI and a long, random JWT secret. Add an AI provider key only when you have configured and intend to use the optional provider. Configure `frontend/.env` with the backend API base URL. Never commit either `.env` file.

Start the backend and frontend in separate terminals:

```bash
npm run dev:backend
npm run dev:frontend
```

The backend defaults to port `5000`; Vite prints the frontend development URL in the terminal.

## Useful root commands

| Command | Purpose |
| --- | --- |
| `npm run install:all` | Install backend and frontend dependencies |
| `npm run dev:backend` | Start the Express development server |
| `npm run dev:frontend` | Start the Vite development server |
| `npm run test:backend` | Run backend tests |
| `npm run lint:frontend` | Run frontend lint checks |
| `npm run build:frontend` | Create the frontend production build |

Run checks before opening a pull request:

```bash
npm run test:backend
npm run lint:frontend
npm run build:frontend
```

## Security and data boundaries

- Never commit `.env` files, database credentials, JWT secrets, or provider API keys.
- Keep all AI provider credentials on the backend, never in `VITE_*` variables.
- Validate authentication and role permissions on the server.
- Do not ask users to share passwords, OTPs, PINs, CVVs, recovery codes, or API keys.
- Treat automated scam indicators as guidance, not proof that a message or URL is malicious or safe.
- Do not claim that a scam report is sent to police, a bank, or a government agency unless an authorized integration actually does so.

## Project status

This is an evolving educational application. A passing frontend build or backend unit test does not by itself establish production readiness. Before a public deployment, verify the real MongoDB connection, environment variables, authorization rules, error handling, AI-provider behavior, HTTPS, rate limits, backups, and the end-to-end user flows.
