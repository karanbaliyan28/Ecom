// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// --- DATABASE CONNECTION ---
const dbURI = process.env.MONGO_URI;

if (!dbURI) {
  console.error('FATAL ERROR: MONGO_URI is not defined in .env file.');
  process.exit(1); // Exit the application
}

mongoose.connect(dbURI)
  .then(() => console.log('✅ MongoDB successfully connected...'))
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1); // Exit if we can't connect to the DB
  });


// --- API ROUTES ---
// A simple test route to see if the server is alive
app.get('/', (req, res) => {
  res.send('XCom Backend is running!');
});

app.use('/auth', require('./routes/auth'));
app.use('/products', require('./routes/products'));
app.use('/cart', require('./routes/cart'));
app.use('/wishlist', require('./routes/wishlist'));


// --- SERVER LISTENER ---
const PORT =  9001;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
