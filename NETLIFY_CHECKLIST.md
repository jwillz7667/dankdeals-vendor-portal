# Netlify Deployment Checklist

## Pre-Deployment ✅
- [x] Production build tested (`npm run build`)
- [x] Environment variables documented
- [x] netlify.toml configured
- [x] Security headers configured
- [x] robots.txt created (blocks search engines)
- [x] Domain subdomain planned: vendor.dankdealsmn.com
- [x] .gitignore updated
- [ ] GitHub repository created

## Netlify Setup Steps

### 1. Connect Repository
- [ ] Push code to GitHub
- [ ] Go to https://app.netlify.com
- [ ] Click "Add new site" → "Import an existing project"
- [ ] Select GitHub and authorize
- [ ] Choose your repository

### 2. Configure Build
Build settings are auto-detected from `netlify.toml`:
- Build command: `npm run build`
- Publish directory: `.next`
- Node version: 18

Just click "Deploy site"!

### 3. Add Environment Variables
Go to: Site Settings → Environment Variables → Add a variable

**Copy these exactly:**
```
NEXT_PUBLIC_SUPABASE_URL=https://ralbzuvkyexortqngvxs.supabase.co

NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJhbGJ6dXZreWV4b3J0cW5ndnhzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTEzOTk3NzEsImV4cCI6MjA2Njk3NTc3MX0.QRWwsrZGHY4HLFOlRpygtJDDd1DAJ2rBwDOt1e1m-sA

SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJhbGJ6dXZreWV4b3J0cW5ndnhzIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MTM5OTc3MSwiZXhwIjoyMDY2OTc1NzcxfQ.LoSY_0ZD_oGkYac1-HP6A56OxluBEZfUN7EE_-0yCTo

NEXT_PUBLIC_APP_URL=https://vendor.dankdealsmn.com

NODE_ENV=production
```

### 4. Configure Custom Domain
**In Netlify Dashboard:**
- [ ] Go to: Site Settings → Domain Management
- [ ] Click "Add custom domain"
- [ ] Enter: `vendor.dankdealsmn.com`
- [ ] Click "Verify"

**In Your DNS Provider (where dankdealsmn.com is registered):**
Add this DNS record:
```
Type: CNAME
Name: vendor
Value: [your-site-name].netlify.app
TTL: 3600 (or Auto)
```

Example:
```
Type: CNAME
Name: vendor
Value: dankdeals-vendor-portal.netlify.app
TTL: 3600
```

### 5. Enable HTTPS
- [ ] Wait 5-10 minutes for DNS propagation
- [ ] Netlify will automatically provision SSL (Let's Encrypt)
- [ ] In Domain Settings, enable "Force HTTPS"

### 6. Configure Supabase Redirect URLs
**In Supabase Dashboard:**
- [ ] Go to: Authentication → URL Configuration
- [ ] Add to "Site URL": `https://vendor.dankdealsmn.com`
- [ ] Add to "Redirect URLs":
  - `https://vendor.dankdealsmn.com/auth/callback`
  - `https://vendor.dankdealsmn.com/login`

### 7. Test Deployment
- [ ] Visit: https://vendor.dankdealsmn.com
- [ ] Should redirect to /login (not authenticated)
- [ ] Test login with vendor credentials
- [ ] Verify dashboard loads
- [ ] Test creating/viewing products
- [ ] Test viewing orders
- [ ] Check browser console for errors

### 8. Post-Deployment
- [ ] Enable deploy notifications (Slack/Email)
- [ ] Set up error tracking (optional - Sentry)
- [ ] Set up analytics (optional - GA4)
- [ ] Run Lighthouse audit
- [ ] Test on mobile devices
- [ ] Share URL with team

## Useful Commands

```bash
# Install Netlify CLI (optional)
npm install -g netlify-cli
netlify login

# Link to existing site
netlify link

# Deploy manually
netlify deploy --prod

# Open site in browser
netlify open:site

# View logs
netlify logs
```

## Troubleshooting

### Build Fails
1. Check build logs in Netlify
2. Verify all environment variables are set
3. Try building locally: `npm run build`

### Domain Not Working
1. Check DNS records are correct
2. Wait up to 48 hours for DNS propagation
3. Use `dig vendor.dankdealsmn.com` to verify DNS

### Login Not Working
1. Verify Supabase redirect URLs include production domain
2. Check browser console for errors
3. Verify environment variables in Netlify

### Images Not Loading
1. Check Supabase Storage bucket is public
2. Verify image URLs in browser network tab
3. Check CSP headers in netlify.toml

## Success Criteria
- ✅ Site loads at https://vendor.dankdealsmn.com
- ✅ HTTPS is enforced (no warnings)
- ✅ Login works
- ✅ Dashboard loads with data
- ✅ No console errors
- ✅ Mobile responsive
- ✅ Performance score > 80 (Lighthouse)

---

**Estimated Time**: 30-60 minutes (excluding DNS propagation)
**DNS Propagation**: 1-48 hours
