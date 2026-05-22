# 🚀 Quick Deployment Guide

## Fastest Way to Deploy (5 minutes)

### Method 1: Vercel (Easiest - RECOMMENDED)

1. **Create a GitHub account** (if you don't have one): https://github.com
2. **Create a new repository**:
   - Go to https://github.com/new
   - Name it: `web-proxy` (or anything you want)
   - Make it Public or Private
   - Click "Create repository"

3. **Upload your code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/web-proxy.git
   git push -u origin main
   ```
   
   **OR** use GitHub's web interface:
   - Click "uploading an existing file"
   - Drag all your project files
   - Click "Commit changes"

4. **Deploy to Vercel**:
   - Go to https://vercel.com
   - Sign up with GitHub (it's free)
   - Click "Add New Project"
   - Import your `web-proxy` repository
   - Click "Deploy" (no configuration needed!)
   - Wait 2 minutes
   - Done! You'll get a URL like `https://web-proxy-xyz.vercel.app`

---

### Method 2: Railway (Most Features)

1. **Push code to GitHub** (see Vercel steps 1-3 above)

2. **Deploy to Railway**:
   - Go to https://railway.app
   - Sign up with GitHub (free $5/month credit)
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
   - Railway auto-detects Node.js
   - Click "Deploy"
   - Wait 3 minutes
   - Click "Generate Domain" to get your URL

**Benefits**: 500 hours/month free, better for high traffic

---

### Method 3: Render (Most Reliable)

1. **Push code to GitHub** (see Vercel steps 1-3 above)

2. **Deploy to Render**:
   - Go to https://render.com
   - Sign up (free account)
   - Click "New +" → "Web Service"
   - Connect your GitHub account
   - Select your repository
   - Render detects the `render.yaml` file automatically
   - Click "Create Web Service"
   - Wait 5 minutes
   - You'll get a URL like `https://web-proxy.onrender.com`

**Benefits**: 750 hours/month free, good reliability

---

### Method 4: Without GitHub (Local/Manual)

If you don't want to use GitHub:

**Option A: Use Railway CLI**
```bash
npm install -g @railway/cli
railway login
railway init
railway up
railway domain
```

**Option B: Use Render with Zip Upload**
- Zip your entire project folder
- Go to Render → New Web Service
- Choose "Deploy an existing image" → Upload your zip
- Configure build: `npm install`
- Configure start: `npm start`

---

## Testing Your Deployment

1. Visit your deployment URL
2. You should see the UNBLOCKER interface
3. Try entering: `example.com`
4. Click "GO"
5. If it loads, you're done! 🎉

---

## Common Issues & Fixes

### Issue: "Application Error" on Vercel
**Fix**: Check Vercel logs. May need to increase timeout or use Railway instead.

### Issue: Site loads but no content shows
**Fix**: Check browser console (F12). Might be CORS issue - ensure deployment is using HTTPS.

### Issue: "Cold start" delay (Render)
**Fix**: Normal on free tier. Site wakes up after first request.

### Issue: Free tier limits exceeded
**Fix**: 
- Vercel: Unlimited requests but 10s timeout
- Railway: 500 hours/month (about 21 days)
- Render: 750 hours/month (about 31 days)

Consider upgrading or switching platforms if limits hit.

---

## Pro Tips

1. **Custom Domain**: All platforms support custom domains (free)
2. **Environment Variables**: Set in platform dashboard if needed
3. **Auto-Deploy**: Enable in settings to auto-deploy on git push
4. **Monitoring**: Check logs in your platform's dashboard
5. **HTTPS**: All platforms provide free SSL certificates

---

## Which Platform Should I Choose?

| Platform | Best For | Limits |
|----------|----------|--------|
| **Vercel** | Quick deploy, beginners | 10s timeout |
| **Railway** | High traffic, more control | 500 hrs/mo |
| **Render** | Reliability, uptime | 750 hrs/mo |
| **Heroku** | Legacy projects | Paid only |

**Recommendation**: Start with **Vercel** for simplicity, switch to **Railway** if you need more.

---

## Need Help?

1. Check the main README.md
2. Check platform documentation:
   - Vercel: https://vercel.com/docs
   - Railway: https://docs.railway.app
   - Render: https://render.com/docs

3. Common fixes:
   - Clear browser cache
   - Check deployment logs
   - Verify all files uploaded
   - Ensure package.json is correct

---

**You're all set!** Your proxy should be live and ready to use. 🚀
