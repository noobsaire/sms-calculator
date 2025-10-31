# Vercel Deployment Guide

This guide explains how to deploy the SMS Calculator application to Vercel.

## Prerequisites

- Vercel account
- GitHub/GitLab/Bitbucket repository (or Vercel CLI)

## Deployment Steps

### 1. Environment Variables

Set the following environment variables in Vercel:

- `ADMIN_USERNAME` - Admin username (default: `admin`)
- `ADMIN_PASSWORD` - Admin password (default: `admin123`)
- `JWT_SECRET` - JWT secret key for token signing
- `NODE_ENV` - Set to `production`
- `DB_PATH` - Optional: Database file path (defaults to `backend/storage/database.db`)

### 2. Database Setup

The application uses SQLite which is compatible with Vercel's serverless functions. The database file will be created automatically on first run.

**Note**: For production, consider using a persistent database service (like Vercel Postgres) instead of SQLite for better reliability.

### 3. Build Configuration

The project is configured for Vercel deployment:

- `vercel.json` - Routing configuration
- `api/index.js` - Serverless function entry point
- Server detects Vercel environment automatically

### 4. Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### 5. Deploy via Vercel Dashboard

1. Import your repository in Vercel dashboard
2. Vercel will auto-detect Node.js
3. Build settings:
   - Framework Preset: Other
   - Build Command: (leave empty)
   - Output Directory: (leave empty)
   - Install Command: `npm install`
4. Add environment variables
5. Deploy

## Important Notes

### Database Persistence

SQLite files in Vercel serverless functions are ephemeral. Consider:

1. Using Vercel Postgres or another managed database
2. Using Vercel Blob Storage for SQLite files
3. Using an external database service

### Static Files

Static files (HTML, CSS, JS) are served by the Express app. Ensure routes in `vercel.json` are correctly configured.

### Serverless Function Limits

- Maximum execution time: 60 seconds (Pro) or 10 seconds (Hobby)
- Memory: 1024 MB
- Request/Response size: 4.5 MB

## Troubleshooting

### Login Page Not Loading

- Check `vercel.json` routes configuration
- Ensure `/login` route is before static file serving
- Check build logs for errors

### Database Issues

- Ensure `backend/storage` directory exists
- Check file permissions
- Consider using external database for production

### API Endpoints Not Working

- Verify `api/index.js` is correctly exporting the Express app
- Check CORS settings
- Verify environment variables are set

## Production Recommendations

1. **Use Managed Database**: Replace SQLite with Vercel Postgres or similar
2. **Set Strong Credentials**: Change default admin username/password
3. **Use Strong JWT Secret**: Generate a secure random string for `JWT_SECRET`
4. **Enable Analytics**: Monitor API usage and performance
5. **Set Up Monitoring**: Configure error tracking and logging

