# 🔓 UNBLOCKER — Web Proxy

A powerful, modern web proxy server for bypassing restrictions and accessing blocked websites. Features a sleek brutalist design and can be deployed on multiple free platforms.

## ✨ Features

- 🌐 **Universal Proxy**: Access any blocked or restricted website
- 🛡️ **Privacy Layer**: Hide your IP address from target websites
- ⚡ **Fast & Lightweight**: Built with Express.js for speed
- 🎨 **Modern UI**: Distinctive brutalist design with smooth animations
- 🚀 **Easy Deployment**: Deploy to Vercel, Railway, Render, or Heroku for free

## 🚀 Quick Start

### Local Development

1. **Install dependencies**:
```bash
npm install
```

2. **Start the server**:
```bash
npm start
```

3. **Open in browser**:
```
http://localhost:3000
```

## 📦 Deployment Options

### Option 1: Vercel (Recommended - Easiest)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

**Steps**:
1. Push this code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy" (no configuration needed!)

**Pros**: Instant deployment, great CDN, zero config
**Cons**: May have timeout limits on long requests

---

### Option 2: Railway

[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/new)

**Steps**:
1. Push code to GitHub
2. Go to [railway.app](https://railway.app)
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Railway will auto-detect Node.js and deploy

**Pros**: Generous free tier, persistent storage, custom domains
**Cons**: Free tier has 500 hours/month limit

---

### Option 3: Render

**Steps**:
1. Push code to GitHub
2. Go to [render.com](https://render.com)
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Render will use `render.yaml` automatically
6. Click "Create Web Service"

**Pros**: 750 hours/month free, auto-deploys on push
**Cons**: Cold starts after inactivity

---

### Option 4: Heroku

**Steps**:
1. Install [Heroku CLI](https://devcenter.heroku.com/articles/heroku-cli)
2. Login: `heroku login`
3. Create app: `heroku create your-proxy-name`
4. Push code: `git push heroku main`
5. Open: `heroku open`

**Pros**: Reliable, well-documented
**Cons**: Free tier discontinued (paid plans only)

---

## 🎯 How to Use

1. Open your deployed proxy URL
2. Enter the website URL you want to access (e.g., `example.com` or `https://example.com`)
3. Click "GO" or press Enter
4. The website will load through the proxy

## ⚙️ Technical Details

**Backend**:
- Node.js + Express.js
- Axios for HTTP requests
- Cheerio for HTML parsing and URL rewriting

**Frontend**:
- Pure HTML/CSS/JavaScript
- Custom brutalist design with animations
- Responsive and mobile-friendly

**Features**:
- Automatic URL rewriting for links
- Support for most websites
- Browser-like headers to avoid detection
- Error handling with user-friendly messages

## 📁 Project Structure

```
.
├── server.js           # Main Express server
├── package.json        # Dependencies
├── public/
│   └── index.html      # Frontend UI
├── vercel.json         # Vercel config
├── railway.json        # Railway config
├── render.yaml         # Render config
└── Procfile            # Heroku config
```

## 🔧 Environment Variables

No environment variables required! The app works out of the box.

Optional:
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment mode (development/production)

## ⚠️ Important Notes

- **Educational purposes only**: Use responsibly
- **Respect website ToS**: Don't bypass paywalls or access unauthorized content
- **Legal considerations**: Check your local laws regarding proxy usage
- **Rate limiting**: Some free tiers have bandwidth/request limits
- **Some sites may block proxies**: Not all websites will work

## 🐛 Troubleshooting

**Issue**: Website doesn't load
- **Solution**: Some sites block proxy requests. Try a different site or add more browser headers.

**Issue**: "Failed to fetch URL" error
- **Solution**: Check if the URL is correct and the target site is online.

**Issue**: Links don't work inside proxied page
- **Solution**: This is a limitation of HTML rewriting. Direct navigation works best.

## 🛠️ Customization

**Change the design**:
- Edit `/public/index.html` (CSS is embedded in `<style>` tags)

**Add more features**:
- Modify `server.js` to add authentication, caching, etc.

**Enable HTTPS support**:
- Most deployment platforms handle SSL automatically

## 📊 Performance Tips

1. **Use a CDN**: Vercel and Netlify provide this automatically
2. **Enable caching**: Add caching headers in server.js
3. **Optimize images**: Compress assets before deployment
4. **Monitor usage**: Check your deployment platform's analytics

## 🌐 Recommended Deployment Platform

**For beginners**: Vercel (one-click deploy, zero config)
**For advanced users**: Railway (more control, better free tier)
**For high traffic**: Consider paid hosting or VPS

## 📝 License

MIT License - feel free to modify and use as you wish.

## 🙏 Credits

Built with Express.js, Axios, and Cheerio.
Designed with brutalist aesthetics for maximum impact.

---

**Ready to deploy?** Choose your platform above and get started in minutes! 🚀
