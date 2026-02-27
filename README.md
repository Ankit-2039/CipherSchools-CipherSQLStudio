# CipherSQLStudio

A browser-based SQL learning platform where students can practice SQL queries
against pre-configured assignments with real-time execution and intelligent hints.

## Features

- Browse SQL assignments by difficulty (Easy, Medium, Hard)
- Write and execute SQL queries in a Monaco Editor
- View pre-loaded sample data for each assignment
- Get AI-powered hints (not solutions) using Groq LLM
- Real-time query results in a formatted table
- Secure query validation (only SELECT queries allowed)

## Tech Stack

| Layer          | Technology              |
|----------------|-------------------------|
| Frontend       | React.js + SCSS         |
| Code Editor    | Monaco Editor           |
| Backend        | Node.js + Express.js    |
| Query Database | PostgreSQL              |
| Persistence DB | MongoDB (Local)         |
| AI Hints       | Groq API (Llama 3.1)    |

## Technology Choices Explanation

**React.js (Frontend)**
Chosen for its component-based architecture which makes it easy to build
reusable UI pieces like AssignmentCard, SQLEditor, and ResultsPanel independently.

**Vanilla SCSS (Styling)**
Used instead of CSS frameworks to demonstrate fundamental styling skills.
SCSS features like variables, mixins, nesting and partials keep styles
organized and maintainable.

**Node.js + Express.js (Backend)**
Lightweight and fast for building REST APIs. JavaScript on both frontend
and backend keeps the codebase consistent and easy to maintain.

**PostgreSQL (Query Execution)**
Used as the sandbox database where student SQL queries are actually executed.
It is a production-grade relational database that supports all standard SQL
features students need to practice.

**MongoDB (Persistence)**
Used to store assignments, users, and attempts. Its flexible document model
is ideal for storing assignment metadata like hints arrays and table lists
which don't fit neatly into a relational schema.

**Monaco Editor (Code Editor)**
The same editor that powers VS Code. Provides SQL syntax highlighting,
line numbers, and a professional coding experience in the browser.

**Groq API - Llama 3.1 (LLM Hints)**
Chosen because it is completely free with no billing required. The Llama 3.1
model is capable enough to provide meaning

## Project Structure
```
ciphersqlstudio/
├── frontend/          # React.js application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   ├── styles/
│   │   └── utils/
│   └── .env.example
├── backend/           # Node.js + Express API
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed/
│   ├── services/
│   └── .env.example
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js v18+
- PostgreSQL v18
- MongoDB (local installation)
- Groq API key (free at https://console.groq.com)

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Fill in your .env values
node server.js
```

### Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Fill in your .env values
npm start
```

### Seed the databases
```bash
cd backend
node seed/seedMongo.js
node seed/seedPostgres.js
```

## Environment Variables

### backend/.env.example
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/ciphersqlstudio
PG_HOST=localhost
PG_PORT=5432
PG_USER=postgres
PG_PASSWORD=yourpassword
PG_DATABASE=cipher_sandbox
JWT_SECRET=yourjwtsecret
GROQ_API_KEY=your-groq-api-key
```

### frontend/.env.example
```
REACT_APP_API_URL=http://localhost:5000
```

## API Endpoints

| Method | Endpoint                    | Description              |
|--------|-----------------------------|--------------------------|
| GET    | /api/assignments            | Get all assignments      |
| GET    | /api/assignments/:id        | Get single assignment    |
| POST   | /api/query/execute          | Execute SQL query        |
| GET    | /api/query/table/:tableName | Get sample table data    |
| POST   | /api/hint                   | Get AI hint              |
| POST   | /api/auth/register          | Register user            |
| POST   | /api/auth/login             | Login user               |