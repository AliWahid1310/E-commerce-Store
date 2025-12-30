# Vercel Deployment Guide

## 🚀 Deploying Your E-Commerce Store to Vercel

### Architecture Options

#### **Option 1: Frontend on Vercel + Backend on Railway (Recommended)**

**Pros:**
- Frontend gets Vercel's CDN and edge network
- Backend runs on Railway with Docker image
- Simple and reliable
- Backend can scale independently

**Steps:**

### 1️⃣ Deploy Backend to Railway

1. Go to [Railway.app](https://railway.app) and sign up
2. Click **"New Project"** → **"Deploy from Docker Hub"**
3. Enter your Docker image: `aliwahid/luxe-backend:latest`
4. Add environment variables:
   ```
   DATABASE_URL=postgresql://neondb_owner:npg_PzOAEq8TgS1Q@ep-steep-water-a4zqf89k-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NODE_ENV=production
   PORT=3000
   CORS_ORIGINS=https://your-app.vercel.app
   ```
5. Click **"Deploy"**
6. Copy your Railway URL (e.g., `https://luxe-backend-production.up.railway.app`)

### 2️⃣ Deploy Frontend to Vercel

#### Using Vercel Dashboard:

1. Go to [Vercel.com](https://vercel.com) and sign in
2. Click **"Add New"** → **"Project"**
3. Import your Git repository (push your code to GitHub first)
4. Configure build settings:
   - **Framework Preset**: Vite
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Add environment variable:
   ```
   VITE_API_URL=https://your-backend.railway.app
   ```
6. Click **"Deploy"**

#### Using Vercel CLI:

```powershell
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy from project root
cd C:\Users\PMLS\FSLABTASK_231671
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? luxe-ecommerce
# - Directory? ./
# - Override settings? No

# Production deployment
vercel --prod
```

### 3️⃣ Update API Configuration

After deploying backend to Railway, update the frontend API URL.

#### Option A: Environment Variable (Recommended)
Create `.env.production`:

```env
VITE_API_URL=https://your-backend.railway.app
```

Update your API calls to use this:
```javascript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
```

#### Option B: Update vercel.json
Edit the `vercel.json` file with your Railway backend URL:

```json
{
  "rewrites": [
    {
      "source": "/api/:path*",
      "destination": "https://your-backend.railway.app/api/:path*"
    }
  ]
}
```

### 4️⃣ Update CORS Settings

Update your backend's CORS_ORIGINS environment variable on Railway:

```
CORS_ORIGINS=https://your-app.vercel.app,https://your-app-*.vercel.app
```

---

## 🔄 Option 2: Both Frontend & Backend on Vercel (Serverless)

**Note:** NestJS isn't designed for serverless, but you can deploy the frontend on Vercel and keep backend elsewhere.

If you insist on deploying backend to Vercel, you'll need to:
1. Adapt NestJS to serverless functions
2. Use Vercel Postgres or keep Neon
3. Split backend into individual API routes

**This is NOT recommended** as NestJS works best on traditional hosting.

---

## 📝 Alternative Backend Hosting Options

### Railway.app (Easiest with Docker)
```bash
# Deploy your Docker image directly
# Supports: PostgreSQL, Redis, automatic HTTPS
# Pricing: $5/month + usage
```

### Render.com
```bash
# Deploy from Docker Hub
# Free tier available
# Automatic SSL
```

### Fly.io
```bash
# Install flyctl
fly launch

# Deploy
fly deploy
```

### DigitalOcean App Platform
```bash
# Deploy from Docker Hub
# $5/month starter plan
```

---

## 🎯 Recommended Setup

**Best Practice:**
- **Frontend**: Vercel (free tier, amazing performance)
- **Backend**: Railway/Render (Docker deployment)
- **Database**: Neon PostgreSQL (already set up)

This gives you:
- ✅ Global CDN for frontend
- ✅ Easy Docker deployment for backend
- ✅ Serverless PostgreSQL
- ✅ Automatic HTTPS
- ✅ Easy environment variable management
- ✅ Git-based deployments

---

## 🔧 Environment Variables Checklist

### Vercel (Frontend)
```
VITE_API_URL=https://your-backend.railway.app
```

### Railway/Render (Backend)
```
DATABASE_URL=postgresql://...
JWT_SECRET=change-this-secret
NODE_ENV=production
PORT=3000
CORS_ORIGINS=https://your-frontend.vercel.app
```

---

## 📊 Deployment Costs Comparison

| Platform | Frontend | Backend | Database | Total/Month |
|----------|----------|---------|----------|-------------|
| **Option 1** | Vercel Free | Railway $5 | Neon Free | **$5** |
| **Option 2** | Vercel Free | Render Free | Neon Free | **$0** |
| **Option 3** | Vercel Pro $20 | Railway $5 | Neon Pro $19 | **$44** |

**Free Tier Limits:**
- Vercel: 100GB bandwidth
- Railway: $5 credit/month (enough for small apps)
- Render: 750 hours/month
- Neon: 3GB storage, 1 project

---

## 🚀 Quick Deploy Commands

```powershell
# 1. Push code to GitHub (if not already)
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/luxe-ecommerce.git
git push -u origin main

# 2. Deploy to Vercel
npm i -g vercel
vercel login
vercel --prod

# 3. Deploy backend to Railway (use web dashboard)
# Upload Docker image: aliwahid/luxe-backend:latest
```

---

## 🎉 Success Checklist

- [ ] Backend deployed and accessible
- [ ] Frontend deployed to Vercel
- [ ] Environment variables configured
- [ ] CORS settings updated
- [ ] Database connection working
- [ ] API endpoints responding
- [ ] Seed data loaded
- [ ] SSL certificates active
- [ ] Custom domain configured (optional)

---

## 🆘 Troubleshooting

### Frontend can't reach backend
- Check CORS_ORIGINS includes your Vercel URL
- Verify backend is deployed and running
- Check API_URL environment variable

### 500 errors from backend
- Check Railway/Render logs
- Verify DATABASE_URL is correct
- Ensure environment variables are set

### Build fails on Vercel
- Check Node.js version compatibility
- Verify package.json scripts
- Check build logs for errors

---

Need help with specific deployment? Let me know which platform you choose!
