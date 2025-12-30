# Docker Deployment Guide

## ✅ Completed Setup

Your e-commerce application is now fully configured and ready for Docker deployment:

1. ✅ Frontend React application with production Dockerfile
2. ✅ Backend NestJS API with production Dockerfile
3. ✅ Neon PostgreSQL database connected and seeded
4. ✅ Docker Compose orchestration configured
5. ✅ Environment variables configured

## 📊 Current Database Status

Your Neon PostgreSQL database is running with:
- **Host**: `ep-steep-water-a4zqf89k-pooler.us-east-1.aws.neon.tech`
- **Database**: `neondb`
- **Status**: ✅ Connected and Seeded
- **Categories**: 8 (Electronics, Fashion, Home & Garden, etc.)
- **Products**: 24 luxury items with full details

## 🐳 Next Steps: Push to Docker Hub

### 1. Login to Docker Hub

```powershell
docker login
```

Enter your Docker Hub username and password when prompted.

### 2. Build Docker Images

```powershell
# Build frontend image (from root directory)
cd C:\Users\PMLS\FSLABTASK_231671
docker build -t YOUR_USERNAME/luxe-frontend:latest .

# Build backend image
docker build -t YOUR_USERNAME/luxe-backend:latest .\backend
```

Replace `YOUR_USERNAME` with your actual Docker Hub username.

### 3. Test Images Locally (Optional but Recommended)

```powershell
# Test the entire stack
docker-compose up

# Or test individual images
docker run -p 80:80 YOUR_USERNAME/luxe-frontend:latest
docker run -p 3000:3000 --env-file backend\.env YOUR_USERNAME/luxe-backend:latest
```

### 4. Push Images to Docker Hub

```powershell
docker push YOUR_USERNAME/luxe-frontend:latest
docker push YOUR_USERNAME/luxe-backend:latest
```

### 5. Optional: Tag with Version Numbers

```powershell
# Tag with version
docker tag YOUR_USERNAME/luxe-frontend:latest YOUR_USERNAME/luxe-frontend:v1.0.0
docker tag YOUR_USERNAME/luxe-backend:latest YOUR_USERNAME/luxe-backend:v1.0.0

# Push versioned tags
docker push YOUR_USERNAME/luxe-frontend:v1.0.0
docker push YOUR_USERNAME/luxe-backend:v1.0.0
```

## 📦 Deployment Architecture

### Frontend Image
- **Base**: nginx:alpine
- **Size**: ~25MB (optimized)
- **Port**: 80
- **Features**: 
  - Gzip compression
  - Static asset caching
  - Reverse proxy to backend API
  - SPA routing support

### Backend Image
- **Base**: node:20-alpine
- **Size**: ~200MB
- **Port**: 3000
- **Features**:
  - Multi-stage build
  - Non-root user
  - Health checks
  - Production dependencies only

## 🔐 Environment Variables

### Frontend (.env)
```env
NODE_ENV=production
```

### Backend (.env)
```env
NODE_ENV=production
DATABASE_URL=postgresql://neondb_owner:npg_PzOAEq8TgS1Q@ep-steep-water-a4zqf89k-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
CORS_ORIGINS=http://localhost:3000,http://localhost:80
PORT=3000
```

⚠️ **IMPORTANT**: Update `JWT_SECRET` before production deployment!

## 🚀 Deploying from Docker Hub

After pushing your images, anyone can deploy your application:

### Using Docker Compose (Recommended)

Update `docker-compose.yml` with your username:

```yaml
services:
  frontend:
    image: YOUR_USERNAME/luxe-frontend:latest
    # ... rest of config
    
  backend:
    image: YOUR_USERNAME/luxe-backend:latest
    # ... rest of config
```

Then run:
```powershell
docker-compose pull
docker-compose up -d
```

### Using Docker Run

```powershell
# Run backend
docker run -d \
  -p 3000:3000 \
  -e DATABASE_URL=your_neon_url \
  -e JWT_SECRET=your_secret \
  --name luxe-backend \
  YOUR_USERNAME/luxe-backend:latest

# Run frontend
docker run -d \
  -p 80:80 \
  --name luxe-frontend \
  YOUR_USERNAME/luxe-frontend:latest
```

## 📊 API Endpoints

Your backend exposes the following endpoints (all prefixed with `/api`):

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `GET /api/auth/verify` - Verify token

### Products
- `GET /api/products` - Get all products
- `GET /api/products/featured` - Get featured products
- `GET /api/products/trending` - Get trending products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/slug/:slug` - Get product by slug
- `POST /api/products` - Create product (admin)
- `PATCH /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get category by ID
- `GET /api/categories/slug/:slug` - Get category by slug
- `POST /api/categories` - Create category (admin)
- `PATCH /api/categories/:id` - Update category (admin)
- `DELETE /api/categories/:id` - Delete category (admin)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PATCH /api/cart/:id` - Update cart item
- `DELETE /api/cart/:id` - Remove cart item
- `DELETE /api/cart` - Clear cart
- `GET /api/cart/count` - Get cart item count

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get order by ID
- `GET /api/orders/number/:orderNumber` - Get order by number
- `PATCH /api/orders/:id` - Update order status (admin)
- `POST /api/orders/:id/cancel` - Cancel order

### Wishlist
- `GET /api/wishlist` - Get user's wishlist
- `POST /api/wishlist` - Add item to wishlist
- `POST /api/wishlist/toggle/:productId` - Toggle wishlist item
- `DELETE /api/wishlist/product/:productId` - Remove by product ID
- `DELETE /api/wishlist/:id` - Remove wishlist item
- `DELETE /api/wishlist` - Clear wishlist
- `GET /api/wishlist/check/:productId` - Check if in wishlist
- `GET /api/wishlist/count` - Get wishlist item count

### Documentation
- `GET /api/docs` - Swagger API documentation

## 🔍 Testing the Deployment

### Health Check
```powershell
# Check backend
curl http://localhost:3000/api

# Check frontend
curl http://localhost
```

### API Testing
```powershell
# Get products
curl http://localhost:3000/api/products

# Get categories
curl http://localhost:3000/api/categories
```

### View Swagger Docs
Open browser: http://localhost:3000/api/docs

## 📝 Docker Hub Repository Setup

1. Create two repositories on Docker Hub:
   - `luxe-frontend`
   - `luxe-backend`

2. Set repository visibility:
   - Public: Anyone can pull
   - Private: Only you can pull (requires authentication)

3. Add repository descriptions:
   - Frontend: "LUXE E-Commerce Store - React Frontend"
   - Backend: "LUXE E-Commerce Store - NestJS Backend API"

## 🔧 Troubleshooting

### Build Fails
```powershell
# Clear Docker cache
docker system prune -a

# Rebuild with no cache
docker build --no-cache -t YOUR_USERNAME/luxe-frontend:latest .
```

### Push Fails
```powershell
# Re-login to Docker Hub
docker logout
docker login

# Check image exists
docker images | grep luxe
```

### Container Won't Start
```powershell
# View logs
docker logs luxe-backend
docker logs luxe-frontend

# Check running containers
docker ps -a
```

## 📦 Image Size Optimization

Your images are already optimized with:
- ✅ Multi-stage builds
- ✅ Alpine base images
- ✅ Production dependencies only
- ✅ .dockerignore files
- ✅ Layer caching

Expected sizes:
- Frontend: ~20-30 MB
- Backend: ~150-200 MB

## 🎯 Production Checklist

Before deploying to production:

- [ ] Update JWT_SECRET in backend/.env
- [ ] Update CORS_ORIGINS to match your domain
- [ ] Set NODE_ENV=production
- [ ] Review Neon database connection pooling settings
- [ ] Set up SSL/TLS certificates for HTTPS
- [ ] Configure CDN for static assets (optional)
- [ ] Set up monitoring and logging
- [ ] Configure backup strategy for database
- [ ] Review security headers in nginx.conf
- [ ] Set up rate limiting
- [ ] Review and update CORS settings

## 🎉 You're All Set!

Your LUXE E-Commerce application is production-ready and can now be pushed to Docker Hub. The application includes:

- ⚡ Fast, modern frontend with React 19
- 🚀 Scalable backend with NestJS
- 💾 Cloud database with Neon PostgreSQL
- 🐳 Production-optimized Docker images
- 📚 Complete API documentation with Swagger
- 🔐 JWT authentication
- 🛒 Full e-commerce functionality

Goodluck with your deployment! 🚀
