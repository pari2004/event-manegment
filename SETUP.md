# Setup Guide for Hostel Management App

## Quick Start with Docker (Recommended)

### Prerequisites
- Docker and Docker Compose installed
- Git

### Steps
1. **Clone and navigate to the project:**
   ```bash
   git clone <your-repo-url>
   cd hostel-management-app
   ```

2. **Set up environment variables:**
   ```bash
   # Backend
   cp backend/.env.example backend/.env
   
   # Frontend
   cp frontend/.env.example frontend/.env
   ```

3. **Start all services:**
   ```bash
   docker-compose up -d
   ```

4. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - MongoDB: localhost:27017

## Manual Setup (Alternative)

### Prerequisites
- Node.js 18+ 
- MongoDB (local or cloud)
- Git

### Backend Setup
1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start MongoDB** (if running locally):
   ```bash
   # Using MongoDB Community Edition
   mongod
   
   # Or using Docker
   docker run -d -p 27017:27017 --name mongodb mongo:7.0
   ```

5. **Start the backend server:**
   ```bash
   npm run dev
   ```

### Frontend Setup
1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the frontend server:**
   ```bash
   npm run dev
   ```

## Environment Configuration

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/hostel_management
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
```

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_APP_NAME=Hostel Management App
VITE_NODE_ENV=development
```

## Development Workflow

### Running Tests
```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test
```

### Code Linting
```bash
# Backend
cd backend && npm run lint

# Frontend
cd frontend && npm run lint
```

### Building for Production
```bash
# Backend
cd backend && npm run build

# Frontend
cd frontend && npm run build
```

## Troubleshooting

### Common Issues

1. **Port already in use:**
   ```bash
   # Kill process using port 3000 or 5000
   npx kill-port 3000
   npx kill-port 5000
   ```

2. **MongoDB connection issues:**
   - Ensure MongoDB is running
   - Check connection string in .env
   - Verify network connectivity

3. **Module not found errors:**
   ```bash
   # Clear node_modules and reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

4. **Docker issues:**
   ```bash
   # Rebuild containers
   docker-compose down
   docker-compose build --no-cache
   docker-compose up
   ```

## Next Steps

After successful setup:
1. Access the application at http://localhost:3000
2. Register a new account or use test credentials
3. Explore the different modules (Announcements, Events, etc.)
4. Check the API documentation at http://localhost:5000/api/docs (when implemented)

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the project documentation
3. Create an issue in the repository
