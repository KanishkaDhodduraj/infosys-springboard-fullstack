const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// 1️⃣ Middleware: Log request info
app.use((req, res, next) => {
  console.log(`${new Date().toLocaleString()} - ${req.method} ${req.url}`);
  next(); // Pass control to next middleware/route
});

// 2️⃣ Middleware: Serve static files from "public"
app.use(express.static(path.join(__dirname, 'public')));

// 3️⃣ Middleware: Example for JSON parsing (built-in)
app.use(express.json());

// Route example
app.get('/hello', (req, res) => {
  res.send('Hello from /hello route 🚀');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});