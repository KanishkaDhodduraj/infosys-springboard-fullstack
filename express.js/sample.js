const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Enable serving static files from "public" folder
app.use(express.static(path.join(__dirname, 'public')));

// Optional: root route to send index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});