# 🚀 Quick Start Guide - Makazi Backend

## ⚡ 5-Minute Setup

### Windows Users

1. **Open Command Prompt/PowerShell in server folder**

   ```bash
   cd server
   ```

2. **Run setup script**

   ```bash
   setup.bat
   ```

3. **Edit .env file**
   - Open `server/.env`
   - Update `MONGODB_URI` with your MongoDB connection string
   - Update JWT secrets (or use defaults for dev)

4. **Start server**
   ```bash
   npm run dev
   ```

### Mac/Linux Users

1. **Navigate to server folder**

   ```bash
   cd server
   ```

2. **Make setup script executable**

   ```bash
   chmod +x setup.sh
   ```

3. **Run setup script**

   ```bash
   ./setup.sh
   ```

4. **Edit .env file**
   - Open `server/.env`
   - Update configuration

5. **Start server**
   ```bash
   npm run dev
   ```

---

## 🗄️ Database Setup (Choose One)

### Option 1: MongoDB Atlas (Cloud) - Recommended

1. Visit https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Copy connection string
5. In `.env`: `MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/makazi`
6. Whitelist your IP address in MongoDB Atlas

### Option 2: Local MongoDB (Windows)

```bash
# Install MongoDB Community: https://www.mongodb.com/try/download/community
# Start MongoDB:
mongod

# In .env:
MONGODB_URI=mongodb://localhost:27017/makazi
```

### Option 3: Local MongoDB (Mac)

```bash
# Install via Homebrew:
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB:
brew services start mongodb-community

# In .env:
MONGODB_URI=mongodb://localhost:27017/makazi
```

---

## 🔑 Generate JWT Secrets

**Option A: Use Node.js**

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Run twice and paste results into .env:

```env
ACCESS_TOKEN_SECRET=<paste_first_result>
REFRESH_TOKEN_SECRET=<paste_second_result>
```

**Option B: Use Online Generator**
Visit https://www.random.org/strings/ and generate two 64-character strings

---

## ✅ Verify Everything Works

### Test Backend (Terminal 1)

```bash
cd server
npm run dev
```

Expected:

```
✓ MongoDB Connected Successfully
✓ Server running on http://localhost:5000
```

### Test Frontend (Terminal 2)

```bash
cd client
npm run dev
```

Expected:

```
  ➜  Local:   http://localhost:5173/
```

### Test API Health

**In Browser or curl:**

```bash
curl http://localhost:5000/api/health
```

**Expected Response:**

```json
{
  "success": true,
  "message": "Makazi Backend is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

## 🧪 Test Authentication

### 1. Test Signup

```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "fullname": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123",
    "role": "landlord",
    "company": "My Properties"
  }'
```

### 2. Test Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Save the `accessToken` from response**

### 3. Test Protected Endpoint

```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer <your_accessToken>"
```

---

## 📱 Test in Frontend

### 1. Go to http://localhost:5173/signup.html

2. Click "Landlord"
3. Fill form:
   - Full Name: John Doe
   - Email: john@example.com
   - Password: password123
   - Confirm: password123
   - Company: My Properties
4. Click "Create Account"
5. Should redirect to landlord-dashboard.html

### 2. Go to http://localhost:5173/login.html

3. Enter same email/password
4. Should login and redirect to dashboard

---

## 🐛 Common Issues

| Issue                           | Solution                                                      |
| ------------------------------- | ------------------------------------------------------------- |
| `Cannot find module 'mongoose'` | Run `npm install` in server folder                            |
| `MONGODB_URI is not defined`    | Create `.env` file with valid MongoDB connection              |
| `Port 5000 already in use`      | Change PORT in `.env` or kill process: `lsof -i :5000`        |
| `CORS error when logging in`    | Update `FRONTEND_URL` in `.env` to match frontend address     |
| `Invalid token error`           | Clear localStorage: `localStorage.clear()` in browser console |
| `Account locked`                | Wait 2 hours or restart server (resets login attempts)        |

---

## 📦 Project Structure

```
server/
├── config/
│   └── db.js                 # MongoDB connection
├── middleware/
│   ├── auth.js               # JWT verification & role checks
│   └── validation.js         # Input validation
├── models/
│   └── User.js               # User schema & methods
├── controllers/
│   └── authController.js     # Auth logic
├── routes/
│   └── authRoutes.js         # Auth endpoints
├── utils/
│   ├── errorHandler.js       # Error handling
│   └── logger.js             # Logging utility
├── .env                      # Environment variables (create this)
├── server.js                 # Entry point
├── package.json              # Dependencies
└── setup.sh/setup.bat        # Auto setup scripts
```

---

## 🔐 Security Checklist

- ✅ Passwords hashed with bcryptjs (10 rounds)
- ✅ JWT tokens with secret keys
- ✅ Brute force protection (5 attempts → 2 hour lockout)
- ✅ Input validation on all endpoints
- ✅ CORS restricted to frontend URL
- ✅ Tokens never exposed in logs
- ✅ Environment variables for secrets
- ✅ Prepared for MongoDB injection prevention

---

## 🚀 Next Steps

1. **Add Email Verification**
   - Send verification link on signup
   - Verify before login allowed

2. **Add Password Reset**
   - Send reset link to email
   - Verify identity before reset

3. **Add Property Management**
   - Create Property model
   - Implement CRUD operations
   - Associate with landlord

4. **Add Tenant Features**
   - Lease management
   - Payment tracking
   - Maintenance requests

5. **Deploy to Production**
   - See BACKEND_SETUP.md deployment section
   - Use MongoDB Atlas for database
   - Deploy to Render.com or Heroku

---

## 📚 Resources

- [Express.js Docs](https://expressjs.com/)
- [Mongoose Docs](https://mongoosejs.com/)
- [JWT.io](https://jwt.io/)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [Render Deployment](https://render.com/)

---

**Questions?** Check BACKEND_SETUP.md for detailed information.

**Happy coding! 🎉**
