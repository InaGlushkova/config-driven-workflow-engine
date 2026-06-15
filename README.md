# Config-Driven Workflow Engine

A full-stack TypeScript demo project that simulates a reusable workflow platform for multiple clients.
Each client is powered by its own configuration, while the core platform handles dynamic form rendering, validation, persistence, and workflow decision reporting.

## Why this project exists

This project demonstrates how a reusable core platform can support client-specific workflows without duplicating business logic.

Instead of hardcoding separate applications for every client, the platform uses workflow configuration objects to define:

* available clients
* enabled modules
* form fields
* validation rules
* persisted submissions
* workflow intelligence reports

The project is inspired by real-world business software platforms where a shared core system is extended with client-specific functionality.

## Main features

* Config-driven client workflows
* Dynamic React form rendering
* Server-side validation
* PostgreSQL persistence
* Prisma ORM
* REST API with Express
* Tailwind CSS UI
* Workflow Decision Assistant
* Backend mock AI service designed to be replaceable with a real AI provider later

## Tech stack

### Frontend

* React
* TypeScript
* Vite
* Tailwind CSS
* Axios

### Backend

* Node.js
* Express
* TypeScript
* Prisma
* PostgreSQL

### Infrastructure

* Docker Compose for local PostgreSQL
* Environment-based configuration
* Designed for deployment on DigitalOcean App Platform

## Project structure

```txt
config-driven-workflow-engine
├── client
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   ├── config
│   │   ├── hooks
│   │   ├── styles
│   │   ├── types
│   │   └── utils
│   └── package.json
│
├── server
│   ├── prisma
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── repos
│   │   ├── routes
│   │   ├── services
│   │   ├── types
│   │   └── utils
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

## Core concept

The platform uses client workflow configurations instead of hardcoded forms.

Example:

```ts
{
  clientId: "retail-client",
  clientName: "Retail Client",
  workflowName: "Order Request Workflow",
  enabledModules: ["orders", "notifications", "analytics"],
  fields: [
    {
      name: "companyName",
      label: "Company Name",
      type: "text",
      required: true
    }
  ]
}
```

The frontend reads this configuration and renders the correct form dynamically.
The backend uses the same configuration to validate submitted data.

## Workflow Decision Assistant

The project includes a backend-powered mock AI assistant called:

```txt
Workflow Decision Assistant
```

It generates a structured decision report based on:

* selected client
* workflow configuration
* persisted submissions
* priority/risk signals
* workflow-specific rules

The current implementation is deterministic for demo purposes, but it is intentionally placed behind a backend service boundary.

In production, this service could be replaced with a real AI provider such as OpenAI, Azure OpenAI, or another LLM provider, while keeping API keys, access control, logging, and data privacy logic on the server.

The assistant returns:

* workflow health score
* risk level
* detected signals
* recommended actions
* automation opportunities

## Local setup

### 1. Clone the repository

```bash
git clone https://github.com/InaGlushkova/config-driven-workflow-engine.git
cd config-driven-workflow-engine
```

### 2. Start PostgreSQL with Docker

```bash
docker compose up -d
```

The local PostgreSQL database runs on:

```txt
localhost:5433
```

### 3. Configure backend environment

Create:

```txt
server/.env
```

Example:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5433/workflow_engine"
PORT=4000
```

### 4. Install backend dependencies

```bash
cd server
npm install
```

### 5. Run Prisma migration

```bash
npx prisma generate
npx prisma migrate dev --name init
```

### 6. Start backend

```bash
npm run dev
```

Backend runs on:

```txt
http://localhost:4000
```

Useful endpoints:

```txt
GET  /api/health
GET  /api/clients
GET  /api/clients/:clientId/config
POST /api/clients/:clientId/submissions
GET  /api/clients/:clientId/submissions
POST /api/assistant/workflow-decision-report
```

### 7. Configure frontend environment

Create:

```txt
client/.env
```

Example:

```env
VITE_API_BASE_URL=http://localhost:4000/api
```

### 8. Install frontend dependencies

```bash
cd ../client
npm install
```

### 9. Start frontend

```bash
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

## Example API usage

### Get clients

```bash
curl http://localhost:4000/api/clients
```

### Create a retail submission

```bash
curl -X POST http://localhost:4000/api/clients/retail-client/submissions \
  -H "Content-Type: application/json" \
  -d '{"companyName":"Acme","contactEmail":"test@example.com","orderValue":1200,"priority":"high"}'
```

### Generate workflow decision report

```bash
curl -X POST http://localhost:4000/api/assistant/workflow-decision-report \
  -H "Content-Type: application/json" \
  -d '{"clientId":"retail-client"}'
```

## Environment variables

### Backend

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5433/workflow_engine"
PORT=4000
```

### Frontend

```env
VITE_API_BASE_URL=http://localhost:4000/api
```

## Deployment notes

The project is designed to be deployed with:

* backend as a Node.js service
* frontend as a static Vite site
* PostgreSQL as a managed database

Recommended production setup:

```txt
DigitalOcean App Platform
DigitalOcean Managed PostgreSQL
GitHub repository deployment
```

For production, do not use local `.env` files. Configure environment variables through the hosting platform.

## Future improvements

* Replace mock assistant logic with a real LLM provider
* Add authentication and role-based access control
* Add submission status transitions
* Add workflow approval steps
* Add audit logs
* Add filtering and search for submissions
* Add automated tests
* Add CI/CD pipeline

## What this project demonstrates

* TypeScript full-stack development
* Clean separation between frontend, backend, database, and configuration
* Config-driven UI rendering
* Server-side validation
* PostgreSQL persistence
* API design
* Reusable platform thinking
* AI integration point behind a backend boundary
