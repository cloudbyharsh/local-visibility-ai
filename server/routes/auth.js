const express = require('express');
const passport = require('passport');
const router = express.Router();

// Demo login - no OAuth required
router.get('/demo', (req, res) => {
  const demoUser = {
    id: 'demo-user-1',
    username: 'demo_user',
    displayName: 'Demo User',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=DU'
  };
  req.login(demoUser, (err) => {
    if (err) return res.status(500).json({ error: 'Login failed' });
    res.redirect('http://localhost:5173/dashboard');
  });
});

router.get('/github', passport.authenticate('github', { scope: ['user:email'] }));

router.get('/github/callback',
  passport.authenticate('github', { failureRedirect: 'http://localhost:5173/login' }),
  (req, res) => res.redirect('http://localhost:5173/dashboard')
);

router.get('/me', (req, res) => {
  if (req.isAuthenticated()) {
    res.json({
      id: req.user.id,
      username: req.user.username,
      displayName: req.user.displayName,
      avatar: req.user.photos?.[0]?.value || req.user.avatar
    });
  } else {
    res.status(401).json({ error: 'Not authenticated' });
  }
});

router.post('/logout', (req, res) => {
  req.logout(() => res.json({ success: true }));
});

module.exports = router;
