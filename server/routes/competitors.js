const express = require('express');
const requireAuth = require('../middleware/requireAuth');
const { mockCompetitors } = require('../data/mockData');
const router = express.Router();

router.get('/:profileId', requireAuth, (req, res) => {
  const competitors = mockCompetitors[req.params.profileId] || [];
  res.json(competitors);
});

module.exports = router;
