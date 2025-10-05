# Deployment Guide - DankDeals Vendor Portal

## Production URL
**Primary Domain**: https://vendor.dankdealsmn.com

## Netlify Deployment

### Prerequisites
1. Netlify account (sign up at https://netlify.com)
2. GitHub repository connected
3. Supabase production credentials
4. Domain access for `dankdealsmn.com`

### Step 1: Initial Setup

1. **Connect Repository to Netlify**
   ```bash
   # Option A: Deploy via Netlify CLI
   npm install -g netlify-cli
   netlify login
   netlify init

   # Option B: Import from Netlify Dashboard
   # Go to https://app.netlify.com/start
   # Connect your GitHub repository
   ```

2. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Node version: `18`

### Step 2: Environment Variables

Go to Netlify Dashboard → Site Settings → Environment Variables and add:

```bash
# Supabase (REQUIRED)
NEXT_PUBLIC_SUPABASE_URL=https://ralbzuvkyexortqngvxs.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# App Configuration (REQUIRED)
NEXT_PUBLIC_APP_URL=https://vendor.dankdealsmn.com
NODE_ENV=production

# Optional Analytics
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_SENTRY_DSN=https://xxx@xxx.ingest.sentry.io/xxx
```

**⚠️ IMPORTANT**: Never commit actual API keys to the repository!

### Step 3: Domain Configuration

#### A. Add Custom Domain in Netlify
1. Go to: Site Settings → Domain Management → Custom Domains
2. Click "Add custom domain"
3. Enter: `vendor.dankdealsmn.com`
4. Click "Verify"

#### B. Configure DNS Records
Add these DNS records in your domain registrar (where dankdealsmn.com is registered):

**For Subdomain (vendor.dankdealsmn.com):**
```
Type: CNAME
Name: vendor
Value: [your-site-name].netlify.app
TTL: 3600 (or Auto)
```

**Alternative (A Record):**
```
Type: A
Name: vendor
Value: 75.2.60.5 (Netlify Load Balancer)
TTL: 3600
```

#### C. Enable HTTPS
1. Netlify automatically provisions SSL via Let's Encrypt
2. Wait 5-10 minutes for DNS propagation
3. Enable "Force HTTPS" in Domain Settings

### Step 4: Deploy

#### Option A: Automatic Deployment (Recommended)
```bash
# Push to main branch
git add .
git commit -m "Configure for production"
git push origin main

# Netlify automatically deploys on push
```

#### Option B: Manual Deployment
```bash
# Build locally
npm run build

# Deploy via CLI
netlify deploy --prod
```

### Step 5: Verify Deployment

1. **Check Build Logs**
   - Go to: Deploys → [Latest Deploy] → Deploy Log
   - Ensure no errors in build process

2. **Test the Application**
   ```bash
   # Test main URLs
   curl -I https://vendor.dankdealsmn.com
   curl -I https://vendor.dankdealsmn.com/login
   curl -I https://vendor.dankdealsmn.com/dashboard
   ```

3. **Test Authentication**
   - Visit https://vendor.dankdealsmn.com/login
   - Sign in with test vendor credentials
   - Verify redirect to dashboard

4. **Test Database Connection**
   - Verify data loads from Supabase
   - Check browser console for errors
   - Test CRUD operations

### Step 6: Post-Deployment

#### Enable Branch Previews
- Netlify automatically creates preview URLs for PRs
- Format: `deploy-preview-[PR#]--[site-name].netlify.app`

#### Configure Notifications
1. Go to: Site Settings → Build & Deploy → Deploy Notifications
2. Add Slack/Email notifications for:
   - Deploy started
   - Deploy succeeded
   - Deploy failed

#### Set Up Monitoring
1. **Netlify Analytics** (Paid)
   - Real-time visitor data
   - Core Web Vitals

2. **Sentry** (Error Tracking)
   ```bash
   npm install @sentry/nextjs
   npx @sentry/wizard@latest -i nextjs
   ```

3. **Google Analytics** (Free)
   - Add GA4 Measurement ID to environment variables
   - Already configured in the app

## Rollback Strategy

### Quick Rollback
1. Go to: Deploys → [Previous Deploy]
2. Click "Publish deploy"
3. Previous version goes live instantly

### Via CLI
```bash
netlify rollback
```

## Performance Optimizations

Already configured in `next.config.js`:
- ✅ SWC Minification
- ✅ Gzip Compression
- ✅ Image Optimization (AVIF/WebP)
- ✅ Static Asset Caching (1 year)

## Security Headers

Configured in `netlify.toml`:
- ✅ X-Frame-Options: DENY
- ✅ X-Content-Type-Options: nosniff
- ✅ X-XSS-Protection: 1; mode=block
- ✅ Content-Security-Policy (Supabase whitelisted)
- ✅ HTTPS enforcement

## Troubleshooting

### Build Failures

**Error: Module not found**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Error: Environment variable missing**
- Check Netlify Dashboard → Environment Variables
- Ensure all required variables are set

### Runtime Errors

**Database connection failed**
- Verify Supabase URL and keys
- Check Supabase project is not paused
- Verify RLS policies allow vendor access

**Authentication issues**
- Clear cookies and try again
- Check Supabase Auth settings
- Verify redirect URLs in Supabase Dashboard

### DNS Issues

**Domain not resolving**
- Wait 24-48 hours for DNS propagation
- Use `dig vendor.dankdealsmn.com` to check DNS
- Verify CNAME/A record is correct

**SSL certificate not provisioning**
- Ensure DNS is correctly configured
- Wait 5-10 minutes after DNS changes
- Contact Netlify support if issues persist

## Monitoring Commands

```bash
# Check deployment status
netlify status

# View recent deploys
netlify deploy:list

# Open site in browser
netlify open:site

# View logs
netlify logs

# Run local production build
npm run build && npm run start
```

## CI/CD Pipeline

### GitHub Actions (Optional)
Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Netlify

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Type check
        run: npm run type-check

      - name: Lint
        run: npm run lint

      - name: Build
        run: npm run build
        env:
          NEXT_PUBLIC_SUPABASE_URL: ${{ secrets.NEXT_PUBLIC_SUPABASE_URL }}
          NEXT_PUBLIC_SUPABASE_ANON_KEY: ${{ secrets.NEXT_PUBLIC_SUPABASE_ANON_KEY }}
```

## Production Checklist

- [ ] Environment variables set in Netlify
- [ ] Custom domain configured (vendor.dankdealsmn.com)
- [ ] DNS records added
- [ ] HTTPS enabled
- [ ] Deploy notifications configured
- [ ] Error tracking (Sentry) set up
- [ ] Analytics configured
- [ ] Test authentication flow
- [ ] Test all CRUD operations
- [ ] Verify Supabase RLS policies
- [ ] Test on mobile devices
- [ ] Performance audit (Lighthouse)
- [ ] Security audit
- [ ] Backup strategy in place

## Support

- **Netlify Support**: https://answers.netlify.com/
- **Next.js Docs**: https://nextjs.org/docs
- **Supabase Support**: https://supabase.com/support

## Estimated Timeline

1. **Initial Setup**: 15 minutes
2. **DNS Propagation**: 1-48 hours
3. **SSL Provisioning**: 5-10 minutes
4. **Testing**: 30 minutes

**Total**: ~1-2 hours (excluding DNS propagation)

---

Last Updated: 2025-10-05
