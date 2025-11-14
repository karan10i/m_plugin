# Deployment Guide

## Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose
- PostgreSQL 15+
- Redis 7+
- Git

## Local Development Setup

### 1. Clone Repository

```bash
git clone <repository-url>
cd plugin_web
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

#### Frontend (`apps/web/.env.local`)
```bash
cp apps/web/.env.example apps/web/.env.local
```

Edit `apps/web/.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_WS_URL=ws://localhost:3001
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key
```

#### Backend (`apps/api/.env`)
```bash
cp apps/api/.env.example apps/api/.env
```

Edit `apps/api/.env`:
```
PORT=3001
NODE_ENV=development
DATABASE_URL=postgresql://plugin_user:plugin_password@localhost:5432/plugin_web
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-jwt-secret
FRONTEND_URL=http://localhost:3000
```

### 4. Start Database Services

#### Option A: Docker Compose (Recommended)
```bash
docker-compose up -d postgres redis
```

#### Option B: Local Installation
Install PostgreSQL and Redis locally and ensure they're running.

### 5. Run Database Migrations

```bash
cd packages/db
npm run generate
npm run migrate
```

### 6. Start Development Servers

```bash
# From root directory
npm run dev
```

This starts:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

### 7. Verify Setup

Visit http://localhost:3000 and you should see the landing page.

---

## Docker Deployment (Full Stack)

### 1. Build and Start All Services

```bash
docker-compose up --build
```

This starts:
- PostgreSQL (port 5432)
- Redis (port 6379)
- Backend API (port 3001)
- Frontend (port 3000)

### 2. Run Migrations in Container

```bash
docker-compose exec api npm run db:migrate
```

### 3. Stop Services

```bash
docker-compose down
```

---

## Production Deployment

### Frontend (Vercel)

#### 1. Connect GitHub Repository to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Set Root Directory: `apps/web`

#### 2. Configure Environment Variables

Add in Vercel dashboard:
```
NEXT_PUBLIC_API_URL=https://api.yourapp.com
NEXT_PUBLIC_WS_URL=wss://api.yourapp.com
NEXTAUTH_URL=https://yourapp.com
NEXTAUTH_SECRET=<generated-secret>
```

#### 3. Deploy

Vercel auto-deploys on push to main branch.

---

### Backend (Render / Railway)

#### Option 1: Render

1. Create new Web Service
2. Connect GitHub repo
3. Set Build Command: `npm install && npm run build`
4. Set Start Command: `npm start`
5. Set Root Directory: `apps/api`
6. Add environment variables

#### Option 2: Railway

1. Create new project from GitHub
2. Add PostgreSQL and Redis plugins
3. Configure environment variables
4. Deploy

#### Environment Variables (Production)
```
NODE_ENV=production
PORT=3001
DATABASE_URL=<postgresql-connection-string>
REDIS_URL=<redis-connection-string>
JWT_SECRET=<strong-random-secret>
SESSION_SECRET=<strong-random-secret>
FRONTEND_URL=https://yourapp.com
AWS_ACCESS_KEY_ID=<your-key>
AWS_SECRET_ACCESS_KEY=<your-secret>
S3_BUCKET=<your-bucket>
```

---

### Database (Production)

#### Managed PostgreSQL (Recommended)

**Options:**
- **Neon**: Serverless PostgreSQL
- **Railway**: Built-in PostgreSQL
- **DigitalOcean**: Managed Databases
- **AWS RDS**: Enterprise-grade

**Setup:**
1. Create database instance
2. Copy connection string
3. Update `DATABASE_URL` in backend env vars
4. Run migrations:
   ```bash
   npm run db:migrate:prod
   ```

#### Managed Redis

**Options:**
- **Upstash**: Serverless Redis
- **Redis Cloud**: Managed Redis
- **Railway**: Built-in Redis

---

## CI/CD Pipeline (GitHub Actions)

### 1. Create `.github/workflows/deploy.yml`

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm install
      - run: npm run test
      - run: npm run lint

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Render
        run: |
          curl -X POST ${{ secrets.RENDER_DEPLOY_HOOK }}
```

### 2. Add Secrets to GitHub

Go to Repository Settings → Secrets and add:
- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`
- `RENDER_DEPLOY_HOOK`

---

## Monitoring and Logging

### Application Monitoring

**Sentry** (Error Tracking)
```bash
npm install @sentry/nextjs @sentry/node
```

Configure in `apps/web/sentry.config.js` and `apps/api/src/index.ts`

### Performance Monitoring

**Datadog** (APM)
```bash
npm install dd-trace
```

### Uptime Monitoring

**Options:**
- UptimeRobot (free tier available)
- Better Uptime
- Pingdom

---

## Scaling Considerations

### Horizontal Scaling

**Backend API:**
- Deploy multiple instances behind load balancer
- Ensure stateless design (no in-memory sessions)
- Use Redis for shared state

**Database:**
- Enable read replicas for heavy read workloads
- Use connection pooling (PgBouncer)

### Vertical Scaling

- Upgrade server resources (CPU, RAM)
- Optimize database queries (add indexes)
- Cache frequently accessed data in Redis

### CDN

Use Vercel's Edge Network or Cloudflare for:
- Static asset caching
- Geographic distribution
- DDoS protection

---

## Backup Strategy

### Database Backups

**Automated:**
```bash
# Daily backup script
pg_dump $DATABASE_URL > backup_$(date +%Y%m%d).sql
```

**Managed Service:**
Most managed PostgreSQL providers offer automatic daily backups.

### File Storage Backups

Enable versioning on S3 bucket to prevent accidental deletions.

---

## Security Checklist

- [ ] HTTPS enabled (Let's Encrypt or managed)
- [ ] Environment variables secured (not in code)
- [ ] Database credentials rotated regularly
- [ ] Rate limiting configured
- [ ] CORS restricted to frontend domain
- [ ] Security headers enabled (Helmet)
- [ ] SQL injection protection (Prisma ORM)
- [ ] XSS protection (React auto-escaping)
- [ ] Dependencies updated regularly (`npm audit`)

---

## Troubleshooting

### Frontend won't connect to backend
- Check CORS settings in backend
- Verify `NEXT_PUBLIC_API_URL` is correct
- Check browser console for errors

### Database migration fails
- Ensure `DATABASE_URL` is correct
- Check database permissions
- Verify network connectivity

### Audio not working
- Check browser console for Web Audio API errors
- Ensure HTTPS (required for some audio features)
- Verify AudioContext is initialized from user interaction

---

## Support

For issues or questions:
- GitHub Issues: <repository-url>/issues
- Documentation: `/docs`
- Email: support@pluginweb.com
