# Chunk 1 Explanation: Project Setup & Structure

## 🎯 What We're Building

We're setting up the foundation for our SmartSplit application. This includes:
- Spring Boot backend project
- React + TypeScript frontend project
- Docker Compose for local services
- Basic project structure and configuration

---

## 📚 Technologies Explained

### 1. Spring Boot - What is it?

**Spring Boot** is a Java framework that makes building web applications SUPER EASY.

**Simple Explanation:**

- Without Spring Boot: Write lots of configuration code, set up servers manually, complex setup
- With Spring Boot: Just add dependencies, Spring Boot handles everything automatically!

**Why Spring Boot?**

- ✅ Auto-configuration (sets up everything for you)
- ✅ Embedded server (runs on its own, no need for Tomcat setup)
- ✅ Production-ready (health checks, metrics, etc.)
- ✅ Huge ecosystem (Spring Data, Spring Security, etc.)

**Example:**

```java
@SpringBootApplication  // ← This one annotation starts everything!
public class SmartSplitApplication {
    public static void main(String[] args) {
        SpringApplication.run(SmartSplitApplication.class, args);
        // That's it! Your server is running on localhost:8080
    }
}
```

**What Spring Boot gives you automatically:**

- Web server (Tomcat embedded)
- Database connection pooling
- JSON serialization
- Error handling
- Security (if you add Spring Security)
- And much more!

---

### 2. Maven - What is it?

**Maven** is a build tool and dependency manager for Java projects.

**Simple Explanation:**

- Think of it like `npm` for Node.js or `pip` for Python
- You declare what libraries you need in `pom.xml`
- Maven downloads them automatically
- Maven also compiles your code and runs tests

**Why Maven?**

- ✅ Dependency management (downloads libraries automatically)
- ✅ Build automation (compile, test, package)
- ✅ Standard project structure
- ✅ Plugin ecosystem

**Example `pom.xml`:**

```xml
<dependencies>
    <!-- Spring Boot Web - for REST APIs -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    
    <!-- PostgreSQL Driver - for database -->
    <dependency>
        <groupId>org.postgresql</groupId>
        <artifactId>postgresql</artifactId>
    </dependency>
</dependencies>
```

**Maven commands:**

- `mvn clean install` - Compile and package
- `mvn spring-boot:run` - Run the application
- `mvn test` - Run tests

---

### 3. React - What is it?

**React** is a JavaScript library for building user interfaces.

**Simple Explanation:**

- Instead of writing HTML directly, you write "components"
- Components are reusable pieces of UI
- React updates the page automatically when data changes

**Why React?**

- ✅ Component-based (reusable UI pieces)
- ✅ Fast (virtual DOM)
- ✅ Huge ecosystem
- ✅ Industry standard

**Example:**

```jsx
// A simple React component
function Welcome() {
    return <h1>Hello, SmartSplit!</h1>;
}

// Use it anywhere
<Welcome />
```

**React concepts:**

- **Components** - Reusable UI pieces
- **Props** - Data passed to components
- **State** - Data that changes over time
- **Hooks** - Functions to manage state and side effects

---

### 4. TypeScript - What is it?

**TypeScript** is JavaScript with types.

**Simple Explanation:**

- JavaScript: `let name = "John";` (no type checking)
- TypeScript: `let name: string = "John";` (type checking)

**Why TypeScript?**

- ✅ Catches errors before runtime
- ✅ Better IDE support (autocomplete, refactoring)
- ✅ Self-documenting code
- ✅ Easier to maintain large projects

**Example:**

```typescript
// JavaScript (no types)
function add(a, b) {
    return a + b;
}
add(1, "2"); // Returns "12" (bug!)

// TypeScript (with types)
function add(a: number, b: number): number {
    return a + b;
}
add(1, "2"); // Error! TypeScript catches this
```

---

### 5. Vite - What is it?

**Vite** is a modern build tool for frontend projects.

**Simple Explanation:**

- Old way: Webpack (slow, complex)
- New way: Vite (fast, simple)

**Why Vite?**

- ✅ Lightning fast (uses native ES modules)
- ✅ Hot Module Replacement (instant updates)
- ✅ Simple configuration
- ✅ Great developer experience

**Example:**

```bash
npm run dev  # Starts dev server in milliseconds!
```

**Vite vs Create React App:**

- Vite: Fast, modern, recommended
- CRA: Older, slower, still works but not recommended for new projects

---

### 6. Docker Compose - What is it?

**Docker Compose** lets you run multiple services (databases, caches, etc.) with one command.

**Simple Explanation:**

- Instead of installing PostgreSQL, Redis, RabbitMQ manually
- You write a `docker-compose.yml` file
- Run `docker-compose up` and everything starts!

**Why Docker Compose?**

- ✅ One command to start all services
- ✅ Same environment for everyone
- ✅ Easy to reset (just delete containers)
- ✅ No installation needed (everything in containers)

**Example `docker-compose.yml`:**

```yaml
services:
  postgres:
    image: postgres:16
    ports:
      - "5432:5432"
    environment:
      POSTGRES_PASSWORD: postgres
```

**Docker Compose commands:**

- `docker-compose up -d` - Start all services
- `docker-compose down` - Stop all services
- `docker-compose ps` - See running services

---

## 🏗️ Project Structure Explained

### Backend Structure

```
backend/
├── src/
│   ├── main/
│   │   ├── java/com/smartsplit/
│   │   │   ├── api/          # REST controllers
│   │   │   ├── service/       # Business logic
│   │   │   ├── domain/        # Entity models
│   │   │   ├── repository/    # Data access
│   │   │   ├── config/        # Configuration
│   │   │   └── SmartSplitApplication.java
│   │   └── resources/
│   │       └── application.yml # Configuration
│   └── test/                   # Tests
└── pom.xml                     # Maven config
```

**Why this structure?**

- **api/** - Handles HTTP requests (REST endpoints)
- **service/** - Business logic (what the app does)
- **domain/** - Data models (User, Group, Expense, etc.)
- **repository/** - Database access
- **config/** - Configuration classes

**Separation of concerns:**

- Controllers don't know about database
- Services don't know about HTTP
- Repositories only know about database
- Each layer has one responsibility

### Frontend Structure

```
frontend/
├── src/
│   ├── components/    # Reusable UI components
│   ├── pages/         # Page components
│   ├── services/      # API calls
│   ├── hooks/         # Custom React hooks
│   ├── types/         # TypeScript types
│   ├── styles/        # CSS files
│   ├── App.tsx        # Main app component
│   └── main.tsx       # Entry point
├── package.json       # Dependencies
└── vite.config.ts     # Vite config
```

**Why this structure?**

- **components/** - Reusable pieces (Button, Card, etc.)
- **pages/** - Full pages (Login, Dashboard, etc.)
- **services/** - API client code
- **hooks/** - Reusable logic (useAuth, useGroups, etc.)
- **types/** - TypeScript definitions

---

## 🔄 How It All Works Together

```
User opens browser
    ↓
Frontend (React) loads
    ↓
User clicks button
    ↓
Frontend makes API call (Axios)
    ↓
Backend (Spring Boot) receives request
    ↓
Controller handles request
    ↓
Service processes business logic
    ↓
Repository queries database
    ↓
Response sent back to frontend
    ↓
Frontend updates UI
```

---

## 📝 Configuration Files Explained

### Backend: `application.yml`

```yaml
server:
  port: 8080  # Backend runs on port 8080

spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/smartsplit
    # Database connection settings
```

**What this does:**

- Sets server port
- Configures database connection
- Sets up Spring Boot features

### Frontend: `vite.config.ts`

```typescript
export default defineConfig({
  server: {
    port: 5173,  # Frontend runs on port 5173
    proxy: {
      '/api': 'http://localhost:8080'
      # Forward API calls to backend
    }
  }
})
```

**What this does:**

- Sets dev server port
- Proxies API calls to backend
- Configures build settings

### Docker Compose: `docker-compose.yml`

```yaml
services:
  postgres:
    image: postgres:16
    ports:
      - "5432:5432"
```

**What this does:**

- Defines services to run
- Sets up networking
- Configures ports and volumes

---

## 🎓 Key Concepts

### 1. Monorepo vs Separate Repos

**Monorepo (our approach):**
- Backend and frontend in same repository
- Easier to manage
- Shared code/config

**Separate repos:**
- Backend and frontend in different repos
- More isolation
- Harder to keep in sync

### 2. Development vs Production

**Development:**
- Hot reload (changes update instantly)
- Debug mode
- Local database

**Production:**
- Optimized build
- No debug info
- Cloud database

### 3. Environment Variables

**Why use them?**

- Keep secrets out of code
- Different configs for dev/prod
- Easy to change without code changes

**Example:**

```bash
# .env file (never commit this!)
DATABASE_URL=postgresql://localhost:5432/smartsplit
JWT_SECRET=my-secret-key
```

---

## 🚀 Next Steps

Now let's build:

1. Spring Boot project structure
2. React + TypeScript project structure
3. Docker Compose setup
4. Basic "Hello World" endpoints
5. Test everything works!

---

## 📚 Additional Resources

- **Spring Boot Docs**: https://spring.io/projects/spring-boot
- **React Docs**: https://react.dev
- **TypeScript Docs**: https://www.typescriptlang.org
- **Vite Docs**: https://vitejs.dev
- **Docker Compose Docs**: https://docs.docker.com/compose/





