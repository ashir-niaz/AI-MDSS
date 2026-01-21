import express from 'express';
import passport from 'passport';

const router = express.Router();

// Start Google OAuth login
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

// Google OAuth callback
router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req, res) => {
    // Successful login, redirect to frontend dashboard
    res.redirect('http://localhost:5173/dashboard');
  }
);

export default router;
