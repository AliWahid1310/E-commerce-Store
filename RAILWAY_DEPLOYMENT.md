# 🚂 Railway Deployment - Step by Step

## 🎯 Deploy Backend (Docker Image)

### 1️⃣ Sign Up / Login to Railway

1. Go to **https://railway.app**
2. Click **"Login"** 
3. Sign in with **GitHub** (recommended)

### 2️⃣ Deploy Backend from Docker Hub

1. Click **"New Project"**
2. Select **"Deploy from Docker Hub"**
3. Enter your Docker image:
   ```
   aliwahid/luxe-backend:latest
   ```
4. Click **"Deploy"**

### 3️⃣ Add Environment Variables

1. Wait for the initial deployment to complete
2. Click on your service (it will show up in the project)
3. Click **"Variables"** tab
4. Click **"+ New Variable"** and add these one by one:

```
DATABASE_URL=postgresql://neondb_owner:npg_PzOAEq8TgS1Q@ep-steep-water-a4zqf89k-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require

JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

NODE_ENV=production

PORT=3000
```

5. Click **"Add"** after each variable

### 4️⃣ Generate Domain

1. Go to **"Settings"** tab
2. Scroll to **"Networking"** section
3. Click **"Generate Domain"**
4. You'll get a URL like: `luxe-backend-production.up.railway.app`
5. **Copy this URL** - you'll need it!

### 5️⃣ Wait for Deployment

- Railway will automatically redeploy with the new variables
- This takes about 2-3 minutes
- Watch the **"Deployments"** tab for status
- Wait for green checkmark ✅

### 6️⃣ Test Backend

Open in browser:
```
https://your-backend-url.up.railway.app/api
```

You should see: `{"message":"Welcome to LUXE E-Commerce API"}`

### 7️⃣ Seed Database

Visit these URLs to populate your database:

1. **Categories**: `https://your-backend-url.up.railway.app/api/categories/seed`
2. **Products**: `https://your-backend-url.up.railway.app/api/products/seed`

You should see JSON responses with created data!

---

## 🎯 Deploy Frontend (From GitHub)

### 1️⃣ In Railway Dashboard

1. Click **"New"** button in your project
2. Select **"GitHub Repo"**
3. If first time: Click **"Configure GitHub App"** and authorize Railway
4. Select your repository: **luxe-ecommerce**
5. Click **"Deploy Now"**

### 2️⃣ Configure Build Settings

Railway should auto-detect Vite, but verify:

1. Click on the frontend service
2. Go to **"Settings"** tab
3. Scroll to **"Build"** section:
   - **Root Directory**: Leave empty (or just `/`)
   - **Build Command**: `npm ci && npm run build`
   - **Start Command**: Leave empty (static site)

### 3️⃣ Add Environment Variable

1. Click **"Variables"** tab
2. Add:
   ```
   VITE_API_URL=https://your-backend-url.up.railway.app
   ```
   (Use your actual Railway backend URL from step 4 above)

### 4️⃣ Generate Domain for Frontend

1. Go to **"Settings"** tab
2. Scroll to **"Networking"**
3. Click **"Generate Domain"**
4. Copy your frontend URL

### 5️⃣ Update Backend CORS

Go back to your **backend service**:

1. Click on backend service
2. Click **"Variables"** tab
3. Add new variable:
   ```
   CORS_ORIGINS=https://your-frontend-url.up.railway.app
   ```
4. Backend will auto-redeploy (wait 2-3 minutes)

---

## 🎉 Test Your App

1. Open your frontend URL: `https://your-frontend-url.up.railway.app`
2. Your LUXE E-Commerce store should load!
3. Browse products, categories
4. Check if API calls are working

---

## 💰 Railway Pricing

**Hobby Plan**: $5/month (usage-based)
- Includes: $5 credit per month
- Pay for what you use
- No cold starts
- Automatic SSL
- Global CDN

**First Month**: Railway often gives free trial credits!

---

## 🔧 Railway CLI (Optional)

You can also deploy using Railway CLI:

```powershell
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Link to your project
railway link

# Deploy
railway up
```

---

## 📊 Monitor Your Deployment

### Check Logs:
1. Click on service
2. Go to **"Deployments"** tab
3. Click on latest deployment
4. View real-time logs

### View Metrics:
1. Go to **"Metrics"** tab
2. See CPU, Memory, Network usage

---

## ✅ Deployment Checklist

- [ ] Backend deployed from Docker image
- [ ] Environment variables added to backend
- [ ] Backend domain generated
- [ ] Backend is accessible (test /api endpoint)
- [ ] Database seeded (categories & products)
- [ ] Frontend deployed from GitHub
- [ ] VITE_API_URL set on frontend
- [ ] Frontend domain generated
- [ ] CORS_ORIGINS updated on backend
- [ ] App is live and working!

---

## 🆘 Troubleshooting

### Backend not starting?
- Check **"Logs"** tab
- Verify all environment variables are correct
- Make sure Docker image name is exactly: `aliwahid/luxe-backend:latest`

### Frontend build failing?
- Check Node.js version (should be 20+)
- Verify package.json has all dependencies
- Check build logs for errors

### API calls failing?
- Make sure CORS_ORIGINS includes your frontend URL
- Check VITE_API_URL is correct
- Open browser console (F12) to see errors

### "Service Unavailable"?
- Backend might still be deploying
- Wait 2-3 minutes and refresh
- Check deployment status in Railway dashboard

---

## 🎯 Your Final URLs

Save these:

- **Backend**: `https://luxe-backend-production.up.railway.app`
- **Frontend**: `https://luxe-frontend-production.up.railway.app`
- **API Docs**: `https://luxe-backend-production.up.railway.app/api/docs`
- **Swagger**: Interactive API documentation

---

## 🚀 Next Steps

1. ✅ Test all features
2. ✅ Update JWT_SECRET to a secure random string
3. ✅ Add custom domain (optional)
4. ✅ Set up environment-specific configs
5. ✅ Monitor usage in Railway dashboard

---

## 💡 Pro Tips

- **Use Railway CLI** for faster deployments
- **Enable auto-deploy** from GitHub (already enabled by default)
- **Set up notifications** for deployment status
- **Monitor costs** in the usage dashboard
- **Use Railway's built-in PostgreSQL** instead of Neon (optional)

---

Your LUXE E-Commerce store will be live on Railway in about 10 minutes! 🎉

Railway URL structure:
- Backend: `https://[service-name]-production-[id].up.railway.app`
- Frontend: `https://[service-name]-production-[id].up.railway.app`
