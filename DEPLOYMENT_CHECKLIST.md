# 🚀 MAKAZI Production Deployment Checklist

## Pre-Deployment ✅

- [x] Backend code ready
- [x] Frontend code ready
- [x] Environment configuration ready
- [x] render.yaml configured
- [x] Deployment guide created
- [x] API URL updater script created

---

## Phase 1: MongoDB Atlas Setup

**Time:** 5 minutes | **Status:** ⏳ TODO

### Tasks
- [ ] Go to https://www.mongodb.com/cloud/atlas
- [ ] Create account or log in
- [ ] Create new organization
- [ ] Create "makazi-prod" cluster (M0 free tier)
- [ ] Create database user `makaziapp` with strong password
- [ ] Get MongoDB URI connection string
- [ ] Save connection string securely

**Connection String Format:**
```
mongodb+srv://makaziapp:PASSWORD@cluster.mongodb.net/makazi
```

### Verification
```bash
# Test connection after setup
npm install mongodb
node -e "const MongoClient = require('mongodb').MongoClient; MongoClient.connect('YOUR_URI').then(() => console.log('✅ Connected')).catch(e => console.log('❌', e.message))"
```

**Status:** ⏳ Waiting for your MongoDB URI

---

## Phase 2: Backend Deployment to Render

**Time:** 10 minutes | **Status:** ⏳ TODO

### Prerequisites
- [x] Render account ready
- [ ] GitHub repository connected to Render
- [ ] MongoDB URI available

### Tasks
1. Go to https://render.com
2. Click "New +" → "Web Service"
3. Connect GitHub account if not already connected
4. Select "MAKAZI" repository
5. Fill in deployment details:
   - **Name:** `makazi-api`
   - **Environment:** Node
   - **Region:** (choose closest to you)
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`

### Environment Variables to Add
```
NODE_ENV=production
PORT=5000
MONGODB_URI=[YOUR_MONGODB_URI_HERE]
ACCESS_TOKEN_SECRET=[GENERATE_32_CHAR_STRING]
REFRESH_TOKEN_SECRET=[GENERATE_32_CHAR_STRING]
FRONTEND_URL=https://makazi.app
```

### Generate Secure Secrets
```bash
# Run this command to generate a secure secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Deploy
6. Click "Create Web Service"
7. Wait for build (2-3 minutes)
8. Save your Render API URL (looks like: `https://makazi-api.onrender.com`)

### Verification
```bash
curl https://makazi-api.onrender.com/api/health
# Expected response:
# {"success":true,"message":"Makazi Backend is running",...}
```

**Render URL:** ⏳ Will be generated after deployment

**Status:** ⏳ Ready to deploy

---

## Phase 3: Frontend Deployment to Vercel

**Time:** 5 minutes | **Status:** ⏳ TODO

### Prerequisites
- [x] Vercel account ready
- [ ] GitHub repository connected to Vercel
- [ ] Backend deployed (have Render URL)

### Tasks
1. Go to https://vercel.com
2. Click "Add New..." → "Project"
3. Import GitHub repository (MAKAZI)
4. Configure:
   - **Framework:** Vite
   - **Root Directory:** `client`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

### Deploy
5. Click "Deploy"
6. Wait for deployment (1-2 minutes)
7. Save your Vercel URL

### Verification
Visit your Vercel URL in browser - landing page should load

**Vercel URL:** ⏳ Will be generated after deployment

**Status:** ⏳ Ready to deploy

---

## Phase 4: Update API URLs

**Time:** 2 minutes | **Status:** ⏳ TODO

After both are deployed, update the frontend to use your Render backend:

### Option A: Automated Update (Recommended)
```bash
node setup-production.js makazi.app https://makazi-api.onrender.com
```

### Option B: Manual Update
Update these files with your Render URL:

1. **auth.js** (line ~10)
   ```javascript
   : "https://makazi-api.onrender.com/api"
   ```

2. **dashboard.js** (line ~10)
   ```javascript
   : "https://makazi-api.onrender.com/api"
   ```

3. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Update API URLs for production"
   git push
   ```

4. Vercel will auto-redeploy

**Status:** ⏳ After Phase 3

---

## Phase 5: Configure Custom Domain

**Time:** 15 minutes | **Status:** ⏳ TODO

### Step 1: Vercel Domain Setup
1. Go to Vercel Project Settings → Domains
2. Add `makazi.app`
3. Add `www.makazi.app`
4. Note the nameservers Vercel provides

### Step 2: Domain Registrar Setup (GoDaddy, Namecheap, etc.)
1. Go to your domain registrar
2. Find DNS/Nameserver settings
3. Update to Vercel's nameservers:
   - `ns1.vercel.com`
   - `ns2.vercel.com`
4. **WAIT 24-48 hours** for DNS propagation

### Step 3: Optional - API Subdomain
For professional setup with `api.makazi.app`:

1. **In Render:** Project Settings → Custom Domain → `api.makazi.app`
2. Copy the CNAME value
3. **In Registrar:** Add CNAME record:
   - Name: `api`
   - Value: (CNAME from Render)
4. Update API URL to `https://api.makazi.app/api`

### Verification
```bash
# After 24 hours, test DNS
nslookup makazi.app
# Should resolve to Vercel's IP
```

**Domain Status:** ⏳ Will resolve after DNS propagation

---

## Phase 6: End-to-End Testing

**Time:** 10 minutes | **Status:** ⏳ TODO

### Test 1: Landing Page
```
Visit https://makazi.app (after domain is live)
✓ Landing page loads
✓ Navigation menu appears (Home, Features, Solutions, Pricing, Resources, About)
✓ Design looks correct (green/white theme)
```

### Test 2: Signup Flow
```
1. Navigate to /signup.html
2. Fill form:
   - Email: test@example.com
   - Password: Test123!@#
   - Confirm: Test123!@#
   - Role: Landlord
3. Click Signup
✓ Account created
✓ Redirects to login
✓ Backend received signup request
```

### Test 3: Login Flow
```
1. Enter same credentials
2. Click Login
✓ Login succeeds
✓ Redirects to Landlord Dashboard
✓ Profile loads (shows email, role)
```

### Test 4: Dashboard Access
```
✓ Landlord Dashboard displays correctly
✓ Shows user profile from backend
✓ Shows role as "Landlord"
✓ Navigation works
```

### Test 5: Logout
```
1. Click Logout button
✓ Logs out user
✓ Redirects to login page
✓ Token removed from localStorage
```

### Test 6: Tenant Role
```
1. Signup as Tenant
2. Login
✓ Redirects to Tenant Dashboard
✓ Shows "Tenant" role
✓ Dashboard layout is appropriate
```

**Status:** ⏳ After Phase 5

---

## Post-Deployment

- [ ] Monitor backend logs in Render dashboard
- [ ] Monitor frontend in Vercel dashboard
- [ ] Set up error tracking (Sentry, Rollbar)
- [ ] Enable analytics (Google Analytics, Vercel Analytics)
- [ ] Set up backup strategy for MongoDB
- [ ] Configure automated backups
- [ ] Document deployment procedure for team
- [ ] Create runbook for common issues

---

## Useful Commands

### Check Render Backend Health
```bash
curl https://makazi-api.onrender.com/api/health
```

### View Render Logs
```bash
# In Render dashboard → your service → Logs
```

### View Vercel Logs
```bash
# In Vercel dashboard → your project → Deployments → Logs
```

### Test Authentication Locally Before Deploying
```bash
# Start backend
cd server
npm start

# In another terminal, test signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@makazi.app","password":"Test123!@#","fullname":"Test User","role":"landlord","company":"Test Co"}'
```

---

## Troubleshooting

### Issue: CORS Error on Login
**Solution:**
1. Verify `FRONTEND_URL` in Render env vars matches your domain
2. Should be: `https://makazi.app`
3. Restart the Render service

### Issue: Database Connection Failed
**Solution:**
1. Verify MongoDB URI is correct (get from MongoDB Atlas)
2. Check that database user password doesn't have special characters that need URL encoding
3. Ensure MongoDB Atlas IP whitelist allows all IPs (0.0.0.0/0)

### Issue: Domain Not Resolving After 24 Hours
**Solution:**
1. Check that nameservers were actually updated (wait another 12-24 hours)
2. Test with: `nslookup makazi.app`
3. Clear your DNS cache: `ipconfig /flushdns` (Windows)

### Issue: Vercel Deployment Failed
**Solution:**
1. Check build logs in Vercel dashboard
2. Ensure `npm run build` works locally: `cd client && npm run build`
3. Check for missing dependencies in package.json

---

## Important Links

| Service | URL | Purpose |
|---------|-----|---------|
| **Render** | https://dashboard.render.com | Backend deployment |
| **Vercel** | https://vercel.com/dashboard | Frontend deployment |
| **MongoDB Atlas** | https://cloud.mongodb.com | Database |
| **Your Domain** | https://makazi.app | Live app |
| **API Endpoint** | https://api.makazi.app/api | Backend API |

---

## Status Summary

| Phase | Task | Status | Time | Notes |
|-------|------|--------|------|-------|
| 1 | MongoDB Setup | ⏳ TODO | 5m | Need to create cluster |
| 2 | Render Deploy | ⏳ TODO | 10m | Backend deployment |
| 3 | Vercel Deploy | ⏳ TODO | 5m | Frontend deployment |
| 4 | API URL Update | ⏳ TODO | 2m | After phases 2-3 |
| 5 | Domain Config | ⏳ TODO | 15m | After all deployments |
| 6 | End-to-End Tests | ⏳ TODO | 10m | Final verification |

**Total Time:** ~50 minutes | **Difficulty:** Easy | **Status:** 🔴 Not Started

---

**Last Updated:** 2026-08-16
**Created By:** GitHub Copilot
**For:** MAKAZI Property Management App
