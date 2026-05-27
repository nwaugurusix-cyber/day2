require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require('./route/authRoutes');

connectDB();

const app = express();

app.use(express.json()); // Middleware to parse JSON bodies

app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});