const express = require('express');
const router = express.Router();
const areas = require('../models/areas');

// Get all areas
router.get('/', (req, res) => {
  res.json(areas);
});

// Get a specific area by ID
router.get('/:id', (req, res) => {
  const area = areas.find(a => a.id === parseInt(req.params.id));
  if (!area) {
    return res.status(404).json({ message: 'Area not found' });
  }
  res.json(area);
});

module.exports = router;
