import express from 'express';
import passport from 'passport';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import marketingRoutes from './routes/marketing.js';
import authRoutes from './routes/auth.js';
import './config/passport.js'; 
import session from 'express-session';



dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.use(session({
  secret: process.env.JWT_SECRET,
  resave: false,
  saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());


// Routes
app.use('/api/marketing', marketingRoutes);
app.use('/api/auth', authRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
