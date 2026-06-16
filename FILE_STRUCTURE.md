# 📂 FILE STRUCTURE EXPLANATION

## Root Directory: `3 tier demo/`

### Documentation Files

| File | Purpose |
|------|---------|
| **README.md** | Complete project documentation, API reference, features, and troubleshooting |
| **QUICKSTART.md** | 3-step quick start guide for immediate setup |
| **RUN_INSTRUCTIONS.md** | Detailed step-by-step execution guide with verification checklist |
| **ARCHITECTURE.md** | Technical architecture, data flow, and design patterns |
| **FILE_STRUCTURE.md** | This file - explains each directory and file |
| **.gitignore** | Git ignore rules for version control |

### Orchestration File

| File | Purpose |
|------|---------|
| **docker-compose.yml** | Defines all 3 services (frontend, backend, database) with configuration, networking, volumes, and health checks |

---

## Tier 1: Frontend Directory

### Location: `frontend/`

**Purpose**: User interface for login and dashboard (Port: 8080)

| File | Type | Purpose |
|------|------|---------|
| **index.html** | HTML | Login page - form for user registration |
| **dashboard.html** | HTML | Dashboard page - displays all registered users |
| **styles.css** | CSS | Global styling - responsive design, gradients, animations |
| **auth.js** | JavaScript | Login logic - form validation, API calls, localStorage management |
| **dashboard.js** | JavaScript | Dashboard logic - fetch users, display table, logout |
| **Dockerfile** | Docker | Container configuration for frontend HTTP server |
| **.dockerignore** | Config | Files to exclude from Docker image |

### Frontend Flow
```
User visits index.html
    ↓
Enters name & email
    ↓
auth.js validates input
    ↓
Calls backend API: POST /api/users
    ↓
Saves user to localStorage
    ↓
Redirects to dashboard.html
    ↓
dashboard.js fetches users from API
    ↓
Displays table of all users
```

---

## Tier 2: Backend Directory

### Location: `backend/`

**Purpose**: REST API server with business logic (Port: 3000)

### Root Files

| File | Type | Purpose |
|------|------|---------|
| **server.js** | JavaScript | Express app entry point, middleware setup, routes registration |
| **package.json** | JSON | Node.js dependencies and scripts (npm start, npm dev) |
| **.env** | Config | Environment variables for database and server configuration |
| **Dockerfile** | Docker | Node.js container configuration with health checks |
| **.dockerignore** | Config | Files to exclude from Docker image |

### Subdirectory: `config/`

| File | Purpose |
|------|---------|
| **database.js** | MySQL connection pool setup using mysql2/promise for async queries |

**Key Features**:
- Connection pooling for performance
- Async/await support
- Error handling
- Auto-reconnection

### Subdirectory: `models/`

| File | Purpose |
|------|---------|
| **User.js** | User data model with static methods for database operations |

**Methods**:
- `create(name, email)` - Insert user into database
- `getAll()` - Fetch all users
- `getById(id)` - Fetch single user

**Features**:
- Email uniqueness check
- Prepared statements (SQL injection protection)

### Subdirectory: `controllers/`

| File | Purpose |
|------|---------|
| **userController.js** | Request handlers for user endpoints |

**Functions**:
- `createUser()` - POST /api/users handler
- `getAllUsers()` - GET /api/users handler
- `getUserById()` - GET /api/users/:id handler

**Features**:
- Input validation
- Error handling
- Standard response format
- Environment-based error details

### Subdirectory: `routes/`

| File | Purpose |
|------|---------|
| **userRoutes.js** | Express route definitions |

**Routes**:
- `POST /users` → createUser
- `GET /users` → getAllUsers
- `GET /users/:id` → getUserById

### Backend Architecture Pattern

```
Request
  ↓
routes/userRoutes.js (routing)
  ↓
controllers/userController.js (validation, business logic)
  ↓
models/User.js (data operations)
  ↓
config/database.js (MySQL connection)
  ↓
MySQL Database
  ↓
Response JSON
```

---

## Tier 3: Database Directory

### Location: `database/`

**Purpose**: MySQL database initialization (Port: 3306)

| File | Type | Purpose |
|------|------|---------|
| **init.sql** | SQL | Database and table creation, sample data insertion |
| **Dockerfile** | Docker | MySQL 8.0 container configuration |

### Database Schema

```sql
DATABASE: app_db

TABLE: users
├── id (INT, AUTO_INCREMENT, PRIMARY KEY)
├── name (VARCHAR(255), NOT NULL)
├── email (VARCHAR(255), NOT NULL, UNIQUE)
├── created_at (TIMESTAMP, DEFAULT CURRENT_TIMESTAMP)
├── updated_at (TIMESTAMP, AUTO UPDATE)
├── Indexes:
│   ├── idx_email (on email column)
│   └── idx_created_at (on created_at column)
```

### init.sql Contents
- Creates database `app_db`
- Creates `users` table with proper schema
- Inserts 3 sample users for testing
- Supports UTF-8 encoding

---

## Directory Tree (Visual)

```
3 tier demo/
│
├── 📄 README.md                    ← Start here
├── 📄 QUICKSTART.md                ← Quick 3-step start
├── 📄 RUN_INSTRUCTIONS.md          ← Detailed steps
├── 📄 ARCHITECTURE.md              ← Design details
├── 📄 FILE_STRUCTURE.md            ← This file
├── 📄 .gitignore                   ← Git config
│
├── 🐳 docker-compose.yml           ← Full stack config
│
├── 🎨 frontend/                    ← TIER 1 (UI)
│   ├── 📄 index.html              ← Login page
│   ├── 📄 dashboard.html          ← Dashboard
│   ├── 🎨 styles.css              ← Styling
│   ├── ⚙️  auth.js                ← Login logic
│   ├── ⚙️  dashboard.js           ← Dashboard logic
│   ├── 🐳 Dockerfile              ← Container config
│   └── 📄 .dockerignore           ← Docker ignore
│
├── ⚙️  backend/                    ← TIER 2 (API)
│   ├── 📄 server.js               ← Main server
│   ├── 📄 package.json            ← Dependencies
│   ├── 📄 .env                    ← Environment
│   ├── 🐳 Dockerfile              ← Container config
│   ├── 📄 .dockerignore           ← Docker ignore
│   │
│   ├── config/
│   │   └── 📄 database.js         ← MySQL pool
│   │
│   ├── models/
│   │   └── 📄 User.js             ← Data model
│   │
│   ├── controllers/
│   │   └── 📄 userController.js   ← API handlers
│   │
│   └── routes/
│       └── 📄 userRoutes.js       ← Route definitions
│
└── 🗄️  database/                   ← TIER 3 (DB)
    ├── 📄 init.sql                ← DB setup
    └── 🐳 Dockerfile              ← MySQL container
```

---

## File Dependencies Map

### Frontend Tier
```
index.html
├── styles.css          (styling)
└── auth.js            (logic)
    └── Backend API

dashboard.html
├── styles.css         (styling)
└── dashboard.js       (logic)
    └── Backend API
```

### Backend Tier
```
server.js
├── config/database.js    (DB connection)
├── routes/userRoutes.js  (routing)
│   └── controllers/userController.js
│       └── models/User.js
│           └── config/database.js
└── .env                  (config)
```

### Database Tier
```
database/init.sql
└── Creates: app_db
    └── Table: users
```

---

## Key Configuration Files

### `.env` (Backend Configuration)
```
DB_HOST=mysql           # Docker service name (or localhost for local)
DB_USER=root           # MySQL user
DB_PASSWORD=root       # MySQL password
DB_NAME=app_db         # Database name
DB_PORT=3306           # MySQL port
NODE_ENV=development   # Environment
PORT=3000              # Backend port
```

### `docker-compose.yml` (Stack Configuration)
Defines 3 services:
1. **mysql** - Database service with persistent volume
2. **backend** - Node.js Express server
3. **frontend** - HTTP server for static files

Networks and volumes configured for inter-service communication.

---

## Development vs Production

### Development Setup
- Local backend on port 3000
- Local frontend on port 8080
- Local MySQL on port 3306
- Console logs enabled

### Production Setup (Using Docker)
- All services containerized
- Network isolation between services
- Volume persistence for database
- Health checks for auto-restart
- Environment-based configurations

---

## File Size Summary

| Component | Est. Size |
|-----------|-----------|
| Frontend | ~30 KB |
| Backend | ~50 KB |
| Database | ~5 KB |
| Docker config | ~2 KB |
| Docs | ~100 KB |
| **Total** | **~187 KB** |

---

## Important Notes

### Frontend Files
- **index.html & dashboard.html**: Separate pages for login and dashboard
- **styles.css**: Single stylesheet for all responsive design
- **JavaScript**: Vanilla JS (no frameworks) for maximum compatibility

### Backend Files
- **MVC Pattern**: Models, Controllers, Routes separated
- **Async/Await**: All database operations are async
- **Error Handling**: Global middleware for error management

### Database Files
- **Single SQL file**: init.sql handles all setup
- **Automatic execution**: Runs on container startup

---

## Quick Reference

| Task | Location |
|------|----------|
| Add new API | `backend/routes/` & `backend/controllers/` |
| Update styling | `frontend/styles.css` |
| Modify login UI | `frontend/index.html` |
| Add database tables | `database/init.sql` |
| Change configuration | `backend/.env` |
| Update API response | `backend/models/User.js` |

---

**Last Updated**: June 16, 2024  
**Version**: 1.0.0  
**Status**: Complete ✅
