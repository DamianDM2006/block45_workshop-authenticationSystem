# Secure Authentication System

A full-stack authentication application built with React.js, Express.js, and MongoDB. Supports Admin and Customer user roles with secure password hashing using bcrypt.js and JWT-based authentication.

## Project Structure

```
secure-authentication-system/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Auth pages (SignUp, SignIn, Dashboard)
│   │   ├── api/           # API service layer
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── index.html         # HTML template
│   ├── vite.config.js     # Vite configuration
│   └── package.json       # Frontend dependencies
├── server/                # Express backend
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   ├── server.js          # Main server file
│   ├── .env               # Environment variables
│   └── package.json       # Backend dependencies
└── README.md              # This file
```

## Features

✅ **User Registration (SignUp)**

- Create accounts as Admin or Customer
- Email validation
- Password hashing with bcrypt.js
- Secure storage in MongoDB

✅ **User Login (SignIn)**

- Email and password verification
- JWT token generation
- Persistent session management

✅ **Role-Based Access**

- Admin and Customer roles
- Role-based welcome messages
- Protected routes

✅ **Security**

- Bcrypt.js password hashing (10 salt rounds)
- JWT token-based authentication
- Protected API endpoints
- CORS enabled

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:

```bash
cd server
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment variables in `.env`:

```env
MONGODB_URI=mongodb://localhost:27017/secure-auth-db
JWT_SECRET=your_jwt_secret_key_here_change_in_production
PORT=5000
NODE_ENV=development
```

4. Start the backend server:

```bash
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:

```bash
cd client
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication Routes

**POST /api/auth/signup**

- Register a new user
- Body: `{ email, password, role }`
- Response: `{ token, user }`

**POST /api/auth/signin**

- Login user
- Body: `{ email, password }`
- Response: `{ token, user }`

**GET /api/auth/me** (Protected)

- Get current user information
- Headers: `Authorization: Bearer <token>`
- Response: User object

## Technologies Used

### Frontend

- **React.js** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Vite** - Build tool

### Backend

- **Express.js** - Web framework
- **Mongoose** - MongoDB ODM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT generation
- **cors** - Cross-origin support

### Database

- **MongoDB** - NoSQL database

## User Roles

### Admin

- Full access to all system features
- Designated during registration
- Receives "Welcome Admin" message

### Customer

- Standard user access
- Default role during registration
- Receives "Welcome Customer" message

## Security Features

1. **Password Hashing**
   - Bcrypt.js with 10 salt rounds
   - Passwords hashed before storage
   - Never stored in plain text

2. **JWT Authentication**
   - Token generation on login
   - 24-hour token expiration
   - Token validation on protected routes

3. **Data Validation**
   - Email format validation
   - Password length validation (min 6 characters)
   - Role validation (admin/customer only)

4. **CORS Protection**
   - Configured for localhost development
   - Can be adjusted for production

## Usage

1. **Create an Account**
   - Navigate to Sign Up page
   - Enter email and password
   - Select role (Admin or Customer)
   - Click Sign Up

2. **Login**
   - Navigate to Sign In page
   - Enter your email and password
   - Click Sign In

3. **Dashboard**
   - View your profile information
   - See role-based welcome message
   - Click Logout to sign out

## Environment Variables

Create a `.env` file in the server directory:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/secure-auth-db

# JWT Secret (change this in production)
JWT_SECRET=your_jwt_secret_key_here_change_in_production

# Server Configuration
PORT=5000
NODE_ENV=development
```

## Running the Application

### Terminal 1 - Backend

```bash
cd server
npm run dev
```

### Terminal 2 - Frontend

```bash
cd client
npm run dev
```

Then open browser to `http://localhost:3000`

## Error Handling

The application provides meaningful error messages for:

- Invalid email format
- Password too short
- User already exists
- Invalid credentials
- User not found
- Server errors

## Future Enhancements

- Email verification
- Password reset functionality
- Two-factor authentication
- OAuth integration (Google, GitHub)
- User profile management
- Admin dashboard
- User activity logging
- Rate limiting
- Input sanitization

## Troubleshooting

**MongoDB connection error:**

- Ensure MongoDB is running
- Check MONGODB_URI in .env file
- Verify MongoDB credentials

**Port already in use:**

- Change PORT in .env (backend)
- Change port in vite.config.js (frontend)

**CORS errors:**

- Ensure backend is running on http://localhost:5000
- Frontend is on http://localhost:3000
- Check CORS configuration in server.js

## License

MIT License

## Support

For issues or questions, please create an issue in the project repository.
