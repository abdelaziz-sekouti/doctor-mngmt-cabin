# Cabin Doctor Development Guidelines

## Quick Start for Development Team

### 1. Environment Setup
```bash
# Install all dependencies (frontend + server)
npm run install:all

# Start both frontend and backend together
npm run dev

# Or start individually:
npm run dev:frontend  # Frontend on http://localhost:5173
npm run dev:backend   # Backend API on http://localhost:3001
```

### 2. Project Workflow
- Frontend: `/frontend` - React + Vite + Tailwind CSS
- Backend: `/server` - Node.js + Express + API
- API Testing: `npm run test:api`
- Linting: `npm run lint:all`

### 3. Development Standards
- Follow AGENTS.md guidelines for coding standards
- Use semantic Git commits
- Test API changes with test-api.js
- Keep dependencies updated
- Document new features in README.md

### 4. Important Files
- `/frontend/AGENTS.md` - Detailed coding guidelines
- `/server/.env.example` - Environment variables template
- `/server/test-api.js` - API testing script
- `package.json` - Root workspace configuration

### 5. Troubleshooting
- Blank page: Check Tailwind CSS and React Router versions
- Server errors: Check Express version (use 4.x, not 5.x)
- Port conflicts: Kill existing processes or use different ports
- API issues: Run `npm run test:api` to verify endpoints

### 6. Deployment
```bash
# Build frontend
npm run build:frontend

# Start backend in production
npm run start:backend
```

## Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐
│   Frontend     │    │    Backend      │
│  (React App)   │◄──►│  (Express API)  │
│ Port: 5173    │    │  Port: 3001    │
└─────────────────┘    └─────────────────┘
        │                       │
        ▼                       ▼
   Medical Website       Patient/Doctor Data
   (User Interface)      (REST API)
```