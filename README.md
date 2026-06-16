# 3-Tier Web Application Demo

A complete production-ready 3-tier web application demonstrating frontend, backend, and database integration using modern web technologies.

## 📋 Project Overview

This application showcases a complete 3-tier architecture:
- **Tier 1 (Frontend)**: HTML, CSS, JavaScript with responsive UI
- **Tier 2 (Backend)**: Node.js Express REST APIs
- **Tier 3 (Database)**: MySQL database with data persistence

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (Tier 1)                         │
│              HTML | CSS | JavaScript                         │
│         Login Page + Dashboard                               │
│              Port: 8080 / localhost                           │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTP/AJAX
                         ↓
┌─────────────────────────────────────────────────────────────┐
│                  Backend (Tier 2)                            │
│            Node.js + Express REST APIs                       │
│    ✓ POST /api/users (Create)                                │
│    ✓ GET /api/users (Read)                                   │
│              Port: 3000 / localhost                           │
└────────────────────────┬────────────────────────────────────┘
                         │ MySQL Protocol
                         ↓
┌─────────────────────────────────────────────────────────────┐
│                 Database (Tier 3)                            │
│                  MySQL 8.0                                   │
│            Database: app_db                                  │
│          Table: users (id, name, email, created_at)          │
│              Port: 3306 / localhost                           │
└─────────────────────────────────────────────────────────────┘
```

## 📁 Project Structure

```
3-tier-demo/
├── frontend/                    # Tier 1 - Frontend
│   ├── index.html              # Login page
│   ├── dashboard.html          # Dashboard page
│   ├── styles.css              # Global styles
│   ├── auth.js                 # Authentication logic
│   ├── dashboard.js            # Dashboard logic
│   ├── Dockerfile              # Frontend container
│   └── .dockerignore           # Docker ignore file
│
├── backend/                     # Tier 2 - Backend
│   ├── server.js               # Express server entry point
│   ├── package.json            # Node dependencies
│   ├── .env                    # Environment variables
│   ├── config/
│   │   └── database.js         # MySQL connection pool
│   ├── models/
│   │   └── User.js             # User data model
│   ├── controllers/
│   │   └── userController.js   # API endpoint logic
│   ├── routes/
│   │   └── userRoutes.js       # API routes
│   ├── Dockerfile              # Backend container
│   └── .dockerignore           # Docker ignore file
│
├── database/                    # Tier 3 - Database
│   ├── init.sql                # Database initialization script
│   └── Dockerfile              # MySQL container
│
├── docker-compose.yml          # Complete stack orchestration
└── README.md                   # Documentation (this file)
```

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose installed
- OR Node.js 18+ & MySQL 8.0+ (for local development)

### Option 1: Using Docker Compose (Recommended)

1. **Clone/Navigate to the project directory**
```bash
cd "3 tier demo"
```

2. **Build and start all services**
```bash
docker-compose up --build
```

3. **Access the application**
   - **Frontend**: http://localhost:8080
   - **Backend**: http://localhost:3000
   - **Database**: localhost:3306

4. **Stop the application**
```bash
docker-compose down
```

### Option 2: Local Development Setup

#### Step 1: Start MySQL Database
```bash
# Windows
# Ensure MySQL is installed and running
mysql -u root -p < database/init.sql

# Or using Docker just for database
docker run --name app_db -e MYSQL_ROOT_PASSWORD=root -e MYSQL_DATABASE=app_db -p 3306:3306 mysql:8.0
```

#### Step 2: Start Backend
```bash
cd backend
npm install
npm start
# Backend runs on http://localhost:3000
```

#### Step 3: Start Frontend
```bash
cd frontend
# Using Python's built-in server
python -m http.server 8080

# Or using Node's http-server
npx http-server . -p 8080 --cors
```

## 💻 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Endpoints

#### 1. Create User
```
POST /api/users
Content-Type: application/json

Request Body:
{
  "name": "John Doe",
  "email": "john@example.com"
}

Response (201):
{
  "success": true,
  "message": "User created successfully",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2024-06-16T10:30:00.000Z"
  }
}
```

#### 2. Get All Users
```
GET /api/users

Response (200):
{
  "success": true,
  "message": "Users fetched successfully",
  "users": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "created_at": "2024-06-16T10:30:00.000Z"
    },
    {
      "id": 2,
      "name": "Jane Smith",
      "email": "jane@example.com",
      "created_at": "2024-06-16T10:35:00.000Z"
    }
  ]
}
```

#### 3. Get User by ID
```
GET /api/users/:id

Response (200):
{
  "success": true,
  "message": "User fetched successfully",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2024-06-16T10:30:00.000Z"
  }
}
```

### Health Check
```
GET http://localhost:3000/health

Response:
{
  "status": "Backend is running",
  "timestamp": "2024-06-16T10:30:00.000Z"
}
```

## 🔐 Features

### Frontend
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Form validation (name, email format)
- ✅ User authentication with localStorage
- ✅ Dashboard with user list display
- ✅ Real-time data fetching
- ✅ User-friendly error messages
- ✅ XSS protection (HTML escaping)
- ✅ Modern UI with gradient styling

### Backend
- ✅ RESTful API endpoints
- ✅ Input validation
- ✅ Error handling
- ✅ CORS enabled
- ✅ Connection pooling
- ✅ Health check endpoint
- ✅ Structured response format

### Database
- ✅ Persistent data storage
- ✅ Unique email constraint
- ✅ Indexed queries
- ✅ Automatic timestamps
- ✅ UTF-8 support

## 🛠️ Docker Commands

### Build Services
```bash
docker-compose build
```

### Start Services
```bash
docker-compose up -d
```

### Stop Services
```bash
docker-compose down
```

### View Logs
```bash
docker-compose logs -f backend
docker-compose logs -f mysql
docker-compose logs -f frontend
```

### Access Database Shell
```bash
docker-compose exec mysql mysql -u root -proot app_db
```

### Access Backend Shell
```bash
docker-compose exec backend sh
```

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_created_at (created_at)
);
```

## 🔧 Environment Variables

### Backend (.env)
```
DB_HOST=mysql
DB_USER=root
DB_PASSWORD=root
DB_NAME=app_db
DB_PORT=3306
NODE_ENV=development
PORT=3000
```

### Docker Compose
- Frontend Port: `8080`
- Backend Port: `3000`
- Database Port: `3306`

## 🧪 Testing

### Using cURL
```bash
# Create user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com"}'

# Get all users
curl http://localhost:3000/api/users

# Get single user
curl http://localhost:3000/api/users/1

# Health check
curl http://localhost:3000/health
```

### Using Postman
1. Import the API endpoints listed above
2. Test with various inputs
3. Verify responses and status codes

## 📝 Usage Walkthrough

1. **Open Frontend**: http://localhost:8080
2. **Register User**: Enter name and email, click Login
3. **View Dashboard**: See your profile and all registered users
4. **Refresh Users**: Click "Refresh Users" to reload data
5. **Logout**: Click "Logout" to return to login page

## 🐛 Troubleshooting

### Connection Refused
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```
**Solution**: Ensure MySQL service is running and accessible

### Port Already in Use
```
Error: listen EADDRINUSE :::3000
```
**Solution**: Change port in .env or stop conflicting service
```bash
# Find process using port
netstat -ano | findstr :3000
# Kill process
taskkill /PID <PID> /F
```

### CORS Errors
**Solution**: CORS is enabled in backend. Verify:
- Backend is running on correct port
- Frontend URL matches allowed origins

### Database Connection Issues
```bash
# Test MySQL connection
docker-compose exec mysql mysql -u root -proot -h mysql
```

## 📦 Dependencies

### Frontend
- No external dependencies (vanilla JavaScript)

### Backend
- `express`: Web framework
- `cors`: Cross-Origin Resource Sharing
- `mysql2`: MySQL client
- `dotenv`: Environment variables
- `body-parser`: Request body parsing

### Database
- MySQL 8.0

## 🚢 Production Deployment

For production deployment:

1. **Environment Variables**: Update .env with production values
2. **Database**: Use managed MySQL service
3. **SSL/TLS**: Configure HTTPS
4. **Authentication**: Implement JWT tokens
5. **Rate Limiting**: Add API rate limiting
6. **Logging**: Implement comprehensive logging
7. **Monitoring**: Set up health checks and monitoring

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Docker Documentation](https://docs.docker.com)
- [RESTful API Best Practices](https://restfulapi.net)

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Created as a demonstration of 3-tier architecture principles.

---

**Last Updated**: June 16, 2024  
**Version**: 1.0.0
