// require('dotenv').config();
// const express = require('express');
// const bodyParser = require('body-parser');
// const cors = require('cors');
// const sendEmailRoute = require('./routes/send-email');

// const app = express();
// const PORT = process.env.PORT || 3000;

// // CORS Configuration - Production
// const allowedOrigins = process.env.ALLOWED_ORIGINS 
//   ? process.env.ALLOWED_ORIGINS.split(',') 
//   : ['https://twenty2yard.myshopify.com'];

// app.use(cors({
//   origin: '*', // ← Allow all origins (for testing only!)
//   methods: ['GET', 'POST', 'OPTIONS'],
//   allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
// }));

// app.use(bodyParser.json());
// app.use(bodyParser.urlencoded({ extended: true }));

// // Health check endpoints
// app.get('/', (req, res) => {
//   res.json({
//     name: 'Custom Order Mail - Shopify App',
//     status: 'active',
//     version: '1.0.0',
//     timestamp: new Date().toISOString()
//   });
// });

// app.get('/health', (req, res) => {
//   res.status(200).json({ 
//     status: 'healthy', 
//     uptime: process.uptime(),
//     timestamp: new Date().toISOString()
//   });
// });

// // Email endpoint
// app.post('/api/send-email', sendEmailRoute);

// // 404 handler
// app.use((req, res) => {
//   res.status(404).json({
//     success: false,
//     message: `Route ${req.method} ${req.path} not found`
//   });
// });

// // Error handling middleware
// app.use((err, req, res, next) => {
//   console.error('Server Error:', err);
//   res.status(500).json({
//     success: false,
//     message: 'Internal server error. Please try again later.'
//   });
// });

// // Start server
// app.listen(PORT, '0.0.0.0', () => {
//   console.log(`🚀 Server running on port ${PORT}`);
//   console.log(`📧 Email endpoint: /api/send-email`);
//   console.log(`🌍 Allowed origins: * (all origins allowed for testing)`);
// });

require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const sendEmailRoute = require('./routes/send-email');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({
    name: 'Custom Order Mail - Shopify App',
    status: 'active',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'healthy', 
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

app.post('/api/send-email', sendEmailRoute);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.path} not found`
  });
});

app.use((err, req, res, next) => {
  console.error('Server Error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error. Please try again later.'
  });
});

const net = require('net');

app.get('/test-smtp', (req, res) => {
  const socket = net.createConnection(587, 'smtp.gmail.com');
  socket.setTimeout(5000);
  
  socket.on('connect', () => {
    socket.destroy();
    res.json({ success: true, message: 'Port 587 is OPEN - SMTP works!' });
  });
  
  socket.on('error', (err) => {
    res.json({ success: false, message: 'Port 587 BLOCKED: ' + err.message });
  });
  
  socket.on('timeout', () => {
    socket.destroy();
    res.json({ success: false, message: 'Port 587 TIMEOUT - likely blocked' });
  });
});



app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📧 Email endpoint: /api/send-email`);
});