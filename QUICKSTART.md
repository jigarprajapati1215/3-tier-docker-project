# Quick Setup Guide

## 🚀 Start in 3 Simple Steps

### Step 1: Prerequisites Check
```bash
# Check if Docker is installed
docker --version
docker-compose --version
```

### Step 2: Navigate to Project
```bash
cd "3 tier demo"
```

### Step 3: Launch Everything
```bash
docker-compose up --build
```

---

## 📍 Access Application

Wait 15-20 seconds for services to start, then:

| Service  | URL | Port |
|----------|-----|------|
| Frontend | http://localhost:8080 | 8080 |
| Backend  | http://localhost:3000 | 3000 |
| Database | localhost | 3306 |

---

## ✅ Verify All Services Running

```bash
# Check running containers
docker-compose ps

# Should show 3 containers:
# - app_frontend_container
# - app_backend_container  
# - app_db_container
```

---

## 🧪 Test the Application

### Via Frontend UI
1. Go to http://localhost:8080
2. Enter name and email
3. Click "Login"
4. View dashboard with all users

### Via Backend API
```bash
# Create user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com"}'

# Get all users
curl http://localhost:3000/api/users

# Health check
curl http://localhost:3000/health
```

---

## 🛑 Stop Services

```bash
docker-compose down

# Remove all data
docker-compose down -v
```

---

## 📋 Project Structure

```
3 tier demo/
├── frontend/          ← Login & Dashboard UI
├── backend/           ← Node.js Express APIs
├── database/          ← MySQL Database
├── docker-compose.yml ← Stack Orchestration
└── README.md          ← Full Documentation
```

---

## 🔧 Default Credentials

| Component | User | Password |
|-----------|------|----------|
| MySQL | root | root |
| Database | app_db | - |

---

## 📊 Features

✅ Responsive Frontend (Mobile & Desktop)  
✅ RESTful Backend APIs  
✅ MySQL Database with Data Persistence  
✅ User Registration & Display  
✅ Input Validation  
✅ Error Handling  
✅ Docker Containerization  
✅ CORS Enabled  

---

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| Port 8080 in use | `netstat -ano \| findstr :8080` then kill process |
| MySQL connection error | Wait 20s for DB to be ready |
| CORS errors | Verify backend is running on 3000 |
| Blank dashboard | Refresh browser with Ctrl+F5 |

---

## 🔗 API Endpoints

```
POST   /api/users          → Create user
GET    /api/users          → Get all users
GET    /api/users/:id      → Get user by ID
GET    /health             → Health check
```

---

## 📝 Workflow

1. **Frontend** (index.html) → User submits form
2. **JavaScript** (auth.js) → Validates & sends to backend
3. **Backend** (server.js) → Validates & saves to database
4. **Database** (MySQL) → Stores user data
5. **Dashboard** (dashboard.html) → Displays all users

---

For detailed documentation, see README.md
