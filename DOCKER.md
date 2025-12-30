# LUXE Store - Docker Deployment Guide

## Project Structure

```
├── Dockerfile              # Frontend Docker image
├── nginx.conf              # Nginx configuration for frontend
├── docker-compose.yml      # Docker Compose orchestration
├── .env.example            # Environment variables template
├── backend/
│   ├── Dockerfile          # Backend Docker image
│   └── .env.example        # Backend environment variables template
└── src/                    # Frontend source code
```

## Prerequisites

- Docker & Docker Compose installed
- Neon PostgreSQL database account (https://neon.tech)

## Setup Instructions

### 1. Configure Environment Variables

Copy the example environment file and configure your settings:

```bash
cp .env.example .env
```

Edit `.env` with your Neon database credentials:

```env
# Get your connection string from Neon Dashboard
DATABASE_URL=postgresql://username:password@ep-xxx.us-east-2.aws.neon.tech/luxe_store?sslmode=require

# Generate a strong secret for JWT
JWT_SECRET=your-super-secret-key-at-least-32-characters

# JWT token expiration
JWT_EXPIRES_IN=7d

# CORS origins (comma-separated)
CORS_ORIGINS=http://localhost,http://yourdomain.com
```

### 2. Build and Run with Docker Compose

```bash
# Build and start all services
docker-compose up --build -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

### 3. Access the Application

- **Frontend**: http://localhost
- **Backend API**: http://localhost:3000/api
- **Swagger Docs**: http://localhost:3000/api/docs

## Docker Images

### Build Individual Images

```bash
# Build frontend image
docker build -t luxe-frontend .

# Build backend image
docker build -t luxe-backend ./backend
```

### Push to Docker Hub

```bash
# Tag images
docker tag luxe-frontend yourusername/luxe-frontend:latest
docker tag luxe-backend yourusername/luxe-backend:latest

# Push to Docker Hub
docker push yourusername/luxe-frontend:latest
docker push yourusername/luxe-backend:latest
```

## Production Deployment

### Environment Variables for Production

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | Neon PostgreSQL connection string | `postgresql://user:pass@host/db?sslmode=require` |
| `JWT_SECRET` | Secret key for JWT tokens | `your-super-secret-key-32-chars` |
| `JWT_EXPIRES_IN` | JWT token expiration time | `7d` |
| `CORS_ORIGINS` | Allowed CORS origins | `https://yourdomain.com` |
| `NODE_ENV` | Environment mode | `production` |
| `PORT` | Backend server port | `3000` |

### Neon Database Setup

1. Create an account at https://neon.tech
2. Create a new project
3. Copy the connection string from the dashboard
4. Add it to your `.env` file as `DATABASE_URL`

### Seed Initial Data

After deploying, seed the database with initial data:

```bash
# Using curl
curl http://localhost:3000/api/categories/seed
curl http://localhost:3000/api/products/seed

# Or using Docker
docker exec luxe-backend wget -q -O- http://localhost:3000/api/categories/seed
docker exec luxe-backend wget -q -O- http://localhost:3000/api/products/seed
```

## Architecture

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│    Frontend     │────▶│    Backend      │────▶│  Neon Database  │
│  (Nginx + React)│     │   (NestJS)      │     │  (PostgreSQL)   │
│    Port: 80     │     │   Port: 3000    │     │   (Cloud)       │
└─────────────────┘     └─────────────────┘     └─────────────────┘
```

## Health Checks

The backend includes health checks. You can verify the status:

```bash
# Check backend health
curl http://localhost:3000/api

# Expected response
{"message":"Welcome to LUXE Store API"}
```

## Troubleshooting

### Container not starting
```bash
# Check logs
docker-compose logs backend
docker-compose logs frontend
```

### Database connection issues
- Verify your `DATABASE_URL` is correct
- Ensure Neon database is accessible
- Check SSL mode is set to `require`

### CORS errors
- Add your domain to `CORS_ORIGINS` in `.env`
- Restart the backend container

## License

MIT
