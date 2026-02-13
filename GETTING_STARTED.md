# Secure Authentication System - Getting Started Guide

## Quick Start

### 1. Install Dependencies

**Backend:**

```bash
cd server
npm install
```

**Frontend:**

```bash
cd client
npm install
```

### 2. Setup MongoDB

Option A: Local MongoDB

- Install MongoDB on your machine
- Start MongoDB service
- Set MONGODB_URI in server/.env to: `mongodb://localhost:27017/secure-auth-db`

Option B: MongoDB Atlas (Cloud)

- Create account at https://www.mongodb.com/cloud/atlas
- Create a cluster
- Get connection string
- Set MONGODB_URI in server/.env

### 3. Configure Environment Variables

Create `server/.env`:

```env
MONGODB_URI=mongodb://localhost:27017/secure-auth-db
JWT_SECRET=your_jwt_secret_key_here_change_in_production
PORT=5000
NODE_ENV=development
```

### 4. Run the Application

**Terminal 1 - Backend:**

```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**

```bash
cd client
npm run dev
```

**Visit:** http://localhost:3000

## Testing the Application

### Register a New User

1. Go to Sign Up page
2. Enter email: `admin@test.com`
3. Enter password: `password123`
4. Select role: `Admin`
5. Click Sign Up

### Login

1. Go to Sign In page
2. Enter email: `admin@test.com`
3. Enter password: `password123`
4. Click Sign In

### Dashboard

- View welcome message based on role
- See user information
- Click Logout to sign out

## Docker Setup (Optional)

Run with Docker Compose:

```bash
docker-compose up
```

This will start:

- MongoDB on port 27017
- Backend on port 5000

Frontend still needs to run locally:

```bash
cd client
npm run dev
```

## Project Structure Overview

```
server/
├── models/User.js          - User schema and methods
├── routes/auth.js          - Authentication endpoints
├── middleware/auth.js      - JWT verification middleware
├── server.js               - Express server setup
└── .env                    - Environment configuration

client/
├── src/pages/
│   ├── SignUp.jsx         - Registration page
│   ├── SignIn.jsx         - Login page
│   └── Dashboard.jsx      - User dashboard
├── src/api/auth.js        - API service layer
├── App.jsx                - Main app component
└── vite.config.js         - Vite configuration
```

## Key Features Explained

### Password Security

- Passwords hashed with bcrypt.js (10 rounds)
- Never stored in plain text
- Compared during login for verification

### JWT Authentication

- Token generated after successful login
- Stored in localStorage
- Sent with each request to protected endpoints
- Expires after 24 hours

### Role Management

- Users assigned Admin or Customer role during signup
- Stored in database
- Used for personalized welcome messages

## Common Issues & Solutions

**MongoDB Connection Failed**

- Check MongoDB is running
- Verify connection string in .env
- Ensure network access (if using MongoDB Atlas)

**Port Already in Use**

- Backend: Change PORT in server/.env
- Frontend: Change port in client/vite.config.js

**CORS Errors**

- Ensure backend running on http://localhost:5000
- Frontend running on http://localhost:3000
- Backend has CORS middleware configured

**Token Invalid/Expired**

- Login again to get new token
- Token expires after 24 hours
- Clear localStorage if needed

## Next Steps

- Explore the code structure
- Understand JWT authentication flow
- Test different user roles
- Try Docker setup
- Implement additional features

Happy coding!
