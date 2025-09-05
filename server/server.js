require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express(); // ✅ Declare app before using it

app.use(cors());
app.use(express.json());

// Import routes AFTER app is declared
const reportRoutes = require('./routes/reportRoutes');
app.use('/api/reports', reportRoutes);

// Connect to MongoD
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Start server
app.listen(5000, () => console.log('Server running on port 5000'));