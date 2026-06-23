# USA States

This app shows U.S. states, counties and their population.

## Repository contents

- db-init [script](db-init/src/index.js) with [database schema](db-init/src/schema.sql) and [seed data](db-init/src/seed) to initialise Postgres database
- [backend](backend) written in Node.JS + Express
- [frontend](frontend) - React single page application with [shadcn UI](https://ui.shadcn.com/)

## Running locally (for testing)

### Requirements

- Docker
- Docker Compose

### Steps to run

```bash
docker compose --profile all up --build
```

- Wait until its fully built and running (frontend logs should appear)
- Open [http://localhost:3101](http://localhost:3101) in your browser.

## Running locally (for development)

### Requirements

- Node.js 22+

### Database

```bash
docker compose --profile db up

```

### Backend

```bash
cd ./backend
cp .env.example .env
npm install
npm run dev
```

#### Implemented API endpoints

```bash
curl http://localhost:3100/health

curl http://localhost:3100/states

curl http://localhost:3100/state/New+Jersey

```

### Frontend

```bash
cd ./frontend
cp .env.example .env
npm install
npm run dev
```

Open [http://localhost:3101](http://localhost:3101) in your browser.
