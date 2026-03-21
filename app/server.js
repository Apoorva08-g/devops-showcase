const express = require('express');
const path = require('path');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime().toFixed(2) + 's' });
});

app.get('/api/info', (req, res) => {
  res.json({
    hostname: os.hostname(),
    platform: os.platform(),
    nodeVersion: process.version,
    uptime: process.uptime().toFixed(2),
    memory: {
      total: (os.totalmem() / 1024 / 1024).toFixed(0) + ' MB',
      free: (os.freemem() / 1024 / 1024).toFixed(0) + ' MB',
    },
    environment: process.env.NODE_ENV || 'development',
    port: PORT,
    containerized: process.env.CONTAINERIZED || 'false',
  });
});

app.listen(PORT, () => {
  console.log(`[devops-showcase] Server running on port ${PORT}`);
});

module.exports = app;
