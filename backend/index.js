require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const port = process.env.PORT || 5000;

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

// Create client conditionally so it doesn't crash if env vars are missing during dev
const supabase = (supabaseUrl && supabaseKey && supabaseUrl !== 'YOUR_SUPABASE_URL_HERE') 
  ? createClient(supabaseUrl, supabaseKey) 
  : null;

const allowedOrigins = [
  'http://localhost:5173',
  'https://portfolio-inoyl9oya-piyush-shuklas-projects-0b02d323.vercel.app'
];

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  }
}));
app.use(express.json());

// API Route for Contact Form
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;

  // Simple validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }
  
  if (!supabase) {
    return res.status(500).json({ error: 'Database connection not configured.' });
  }

  try {
    const { data, error } = await supabase
      .from('messages')
      .insert([
        { name, email, message }
      ]);

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ error: 'Failed to save message.' });
    }

    return res.status(200).json({ success: true, message: 'Message received successfully.' });
  } catch (err) {
    console.error('Server error:', err);
    return res.status(500).json({ error: 'An internal server error occurred.' });
  }
});

app.listen(port, () => {
  console.log(`Backend server running on port ${port}`);
});
