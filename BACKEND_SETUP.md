# Makazi Property Management Platform - Backend Setup Guide

## 🔒 Security Features Implemented

✅ **Password Security**

- Bcryptjs hashing (10 salt rounds)
- Minimum 6 characters validation
- Password confirmation validation

✅ **JWT Authentication**

- Access tokens (24-hour expiry)
- Refresh tokens (30-day expiry)
- Automatic token refresh on 401 responses

✅ **Brute Force Protection**

- Login attempt tracking
- Account lockout after 5 failed attempts
- 2-hour lockout window

✅ **Input Validation**

- Email format validation
- Full name length constraints
- Role-based field validation
- Company name required for landlords

✅ **CORS Protection**

- Configurable frontend URL whitelist
- Credential support for secure cookies

✅ **Environment Variables**

- Sensitive keys stored in .env
- Development/Production configurations

---

## 📋 Prerequisites

- **Node.js** v16+ (https://nodejs.org)
- **MongoDB** Local or Cloud (MongoDB Atlas)
- **npm** package manager

---

## 🚀 Backend Setup (Server)

### 1. Install Dependencies

Navigate to the server directory:

```bash
cd server
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the `server` folder (template provided in `.env.example`):

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/makazi
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/makazi

# JWT Secrets (Generate strong secrets - min 32 characters)
ACCESS_TOKEN_SECRET=your_very_secure_access_token_secret_key_min_32_characters
REFRESH_TOKEN_SECRET=your_very_secure_refresh_token_secret_key_min_32_characters

# Server Config
PORT=5000
NODE_ENV=development

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

**Generate Strong Secrets:**

```bash
# In Node.js terminal:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 3. Database Setup

#### Option A: MongoDB Atlas (Recommended for Production)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/dbname`
5. Update `MONGODB_URI` in `.env`

#### Option B: Local MongoDB

```bash
# Install MongoDB Community Edition
# For Windows: Download from https://www.mongodb.com/try/download/community

# Start MongoDB service
mongod

# Connect to local database (automatic with MONGODB_URI=mongodb://localhost:27017/makazi)
```

### 4. Start Backend Server

```bash
# Development with auto-reload
npm run dev

# OR Production
npm start
```

Expected output:

```
✓ MongoDB Connected Successfully
✓ Server running on http://localhost:5000
✓ Environment: development
```

---

## 🎨 Frontend Setup (React Client)

### 1. Install Dependencies

```bash
cd client
npm install
```

### 2. Configure API URL

Create `.env` file in `client` folder:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 3. Install API Client Libraries

```bash
npm install axios
```

### 4. Start Frontend Dev Server

```bash
npm run dev
```

Frontend will run at http://localhost:5173

---

## 📡 API Endpoints

### Authentication Routes

#### POST `/api/auth/signup`

Register a new user

**Request:**

```json
{
  "fullname": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123",
  "role": "landlord",
  "company": "Property Management Co"
}
```

**Response (201):**

```json
{
  "success": true,
  "message": "Account created successfully",
  "user": {
    "id": "user_id",
    "fullname": "John Doe",
    "email": "john@example.com",
    "role": "landlord",
    "company": "Property Management Co"
  },
  "tokens": {
    "accessToken": "jwt_token...",
    "refreshToken": "jwt_refresh_token..."
  }
}
```

#### POST `/api/auth/login`

Login existing user

**Request:**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Logged in successfully",
  "user": {
    "id": "user_id",
    "fullname": "John Doe",
    "email": "john@example.com",
    "role": "landlord"
  },
  "tokens": {
    "accessToken": "jwt_token...",
    "refreshToken": "jwt_refresh_token..."
  }
}
```

#### POST `/api/auth/refresh-token`

Get new access token using refresh token

**Request:**

```json
{
  "refreshToken": "jwt_refresh_token..."
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "tokens": {
    "accessToken": "new_jwt_token..."
  }
}
```

#### GET `/api/auth/profile`

Get current user profile (Protected)

**Headers:**

```
Authorization: Bearer <accessToken>
```

**Response (200):**

```json
{
  "success": true,
  "user": {
    "id": "user_id",
    "fullname": "John Doe",
    "email": "john@example.com",
    "role": "landlord",
    "company": "Property Management Co",
    "lastLogin": "2024-01-15T10:30:00Z"
  }
}
```

#### POST `/api/auth/logout`

Logout user (Protected)

**Headers:**

```
Authorization: Bearer <accessToken>
```

**Response (200):**

```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

## 🔑 How Authentication Works

### Login Flow

1. User enters email/password
2. Frontend sends POST to `/api/auth/login`
3. Backend validates credentials
4. Password verified using bcryptjs
5. JWT tokens generated and returned
6. Frontend stores tokens in localStorage
7. User redirected to dashboard

### Token Storage & Refresh

- **Access Token**: Stored in `localStorage` (24-hour expiry)
- **Refresh Token**: Stored in `localStorage` (30-day expiry)
- **Automatic Refresh**: When access token expires, refresh token is used to get new access token
- **Fallback**: If refresh fails, user redirected to login

### Protected Endpoints

All dashboard/admin endpoints require:

```javascript
Authorization: Bearer <accessToken>
```

---

## ⚙️ Environment Configuration

### Development Environment

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/makazi
FRONTEND_URL=http://localhost:5173
```

### Production Environment

```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/makazi
FRONTEND_URL=https://yourdomain.com
ACCESS_TOKEN_SECRET=<strong_random_secret>
REFRESH_TOKEN_SECRET=<strong_random_secret>
```

---

## 🧪 Testing Endpoints

### Using cURL

**Signup:**

```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "fullname":"John Doe",
    "email":"john@example.com",
    "password":"password123",
    "confirmPassword":"password123",
    "role":"tenant"
  }'
```

**Login:**

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email":"john@example.com",
    "password":"password123"
  }'
```

**Get Profile (with token):**

```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer <your_access_token>"
```

### Using Postman

1. Import endpoints into Postman
2. Set `{{BASE_URL}}` = http://localhost:5000/api
3. Create login request, extract token
4. Set `{{token}}` variable to access token
5. Use in protected requests

---

## 🐛 Troubleshooting

### MongoDB Connection Error

**Error:** `MongooseError: Cannot connect to MongoDB`

**Solution:**

- Check MongoDB is running: `mongod`
- Verify connection string in `.env`
- Check network access (MongoDB Atlas)
- Verify credentials are correct

### CORS Error

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**

- Update `FRONTEND_URL` in `.env` to match frontend URL
- Restart server
- Clear browser cache and localStorage

### Port Already in Use

**Error:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solution:**

```bash
# Find process using port 5000
lsof -i :5000

# Kill process
kill -9 <PID>

# OR use different port
PORT=5001 npm run dev
```

### Invalid Token Error

**Error:** `Invalid token` or `Token has expired`

**Solution:**

- Token might be malformed (check localStorage)
- Token might be expired (use refresh endpoint)
- Check JWT secret matches in .env

---

## 📦 Deployment

### Deploy to Render.com (Free)

1. **Prepare repository:**

   ```bash
   git add .
   git commit -m "Backend ready for deployment"
   git push origin main
   ```

2. **Create Render account** at https://render.com

3. **Create New Web Service:**
   - Connect GitHub repository
   - Environment: Node
   - Build command: `cd server && npm install`
   - Start command: `cd server && npm start`

4. **Add Environment Variables:**
   - Go to Settings → Environment
   - Add all variables from `.env`
   - Add strong JWT secrets

5. **Deploy:**
   - Render will auto-deploy on git push

6. **Update Frontend:**
   ```env
   REACT_APP_API_URL=https://your-render-url/api
   ```

### Deploy to Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create makazi-backend

# Add MongoDB Atlas URI
heroku config:set MONGODB_URI=mongodb+srv://...

# Add JWT secrets
heroku config:set ACCESS_TOKEN_SECRET=...
heroku config:set REFRESH_TOKEN_SECRET=...

# Deploy
git push heroku main
```

---

## 📝 Notes

- **Passwords** are never logged or exposed in responses
- **Tokens** are signed with secret keys that should never be exposed
- **CORS** is configured to only accept requests from whitelisted frontend URL
- **Database** queries are parameterized to prevent injection attacks
- **Brute force** protection prevents account takeover attempts

---

## ✅ Checklist Before Going Live

- [ ] MongoDB Atlas cluster created with strong password
- [ ] JWT secrets generated and stored securely
- [ ] CORS whitelist updated with production domain
- [ ] Environment set to "production"
- [ ] All sensitive data removed from code
- [ ] HTTPS enabled on production domain
- [ ] Database backups configured
- [ ] Email verification system implemented
- [ ] Rate limiting added to auth endpoints
- [ ] Logging and monitoring setup

---

For questions or issues, check the error logs or contact support.
