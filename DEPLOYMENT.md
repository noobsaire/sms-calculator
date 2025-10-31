# Deployment Guide

## Vercel Deployment

This application is ready for deployment to Vercel. Follow these steps:

### 1. Environment Variables

Set the following environment variables in Vercel:

- `ADMIN_USERNAME` - Admin username (default: `admin`)
- `ADMIN_PASSWORD` - Admin password (default: `admin123`)
- `JWT_SECRET` - JWT secret key (use a strong random string)
- `NODE_ENV` - Set to `production`
- `DB_PATH` - Optional: Database file path (defaults to `backend/storage/database.db`)

### 2. Database

The application uses SQLite stored in `backend/storage/database.db`. 

**Important for Vercel**: 
- SQLite files in serverless functions are ephemeral
- Consider using Vercel Postgres or Vercel Blob Storage for persistence
- Or use an external database service

### 3. Deploy

#### Via Vercel CLI:
```bash
npm i -g vercel
vercel
vercel --prod
```

#### Via Vercel Dashboard:
1. Import your GitHub repository
2. Vercel will auto-detect the configuration
3. Add environment variables
4. Deploy

### 4. Build Settings

- Framework Preset: Other
- Build Command: (leave empty)
- Output Directory: (leave empty)
- Install Command: `npm install`

### 5. Routes

All routes are configured in `vercel.json`:
- `/` - Calculator page
- `/login` - Admin login page
- `/admin` - Admin settings page (requires authentication)
- `/api/*` - API endpoints
- Static files served from `/frontend/*`

## Default Credentials

**Username**: `admin`  
**Password**: `admin123`

**⚠️ IMPORTANT**: Change these credentials in production!

## Database Schema

The application uses SQLite with two tables:

### admin_credentials
- `id` (INTEGER PRIMARY KEY)
- `username` (TEXT UNIQUE)
- `password_hash` (TEXT) - bcrypt hashed
- `created_at` (DATETIME)
- `updated_at` (DATETIME)

### admin_settings
- `id` (INTEGER PRIMARY KEY CHECK id = 1) - Single row table
- `cost_per_segment` (REAL) - Default: 0.0075
- `carrier_fee` (REAL) - Default: 0
- `updated_at` (DATETIME)
- `updated_by` (TEXT) - Username of admin who updated

## Production Recommendations

1. **Use Managed Database**: Replace SQLite with Vercel Postgres or similar
2. **Set Strong Credentials**: Change default admin username/password
3. **Use Strong JWT Secret**: Generate a secure random string
4. **Enable HTTPS**: Vercel provides HTTPS by default
5. **Monitor Usage**: Set up error tracking and analytics
6. **Backup Database**: Regular backups of admin credentials and settings

