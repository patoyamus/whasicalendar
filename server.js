const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Health check
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

// Root
app.get('/', (req, res) => {
  res.status(200).send('Calendar Proxy - www.whasi.io ✅');
});

// Proxy para /calendar/*
app.use('/calendar', createProxyMiddleware({
  target: 'https://dngfwpibykkjcxjrmitn.supabase.co/functions/v1',
  changeOrigin: true,
  pathRewrite: {
    '^/calendar': '/calendar'
  },
  onProxyReq: (proxyReq, req, res) => {
    console.log(`[PROXY] → ${req.method} ${req.url}`);
    console.log(`[TARGET] → https://dngfwpibykkjcxjrmitn.supabase.co/functions/v1${req.url}`);
  },
  onProxyRes: (proxyRes, req, res) => {
    console.log(`[RESPONSE] ← ${proxyRes.statusCode} for ${req.url}`);
  },
  onError: (err, req, res) => {
    console.error('[ERROR] Proxy error:', err.message);
    res.status(500).json({ 
      error: 'Proxy error',
      message: err.message,
      url: req.url
    });
  },
  // Configuración SSL
  secure: true,
  // Headers adicionales
  headers: {
    'X-Forwarded-Host': 'www.whasi.io'
  }
}));

// Manejo de rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.originalUrl} not found`,
    availableRoutes: [
      '/',
      '/health',
      '/calendar/:phoneNumber.ics?token=:token'
    ]
  });
});

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error('[GLOBAL ERROR]', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log('='.repeat(50));
  console.log(`✅ Whasi Calendar Proxy Server`);
  console.log(`📡 Running on: http://0.0.0.0:${PORT}`);
  console.log(`🌐 Domain: www.whasi.io`);
  console.log(`📅 Calendar endpoint: /calendar/:phoneNumber.ics?token=:token`);
  console.log(`❤️  Health check: /health`);
  console.log('='.repeat(50));
});

// Manejo de señales para shutdown graceful
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully...');
  process.exit(0);
});
