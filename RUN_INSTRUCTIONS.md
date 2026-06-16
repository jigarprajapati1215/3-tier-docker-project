# 🚀 STEP-BY-STEP RUN INSTRUCTIONS

## Prerequisites Check

### Windows System
Ensure you have installed:
- ✅ Docker Desktop for Windows
- ✅ Docker Compose (included with Docker Desktop)
- ✅ Administrative privileges for Docker

### Verify Installation
Open PowerShell and run:
```powershell
docker --version
docker-compose --version
```

Expected output:
```
Docker version 24.x.x, build xxxxx
Docker Compose version 2.x.x, build xxxxx
```

---

## Method 1: Using Docker Compose (Recommended) ⭐

### Step 1: Navigate to Project
```powershell
cd "C:\Users\JIGAR\Desktop\3 tier demo"
```

### Step 2: Start All Services
```powershell
docker-compose up --build
```

**Expected Console Output:**
```
Creating network "3-tier-demo_app_network" with driver "bridge"
Creating volume "3-tier-demo_mysql_data" with local driver
Building mysql
...
Building backend
...
Building frontend
...
Starting app_db_container...
Starting app_backend_container...
Starting app_frontend_container...
```

### Step 3: Wait for Services to Initialize
⏳ **Wait 15-20 seconds** for all services to be ready

Look for these signs:
```
backend        | Server running on port 3000
frontend       | Starting up http-server
mysql          | ready for connections
```

### Step 4: Access the Application

Open your browser and navigate to:

| Service | URL |
|---------|-----|
| **Frontend** | http://localhost:8080 |
| **Backend API** | http://localhost:3000/api/users |
| **Health Check** | http://localhost:3000/health |

### Step 5: Test the Application

#### Via Frontend UI
1. Open http://localhost:8080
2. Fill in the form:
   - Name: `John Doe`
   - Email: `john@example.com`
3. Click **Login** button
4. See the dashboard with registered users

#### Via Terminal (Verify Backend)
Open a new PowerShell window:
```powershell
# Get all users
curl http://localhost:3000/api/users

# Create a new user
curl -X POST http://localhost:3000/api/users `
  -Headers @{"Content-Type"="application/json"} `
  -Body '{"name":"Alice","email":"alice@example.com"}'

# Health check
curl http://localhost:3000/health
```

### Step 6: View Logs (Optional)
```powershell
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f mysql
docker-compose logs -f frontend
```

### Step 7: Stop Services
```powershell
# Stop without removing containers
docker-compose stop

# Stop and remove containers
docker-compose down

# Stop, remove containers, and delete volumes
docker-compose down -v
```

---

## Method 2: Manual Local Setup

### Prerequisites
- Node.js 18+ installed
- MySQL 8.0+ installed and running
- Python or Node.js http-server

### Step 1: Create Database

#### Option A: Using MySQL Command Line
```powershell
mysql -u root -p < "C:\Users\JIGAR\Desktop\3 tier demo\database\init.sql"
# When prompted, enter your MySQL password
```

#### Option B: Using MySQL GUI
1. Open MySQL Workbench
2. Create new query tab
3. Copy contents of `database/init.sql`
4. Execute the query

### Step 2: Start Backend

```powershell
cd "C:\Users\JIGAR\Desktop\3 tier demo\backend"

# Install dependencies
npm install

# Start server
npm start
```

**Expected Output:**
```
Server running on port 3000
Environment: development
```

### Step 3: Start Frontend

Open a new PowerShell window:
```powershell
cd "C:\Users\JIGAR\Desktop\3 tier demo\frontend"

# Option 1: Using Python (built-in)
python -m http.server 8080

# Option 2: Using Node.js http-server
npx http-server . -p 8080 --cors
```

**Expected Output:**
```
Starting up http-server, serving .
Hit CTRL-C to stop the server
http://127.0.0.1:8080
```

### Step 4: Access Application
- Frontend: http://localhost:8080
- Backend: http://localhost:3000

---

## Verification Checklist ✅

- [ ] Docker containers are running: `docker-compose ps`
- [ ] Frontend loads: http://localhost:8080
- [ ] Backend health check passes: http://localhost:3000/health
- [ ] Can create user via frontend
- [ ] Dashboard displays users
- [ ] Database persists data

---

## Common Scenarios

### Scenario 1: Adding a New User

**Frontend Method:**
1. Go to http://localhost:8080
2. Enter details and click Login
3. Redirects to dashboard showing all users

**API Method:**
```powershell
$body = @{
    name = "Test User"
    email = "test@example.com"
} | ConvertTo-Json

curl -X POST http://localhost:3000/api/users `
  -Headers @{"Content-Type"="application/json"} `
  -Body $body
```

### Scenario 2: Viewing All Users

**Frontend Method:**
1. Login and go to dashboard
2. Click "Refresh Users" button

**API Method:**
```powershell
curl http://localhost:3000/api/users | ConvertFrom-Json | ConvertTo-Json -Depth 2
```

### Scenario 3: Checking Database Directly

```powershell
# Access MySQL container
docker-compose exec mysql mysql -u root -proot app_db

# Inside MySQL prompt
mysql> SELECT * FROM users;
mysql> EXIT;
```

---

## Troubleshooting Guide

### Problem: "Address already in use"

**Error:**
```
Error: listen EADDRINUSE :::3000
```

**Solution:**
```powershell
# Find process using port
netstat -ano | findstr :3000

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F
```

### Problem: "Connection Refused" to Database

**Error:**
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```

**Solution:**
```powershell
# If using Docker
docker-compose exec mysql mysql -u root -proot

# If using local MySQL
# Ensure MySQL service is running
Get-Service MySQL80  # or MySQL57, depending on version
```

### Problem: "Cannot GET /" on Frontend

**Solution:**
```powershell
# Verify you're in the frontend directory
cd "C:\Users\JIGAR\Desktop\3 tier demo\frontend"

# Check files exist
ls *.html

# Restart the server
# (Ctrl+C to stop, then restart)
```

### Problem: CORS Error in Browser Console

**Error:**
```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution:**
1. Verify backend is running on port 3000
2. Check `docker-compose.yml` for correct container links
3. Ensure CORS is enabled in Express (it is by default)

### Problem: Frontend shows "No Users"

**Solution:**
1. Refresh page (Ctrl+F5)
2. Create a new user first
3. Check browser console for errors (F12)
4. Verify backend is running: `curl http://localhost:3000/health`

---

## Performance Tips

### Speed Up Startup
```powershell
# On second run, skip rebuild
docker-compose up  # without --build
```

### Monitor Performance
```powershell
# Check container resource usage
docker stats

# View detailed logs
docker-compose logs --tail=50 backend
```

### Database Performance
```powershell
# Access MySQL and check indexes
docker-compose exec mysql mysql -u root -proot app_db
mysql> SHOW INDEXES FROM users;
```

---

## Security Notes

⚠️ **Development Only** - For production:
- [ ] Change MySQL root password
- [ ] Use environment-specific .env files
- [ ] Enable SSL/TLS on frontend and backend
- [ ] Implement JWT authentication
- [ ] Add rate limiting
- [ ] Use secrets management (AWS Secrets, HashiCorp Vault)

---

## Useful Commands Reference

```powershell
# Container Management
docker-compose up -d              # Start in background
docker-compose down               # Stop and remove
docker-compose ps                 # List containers
docker-compose logs -f            # View logs

# Database
docker-compose exec mysql mysql -u root -proot app_db
mysql> SELECT * FROM users;
mysql> DESC users;

# Backend Shell
docker-compose exec backend sh
npm list                          # Check dependencies
```

---

## Next Steps

After successful run:

1. 📖 Read full documentation: `README.md`
2. 📊 Explore architecture: `ARCHITECTURE.md`
3. 🧪 Test API endpoints
4. 🎨 Modify frontend styling
5. ⚙️ Customize backend logic
6. 🚀 Deploy to cloud platform

---

## Support

If you encounter issues:

1. Check **QUICKSTART.md** for quick troubleshooting
2. Review **README.md** for detailed documentation
3. Verify all containers running: `docker-compose ps`
4. Check logs: `docker-compose logs`
5. Restart services: `docker-compose restart`

---

**Ready to go? Run this now:**
```powershell
cd "C:\Users\JIGAR\Desktop\3 tier demo"
docker-compose up --build
```

Then open: http://localhost:8080 ✨

---

**Last Updated**: June 16, 2024  
**Version**: 1.0.0
