require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./config/db');
const authRoutes = require('./routes/authRoutes'); 
const playgroundRoutes = require('./routes/playgroundRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();

// Middleware
app.use(cors()); // Allows the frontend to talk to the backend
app.use(express.json()); // Allows us to read JSON data from requests
app.use('/api/auth', authRoutes);
app.use('/api/playgrounds', playgroundRoutes);
app.use('/api/bookings', bookingRoutes);

// A simple test route
app.get('/', (req, res) => {
  res.send('PlayField Backend is running!');
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});