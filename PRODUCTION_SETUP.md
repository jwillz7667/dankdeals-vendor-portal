# Quick Production Setup Guide

## Deploy to Netlify in 5 Steps

### 1. Push to GitHub
```bash
git add .
git commit -m "Production ready"
git push origin main
```

### 2. Import to Netlify
1. Go to https://app.netlify.com/start
2. Click "Import from Git"
3. Select your repository
4. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`

### 3. Set Environment Variables
In Netlify Dashboard → Site Settings → Environment Variables, add:

```
NEXT_PUBLIC_SUPABASE_URL=https://ralbzuvkyexortqngvxs.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJhbGJ6dXZreWV4b3J0cW5ndnhzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTEzOTk3NzEsImV4cCI6MjA2Njk3NTc3MX0.QRWwsrZGHY4HLFOlRpygtJDDd1DAJ2rBwDOt1e1m-sA
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJhbGJ6dXZreWV4b3J0cW5ndnhzIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MTM5OTc3MSwiZXhwIjoyMDY2OTc1NzcxfQ.LoSY_0ZD_oGkYac1-HP6A56OxluBEZfUN7EE_-0yCTo
NEXT_PUBLIC_APP_URL=https://vendor.dankdealsmn.com
NODE_ENV=production
```

### 4. Configure Domain
**In Netlify:**
1. Site Settings → Domain Management
2. Add custom domain: `vendor.dankdealsmn.com`

**In your DNS provider:**
Add CNAME record:
```
Type: CNAME
Name: vendor
Value: [your-site-name].netlify.app
```

### 5. Deploy!
Click "Deploy site" - Done! 🚀

---

## Post-Deployment

### Test Your Deployment
```bash
# Check if site is live
curl -I https://vendor.dankdealsmn.com

# Test login page
curl -I https://vendor.dankdealsmn.com/login
```

### Enable HTTPS (Automatic)
Netlify automatically provisions SSL via Let's Encrypt.
Enable "Force HTTPS" in Domain Settings.

---

## Need More Details?
See full `DEPLOYMENT.md` for:
- DNS configuration details
- Rollback strategies
- Monitoring setup
- Troubleshooting guide
- CI/CD pipeline
