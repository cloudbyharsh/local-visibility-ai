const express = require('express');
const requireAuth = require('../middleware/requireAuth');
const { mockProfiles } = require('../data/mockData');
const router = express.Router();

function calculateScore(profile) {
  let score = 0;
  score += (profile.rating / 5) * 25;
  score += Math.min(profile.reviewCount / 200, 1) * 25;
  score += Math.min(profile.postFrequency / 7, 1) * 25;
  score += Math.min(profile.photoCount / 100, 1) * 25;
  return Math.round(score);
}

router.get('/', requireAuth, (req, res) => {
  const profiles = mockProfiles.map(p => ({ ...p, visibilityScore: calculateScore(p) }));
  res.json(profiles);
});

router.get('/:id', requireAuth, (req, res) => {
  const profile = mockProfiles.find(p => p.id === req.params.id);
  if (!profile) return res.status(404).json({ error: 'Profile not found' });
  res.json({ ...profile, visibilityScore: calculateScore(profile) });
});

module.exports = router;
