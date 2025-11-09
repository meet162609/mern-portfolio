// backend/index.js
// Import express library
const express = require('express');

// Create an express app
const app = express();

// Define a simple route
app.get('/', (req, res) => {
  res.send('Hello from Express backend!');
});

// A health-check route (good for testing)
app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

// Start the server on port 5000
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`✅ Server running on port ${port}`));

