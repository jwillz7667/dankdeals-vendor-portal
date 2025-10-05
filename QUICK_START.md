# Quick Start - DankDeals Vendor Portal

## Local Development

```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env.local

# Add your Supabase credentials to .env.local
# Then run:
npm run dev

# Open http://localhost:3000
```

## Deploy to Production

### Option 1: Netlify (Recommended) 🚀

```bash
# 1. Push to GitHub
git add .
git commit -m "Ready for production"
git push origin main

# 2. Import to Netlify
# Visit: https://app.netlify.com/start
# Connect your GitHub repo
# Build settings are auto-configured!

# 3. Add Environment Variables
# In Netlify Dashboard, add the variables from NETLIFY_CHECKLIST.md

# 4. Configure Domain
# Add CNAME: vendor → your-site.netlify.app
# See NETLIFY_CHECKLIST.md for details
```

### Option 2: Netlify CLI

```bash
# Install CLI
npm install -g netlify-cli
netlify login

# Deploy
netlify init
netlify deploy --prod
```

## Production URLs

- **Vendor Portal**: https://vendor.dankdealsmn.com
- **Main Site**: https://dankdealsmn.com
- **Customer App**: iOS App Store
- **Courier App**: iOS App Store

## Documentation

- `README.md` - Full project documentation
- `DEPLOYMENT.md` - Detailed deployment guide
- `NETLIFY_CHECKLIST.md` - Step-by-step Netlify setup
- `PRODUCTION_SETUP.md` - Quick 5-step guide
- `.claude/CLAUDE.md` - Architecture & development guide

## Need Help?

1. Check `DEPLOYMENT.md` troubleshooting section
2. Review Netlify build logs
3. Check Supabase dashboard
4. Open an issue on GitHub

---

Built with Next.js 14, React 18, TypeScript, Supabase, and Tailwind CSS
