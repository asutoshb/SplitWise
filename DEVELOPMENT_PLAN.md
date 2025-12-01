# SmartSplit - AI-Powered Expense Splitting Platform
## Development Plan (Chunk-Based Approach)

---

## Project Overview

Building a production-ready Splitwise-like application with AI features:
- Automatic expense categorization
- Natural-language summaries
- Intelligent settlement suggestions
- Chat/insights interface

**Tech Stack:**
- **Backend:** Java Spring Boot 3.x
- **Frontend:** React + TypeScript
- **Database:** PostgreSQL + pgvector
- **AI:** OpenAI API with RAG
- **Cache:** Redis
- **Message Broker:** RabbitMQ

---

## Development Chunks (User Stories)

### 🏗️ **CHUNK 1: Project Setup & Structure** ⏳

**Goal:** Initialize both backend and frontend projects with proper structure

**What we'll build:**
- Spring Boot backend project structure
- React + TypeScript frontend project structure
- Basic folder organization
- Docker Compose for local services (PostgreSQL, Redis, RabbitMQ)
- Git repository setup

**Tech Stack to Learn:**
- Spring Boot Initializr / Maven setup
- React + Vite (modern build tool)
- TypeScript basics
- Docker Compose basics
- Project structure best practices

**Deliverable:**
- ✅ Both projects initialized
- ✅ Can run backend on localhost:8080
- ✅ Can run frontend on localhost:5173
- ✅ Docker services running (PostgreSQL, Redis, RabbitMQ)
- ✅ Basic "Hello World" API and frontend

---

### 🗄️ **CHUNK 2: Backend - Database Setup & Basic API**

**Goal:** Set up PostgreSQL connection and create basic REST endpoints

**What we'll build:**
- PostgreSQL database connection
- Database schema (tables for users, groups, expenses, splits)
- Basic CRUD REST API
- Health check endpoint
- Flyway migrations

**Tech Stack to Learn:**
- PostgreSQL (what it is, why we use it)
- Spring Data JPA (easy database access)
- @Entity, @Repository annotations
- application.yml configuration
- Flyway (database migrations)

**Deliverable:**
- ✅ Database connected
- ✅ Can create/read/update database entries via API
- ✅ Test with Postman/curl
- ✅ Database migrations working

---

### 🔐 **CHUNK 3: Backend - Authentication & Authorization**

**Goal:** Secure the API with JWT authentication

**What we'll build:**
- User registration/login endpoints
- JWT token generation and validation
- Spring Security configuration
- Password hashing (bcrypt)
- Protected endpoints
- Refresh token mechanism

**Tech Stack to Learn:**
- JWT (JSON Web Tokens) - what they are
- Spring Security (authentication framework)
- Password hashing (bcrypt)
- Session vs token-based auth
- HttpOnly cookies for refresh tokens

**Deliverable:**
- ✅ Can register/login users
- ✅ API endpoints require authentication
- ✅ JWT tokens working
- ✅ Test with Postman with auth tokens

---

### 👥 **CHUNK 4: Backend - User & Group Management**

**Goal:** Build user profiles and group management features

**What we'll build:**
- User profile endpoints (GET/PUT /users/me)
- Group CRUD operations
- Group member management (add/remove members)
- Role-based access (owner/admin/member)
- Group permissions

**Tech Stack to Learn:**
- RESTful API design
- Many-to-many relationships (users ↔ groups)
- Role-based access control (RBAC)
- Service layer pattern

**Deliverable:**
- ✅ Can create/manage groups
- ✅ Can add/remove members
- ✅ Role-based permissions working
- ✅ Test group operations

---

### 💰 **CHUNK 5: Backend - Expense Management (Core)**

**Goal:** Build expense creation and split calculation

**What we'll build:**
- Create expense endpoint
- Split calculation logic
- Expense CRUD operations
- Split validation (must sum to 100% or equal amounts)
- Expense filtering (by date, category, user)

**Tech Stack to Learn:**
- Complex business logic
- Data validation
- One-to-many relationships (expense → splits)
- Query parameters and filtering

**Deliverable:**
- ✅ Can create expenses with splits
- ✅ Split validation working
- ✅ Can list/filter expenses
- ✅ Test expense operations

---

### 🤖 **CHUNK 6: Backend - OpenAI API Integration**

**Goal:** Integrate OpenAI API for embeddings and text generation

**What we'll build:**
- OpenAI API client setup
- Service to generate embeddings
- Service to call GPT for text completion
- API key management (environment variables)
- Error handling and retries

**Tech Stack to Learn:**
- REST API calls from Java (RestTemplate/WebClient)
- OpenAI API (how it works)
- Embeddings (what they are, why we use them)
- Environment variables (security)
- Rate limiting

**Deliverable:**
- ✅ Can generate embeddings from text
- ✅ Can get responses from GPT
- ✅ Test with sample text
- ✅ Error handling working

---

### 📊 **CHUNK 7: Backend - pgvector Setup & Schema Embeddings**

**Goal:** Install pgvector and store expense/group embeddings

**What we'll build:**
- pgvector extension installation
- Table for storing embeddings
- Service to generate and store embeddings
- Endpoint to index expenses/groups
- Background job for embedding generation

**Tech Stack to Learn:**
- pgvector extension (what it does)
- Vector databases (why we need them)
- Embedding storage and retrieval
- Background jobs (Spring @Async)

**Deliverable:**
- ✅ pgvector installed and working
- ✅ Can store expense/group embeddings
- ✅ Can search similar embeddings
- ✅ Background processing working

---

### 🔄 **CHUNK 8: Backend - Message Bus & Event System**

**Goal:** Set up RabbitMQ for async processing

**What we'll build:**
- RabbitMQ configuration
- Event models (ExpenseCreated, ExpenseUpdated, etc.)
- Event publisher service
- Event consumers (for background processing)
- Message queue setup

**Tech Stack to Learn:**
- Message queues (why we need them)
- RabbitMQ (message broker)
- Event-driven architecture
- Async processing patterns

**Deliverable:**
- ✅ RabbitMQ connected
- ✅ Can publish events
- ✅ Can consume events
- ✅ Background workers processing events

---

### 🧠 **CHUNK 9: Backend - AI Worker (Background Processing)**

**Goal:** Build background worker for AI processing

**What we'll build:**
- Event listener for expense.created events
- OCR service (for receipt images)
- Text extraction and normalization
- Embedding generation service
- Category classification (LLM or local classifier)
- Update expense with category and metadata

**Tech Stack to Learn:**
- Event-driven processing
- OCR (Optical Character Recognition)
- Background workers
- Retry logic for failed processing

**Deliverable:**
- ✅ Worker processes expense events
- ✅ Generates embeddings automatically
- ✅ Classifies categories
- ✅ Updates expenses with AI data

---

### 💬 **CHUNK 10: Backend - RAG & NL to Insights**

**Goal:** Build the core AI feature - convert natural language to insights

**What we'll build:**
- RAG service (retrieve relevant expense context)
- NL to insights conversion service
- Prompt engineering for expense insights
- Chat endpoint for natural language queries
- Precomputed summary generation

**Tech Stack to Learn:**
- RAG (Retrieval-Augmented Generation)
- Prompt engineering (how to write good prompts)
- Semantic search with embeddings
- Why RAG is better than just LLM

**Deliverable:**
- ✅ Can input: "Show my food spends last month"
- ✅ System retrieves relevant expenses
- ✅ Generates insights: "You spent $450 on food last month"
- ✅ Chat interface working

---

### ⚡ **CHUNK 11: Backend - Settlement System**

**Goal:** Calculate balances and optimize settlements

**What we'll build:**
- Balance calculation service
- Settlement optimization algorithm (graph balancing)
- Settlement creation endpoints
- Settlement status tracking
- Settlement suggestions

**Tech Stack to Learn:**
- Graph algorithms
- Optimization problems
- Greedy algorithms
- Financial calculations

**Deliverable:**
- ✅ Can calculate balances per user
- ✅ Settlement optimization working
- ✅ Can create settlements
- ✅ Settlement suggestions generated

---

### 📁 **CHUNK 12: Backend - File Upload & Storage**

**Goal:** Handle receipt uploads and file storage

**What we'll build:**
- File upload endpoint
- S3 client integration (or local storage for dev)
- File validation (type, size)
- Receipt URL generation
- File serving

**Tech Stack to Learn:**
- Multipart file uploads
- AWS S3 (object storage)
- File validation
- Security (file type checking)

**Deliverable:**
- ✅ Can upload receipt images
- ✅ Files stored in S3/local storage
- ✅ Can retrieve file URLs
- ✅ File validation working

---

### 📡 **CHUNK 13: Backend - WebSocket for Real-time Updates**

**Goal:** Send real-time progress updates to frontend

**What we'll build:**
- WebSocket configuration
- STOMP protocol setup
- Progress tracking service
- Real-time status updates
- Connection management

**Tech Stack to Learn:**
- WebSocket (why it's better than polling)
- STOMP protocol (messaging)
- Real-time communication patterns
- Server-Sent Events (alternative)

**Deliverable:**
- ✅ Can send progress updates
- ✅ Frontend receives updates in real-time
- ✅ Status: "Processing" → "AI Analyzing" → "Completed"

---

### 🎨 **CHUNK 14: Frontend - React Setup & UI Components**

**Goal:** Create the frontend interface

**What we'll build:**
- React app structure
- UI library setup (Material-UI or Tailwind)
- Basic layout (header, sidebar, main content)
- Navigation
- API service setup

**Tech Stack to Learn:**
- React components (what they are)
- Material-UI / Tailwind CSS (UI library)
- React Router (navigation)
- Axios/Fetch (API calls)
- TypeScript interfaces

**Deliverable:**
- ✅ Beautiful UI with navigation
- ✅ Can make API calls to backend
- ✅ Responsive design

---

### 🔐 **CHUNK 15: Frontend - Authentication UI**

**Goal:** Build login/register interface

**What we'll build:**
- Login page
- Register page
- Token management
- Protected routes
- Auth context/hooks

**Tech Stack to Learn:**
- React forms
- Form validation
- Context API
- Protected routes
- Token storage

**Deliverable:**
- ✅ Can login/register
- ✅ Protected routes working
- ✅ Token management working

---

### 👥 **CHUNK 16: Frontend - Group Management UI**

**Goal:** Build group management interface

**What we'll build:**
- Group list page
- Create group form
- Group detail page
- Member management UI
- Role display

**Tech Stack to Learn:**
- React forms
- List rendering
- Modal dialogs
- State management

**Deliverable:**
- ✅ Can view groups
- ✅ Can create groups
- ✅ Can manage members
- ✅ UI is intuitive

---

### 💰 **CHUNK 17: Frontend - Expense Management UI**

**Goal:** Build expense creation and management interface

**What we'll build:**
- Expense form (description, amount, payer, splits)
- Expense list
- Expense detail view
- Split calculator UI
- File upload for receipts

**Tech Stack to Learn:**
- Complex forms
- File uploads
- Dynamic form fields
- Calculations in React

**Deliverable:**
- ✅ Can create expenses
- ✅ Can view expense list
- ✅ Split calculator working
- ✅ Receipt upload working

---

### 💬 **CHUNK 18: Frontend - Chat/Insights Interface**

**Goal:** Build natural language query interface

**What we'll build:**
- Chat input component
- Message history
- Loading states
- Results display
- WebSocket connection for real-time updates

**Tech Stack to Learn:**
- WebSocket in React
- Chat UI patterns
- Real-time updates
- Loading states

**Deliverable:**
- ✅ Can type natural language queries
- ✅ See query history
- ✅ Real-time updates working
- ✅ Results displayed nicely

---

### 📊 **CHUNK 19: Frontend - Dashboard & Visualizations**

**Goal:** Show charts and analytics

**What we'll build:**
- Dashboard page
- Spending by category chart
- Spending over time (line/bar chart)
- Top spenders visualization
- Monthly/weekly summaries

**Tech Stack to Learn:**
- Chart libraries (Recharts)
- Data transformation
- Conditional rendering
- Dashboard design

**Deliverable:**
- ✅ Charts displayed
- ✅ Analytics working
- ✅ Dashboard looks good

---

### 🚀 **CHUNK 20: Deployment - Backend**

**Goal:** Deploy backend to cloud

**What we'll build:**
- Deploy to Railway/Render/Heroku
- Environment variables setup
- Database connection in cloud
- Health check endpoints
- CI/CD pipeline

**Tech Stack to Learn:**
- Cloud deployment
- Environment variables
- Docker (optional)
- CI/CD basics

**Deliverable:**
- ✅ Backend accessible via public URL
- ✅ Database connected
- ✅ API working from anywhere

---

### 🌐 **CHUNK 21: Deployment - Frontend**

**Goal:** Deploy frontend to Netlify/Vercel

**What we'll build:**
- Build React app for production
- Deploy to Netlify/Vercel
- Environment variables
- API URL configuration
- Custom domain (optional)

**Tech Stack to Learn:**
- Netlify/Vercel deployment
- Environment variables in frontend
- Build optimization
- CORS (Cross-Origin Resource Sharing)

**Deliverable:**
- ✅ Frontend accessible via public URL
- ✅ Connected to backend
- ✅ Fully working application!

---

## Development Order

```
1. Setup (Chunk 1) ⏳
   ↓
2. Database (Chunk 2)
   ↓
3. Authentication (Chunk 3)
   ↓
4. User & Groups (Chunk 4)
   ↓
5. Expenses (Chunk 5)
   ↓
6. OpenAI (Chunk 6)
   ↓
7. pgvector (Chunk 7)
   ↓
8. Message Bus (Chunk 8)
   ↓
9. AI Worker (Chunk 9)
   ↓
10. RAG & Insights (Chunk 10) ← Core AI feature!
   ↓
11. Settlements (Chunk 11)
   ↓
12. File Upload (Chunk 12)
   ↓
13. WebSocket (Chunk 13)
   ↓
14. Frontend Setup (Chunk 14)
   ↓
15. Frontend Auth (Chunk 15)
   ↓
16. Frontend Groups (Chunk 16)
   ↓
17. Frontend Expenses (Chunk 17)
   ↓
18. Frontend Chat (Chunk 18)
   ↓
19. Frontend Dashboard (Chunk 19)
   ↓
20. Backend Deploy (Chunk 20)
   ↓
21. Frontend Deploy (Chunk 21)
```

---

## Tech Stack Summary

**Backend:**
- Java 17+
- Spring Boot 3.x
- PostgreSQL + pgvector
- Redis
- RabbitMQ
- OpenAI API
- Spring Security (JWT)
- WebSocket

**Frontend:**
- React 18
- TypeScript
- Material-UI / Tailwind CSS
- React Query
- Recharts
- Axios

**Deployment:**
- Backend: Railway/Render/Heroku
- Frontend: Netlify/Vercel

---

## Estimated Timeline

- **Chunks 1-5:** Week 1-2 (Foundation & Core Features)
- **Chunks 6-10:** Week 3-4 (AI Features)
- **Chunks 11-13:** Week 5 (Advanced Features)
- **Chunks 14-19:** Week 6-7 (Frontend)
- **Chunks 20-21:** Week 8 (Deployment)

**Total: ~8 weeks (full-time) or 4-6 months (part-time)**

---

## Ready to Start?

We'll build chunk by chunk, with detailed explanations of each technology. After each chunk, you'll:

- ✅ Understand what we built
- ✅ Know why we used each technology
- ✅ Be able to test/run the app
- ✅ See progress incrementally

Let's begin with **Chunk 1: Project Setup**! 🚀





