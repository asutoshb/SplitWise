# Chunk 1: Setup Instructions

## ✅ What We've Built

1. **Spring Boot Backend**
   - Project structure with Maven
   - Main application class
   - Hello World REST endpoints
   - Configuration files

2. **React + TypeScript Frontend**
   - Vite project setup
   - Basic React app
   - API integration with backend
   - TypeScript configuration

3. **Docker Compose**
   - PostgreSQL (for future use)
   - Redis (for future use)
   - RabbitMQ (for future use)

## 🚀 How to Run

### Step 1: Start Docker Services (Optional for Chunk 1)

```bash
docker-compose up -d
```

This starts PostgreSQL, Redis, and RabbitMQ. We won't use them yet, but they're ready for future chunks.

**Verify services are running:**
```bash
docker-compose ps
```

### Step 2: Start Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

**Expected output:**
```
Started SmartSplitApplication in X.XXX seconds
```

**Test the backend:**
```bash
curl http://localhost:8080/api/v1/hello
```

**Expected response:**
```json
{"message":"Hello from SmartSplit Backend!","status":"running"}
```

### Step 3: Start Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

**Expected output:**
```
VITE v5.x.x  ready in XXX ms

➜  Local:   http://localhost:5173/
```

### Step 4: Test Everything

1. **Open browser:** http://localhost:5173
2. **You should see:**
   - "SmartSplit" heading
   - "Backend Status: running"
   - "Message: Hello from SmartSplit Backend!"

3. **Test backend directly:**
   ```bash
   curl http://localhost:8080/api/v1/health
   ```

## 🎯 What to Verify

- ✅ Backend starts without errors
- ✅ Frontend starts without errors
- ✅ Frontend can communicate with backend
- ✅ Browser shows the message from backend
- ✅ Docker services are running (optional)

## 🐛 Troubleshooting

### Backend won't start
- Check if port 8080 is already in use
- Verify Java 17+ is installed: `java -version`
- Check Maven is installed: `mvn -version`

### Frontend won't start
- Check if port 5173 is already in use
- Verify Node.js 18+ is installed: `node -v`
- Try deleting `node_modules` and running `npm install` again

### Frontend can't connect to backend
- Make sure backend is running on port 8080
- Check browser console for errors
- Verify the proxy configuration in `vite.config.ts`

### Docker services won't start
- Make sure Docker is running
- Check if ports 5432, 6379, 5672, 15672 are available
- Try: `docker-compose down` then `docker-compose up -d`

## 📝 Next Steps

Once everything is working, you're ready for **Chunk 2: Database Setup & Basic API**!

In Chunk 2, we'll:
- Connect to PostgreSQL
- Create database tables
- Build CRUD APIs
- Learn about Spring Data JPA

## 🎓 What You Learned

- ✅ How Spring Boot works
- ✅ How React + Vite works
- ✅ How to structure a project
- ✅ How frontend and backend communicate
- ✅ How Docker Compose works

Great job! 🎉





