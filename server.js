const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// CORS headers
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});

// Proxy endpoint
app.post('/api/proxy', async (req, res) => {
  try {
    const { url, method = 'GET' } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    // Validate URL
    let targetUrl;
    try {
      targetUrl = url.startsWith('http') ? url : `https://${url}`;
      new URL(targetUrl);
    } catch (e) {
      return res.status(400).json({ error: 'Invalid URL format' });
    }

    // Make the request with headers that mimic a real browser
    const response = await axios({
      method: method,
      url: targetUrl,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
        'Accept-Encoding': 'gzip, deflate, br',
        'Connection': 'keep-alive',
        'Upgrade-Insecure-Requests': '1'
      },
      maxRedirects: 5,
      timeout: 15000,
      validateStatus: () => true // Accept any status code
    });

    // Process HTML content
    if (response.headers['content-type']?.includes('text/html')) {
      const $ = cheerio.load(response.data);
      
      // Rewrite URLs in the HTML to go through proxy
      $('a[href]').each((i, elem) => {
        const href = $(elem).attr('href');
        if (href && !href.startsWith('#') && !href.startsWith('javascript:')) {
          const absoluteUrl = new URL(href, targetUrl).href;
          $(elem).attr('href', '#');
          $(elem).attr('data-proxy-url', absoluteUrl);
          $(elem).addClass('proxy-link');
        }
      });

      // Add proxy script for link handling
      $('body').append(`
        <script>
          document.addEventListener('click', function(e) {
            if (e.target.classList.contains('proxy-link') || e.target.closest('.proxy-link')) {
              e.preventDefault();
              const link = e.target.classList.contains('proxy-link') ? e.target : e.target.closest('.proxy-link');
              const url = link.getAttribute('data-proxy-url');
              if (url) {
                window.parent.postMessage({ type: 'navigate', url: url }, '*');
              }
            }
          });
        </script>
      `);

      res.json({
        content: $.html(),
        contentType: 'text/html',
        statusCode: response.status,
        url: targetUrl
      });
    } else {
      // For non-HTML content, return as is
      res.json({
        content: response.data,
        contentType: response.headers['content-type'] || 'text/plain',
        statusCode: response.status,
        url: targetUrl
      });
    }

  } catch (error) {
    console.error('Proxy error:', error.message);
    res.status(500).json({ 
      error: 'Failed to fetch the URL', 
      message: error.message,
      details: error.code || 'UNKNOWN_ERROR'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve index.html for all other routes (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Proxy server running on port ${PORT}`);
});
