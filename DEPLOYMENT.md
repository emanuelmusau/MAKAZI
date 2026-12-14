# MAKAZI Production Deployment Guide

## makazi.app (Render + Vercel)

**Status:** Ready for production deployment

---

## Step 1: MongoDB Atlas Setup (5 minutes)

### 1a. Create MongoDB Atlas Account

- Go to https://www.mongodb.com/cloud/atlas
- Sign up or log in
- Create a new organization

### 1b. Create Cluster

1. Click "Create" → Select "M0 Free" tier
2. Choose Cloud Provider: AWS
3. Choose Region: closest to your users
4. Cluster Name: `makazi-prod`
5. Click "Create Cluster"

### 1c. Create Database User

1. Go to "Database Access" (left sidebar)
2. Click "Add New Database User"
3. Username: `makaziapp`
4. Password: Generate strong password (copy this!)
5. Database User Privileges: "Read and write to any database"
6. Click "Add User"

### 1d. Get Connection String

1. Click "Databases" → your cluster
2. Click "Connect" → "Drivers"
3. Select "Node.js" and copy the connection string
4. Replace `<password>` with your database user password
5. Replace `<database>` with `makazi`
6. **Copy the full URI** (looks like: `mongodb+srv://makaziapp:password@cluster.mongodb.net/makazi`)

Save this - you'll need it for Render!

---

## Step 2: Deploy Backend to Render (10 minutes)

### 2a. Connect Your GitHub Repo

1. Go to https://render.com
2. Log in or create account
3. Click "New +" → "Web Service"
4. Select "GitHub" and connect your account
5. Find and select `MAKAZI` repository
6. Click "Connect"

### 2b. Configure Backend Deployment

**Name:** `makazi-api`
**Environment:** `Node`
**Build Command:** `npm install`
**Start Command:** `npm start`
**Region:** `Singapore` (or your region)

### 2c. Set Environment Variables

Click "Advanced" and add these:

```
NODE_ENV = production
PORT = 5000
MONGODB_URI = mongodb+srv://makaziapp:PASSWORD@cluster.mongodb.net/makazi
ACCESS_TOKEN_SECRET = (generate random 32+ char string)
REFRESH_TOKEN_SECRET = (generate random 32+ char string)
FRONTEND_URL = https://makazi.app
```

**🔑 Generate Random Secrets:**
Use this to generate secure keys:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 2d. Deploy

1. Click "Create Web Service"
2. Wait for build to complete (2-3 minutes)
3. Your backend URL will be: `https://makazi-api.onrender.com`
4. **Save this URL!**

### 2e. Verify Deployment

Test the health endpoint:

```bash
curl https://makazi-api.onrender.com/api/health
```

Expected response:

```json
{
  "success": true,
  "message": "Makazi Backend is running",
  "timestamp": "2026-08-16T..."
}
```

---

## Step 3: Deploy Frontend to Vercel (5 minutes)

### 3a. Connect GitHub to Vercel

1. Go to https://vercel.com
2. Log in or create account
3. Click "Add New..." → "Project"
4. Import your GitHub repository (MAKAZI)
5. Select `client` as the root directory

### 3b. Configure Frontend Build

**Framework:** Vite
**Build Command:** `npm run build`
**Output Directory:** `dist`
**Environment Variables:** None needed (API URL is in the code)

### 3c. Deploy

1. Click "Deploy"
2. Wait for deployment (1-2 minutes)
3. Your frontend URL will be: `https://makazi-vercel.app` (or similar)
4. **Test it loads!**

---

## Step 4: Update API URLs

Update these files with your Render backend URL:

### 4a. Update auth.js

Replace line 10 in `auth.js`:

```javascript
: "https://makazi-api.onrender.com/api"  // Update with your Render URL
```

### 4b. Update dashboard.js

Replace line 10 in `dashboard.js`:

```javascript
: "https://makazi-api.onrender.com/api"  // Update with your Render URL
```

### 4c. Update server/.env (for local testing)

```env
MONGODB_URI=mongodb+srv://makaziapp:PASSWORD@cluster.mongodb.net/makazi
ACCESS_TOKEN_SECRET=your_32_char_secret_key_here
REFRESH_TOKEN_SECRET=your_32_char_secret_key_here
FRONTEND_URL=https://makazi.app
PORT=5000
NODE_ENV=production
```

Then push these changes to GitHub. Vercel will auto-redeploy!

---

## Step 5: Configure Custom Domain (makazi.app)

### 5a. Point Domain to Vercel (Frontend)

1. **In Vercel:**
   - Go to Project Settings → Domains
   - Add domain: `makazi.app`
   - Add: `www.makazi.app`
   - Vercel will show you nameservers

2. **In Domain Registrar (GoDaddy, Namecheap, etc.):**
   - Go to DNS settings
   - Update nameservers to Vercel's:
     ```
     ns1.vercel.com
     ns2.vercel.com
     ```
   - Wait 24-48 hours for DNS propagation

### 5b. Configure API Subdomain (Optional but Recommended)

For professional setup, use `api.makazi.app`:

**In Render:**

1. Go to your web service settings
2. Click "Custom Domain"
3. Add: `api.makazi.app`
4. Copy the CNAME value

**In Domain Registrar:**

1. Add CNAME record:
   - Name: `api`
   - Value: (the CNAME from Render)

### 5c. Update Backend URL Permanently

Once domain is live, update to use subdomain:

```javascript
// In auth.js and dashboard.js
: "https://api.makazi.app/api"
```

---

## Step 6: Test Everything End-to-End

### 6a. Test Frontend

```
https://makazi.app
```

- Should load landing page ✓
- Navigate to signup.html ✓

### 6b. Test Signup

1. Go to `/signup.html`
2. Fill form with:
   - Email: `test@makazi.app`
   - Password: `Test123!@#`
   - Role: Landlord
3. Click signup
4. Should redirect to login ✓

### 6c. Test Login

1. Go to `/login.html`
2. Enter same credentials
3. Should redirect to dashboard ✓

### 6d. Test Logout

1. Click logout on dashboard
2. Should redirect to login ✓

---

## Troubleshooting

### CORS Error When Logging In?

1. Check `FRONTEND_URL` in Render env vars
2. Should be: `https://makazi.app`
3. If using Vercel URL, add comma-separated:
   `https://makazi.app,https://makazi-vercel.app`

### Backend returning 500 errors?

1. Check Render logs
2. Verify MongoDB connection string is correct
3. Verify JWT secrets are set

### Domain not working after 24 hours?

1. Check domain nameservers are updated
2. Wait another 24-48 hours
3. Use `nslookup makazi.app` to verify DNS

---

## Production Checklist

- [x] MongoDB Atlas cluster created
- [ ] Database user credentials saved securely
- [ ] Backend deployed to Render
- [ ] Backend health endpoint working
- [ ] Frontend deployed to Vercel
- [ ] Frontend loads without errors
- [ ] API URLs updated in frontend code
- [ ] Domain pointing to Vercel
- [ ] API subdomain pointing to Render (optional)
- [ ] Signup/Login/Dashboard flow tested
- [ ] Logout tested
- [ ] CORS working properly
- [ ] Ready for production traffic ✓

---

## Support URLs

- **Frontend:** https://makazi.app
- **API Docs:** https://makazi-api.onrender.com/api/health
- **Render Dashboard:** https://dashboard.render.com
- **Vercel Dashboard:** https://vercel.com/dashboard
- **MongoDB Atlas:** https://cloud.mongodb.com

---

**Last Updated:** 2026-08-16
**Status:** Ready for deployment
**Estimated Deployment Time:** 30 minutes
