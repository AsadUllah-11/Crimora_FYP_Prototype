const express = require('express');
const router = express.Router();
const firDataLoader = require('../utils/firDataLoader');
const multer = require('multer');

// Configure multer for file uploads
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

// Load FIRs from file on startup
firDataLoader.loadFIRsFromFile();

// Get all FIRs
router.get('/', (req, res) => {
  const firs = firDataLoader.getAllFIRs();
  res.json(firs);
});

// Get FIRs in time range (default 60 minutes)
router.get('/time-range/: minutes? ', (req, res) => {
  const minutes = req.params.minutes || 60;
  const firs = firDataLoader.getFIRsInTimeRange(parseInt(minutes));
  res.json(firs);
});

// Get FIRs by area
router.get('/area/:areaName', (req, res) => {
  const firs = firDataLoader.getFIRsByArea(req.params. areaName);
  res.json(firs);
});

// Get FIRs by crime type
router.get('/crime-type/:crimeType', (req, res) => {
  const firs = firDataLoader. getFIRsByCrimeType(req.params.crimeType);
  res.json(firs);
});

// Get heatmap data
router.get('/heatmap/data', (req, res) => {
  const heatmapData = firDataLoader.getHeatmapData();
  res.json(heatmapData);
});

// Get statistics
router.get('/statistics', (req, res) => {
  const stats = firDataLoader.getStatistics();
  res.json(stats);
});

// Add new FIR
router.post('/add', (req, res) => {
  const result = firDataLoader.addFIR(req.body);
  if (result.success) {
    res.json({ message: 'FIR added successfully', fir: result.fir });
  } else {
    res.status(400).json({ message: result.message });
  }
});

// Import FIRs from JSON file upload
router.post('/import', upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const jsonData = req.file.buffer. toString('utf8');
    const result = firDataLoader.importFIRsFromJSON(jsonData);

    if (result.success) {
      res.json({ 
        message: result.message, 
        count: result.count 
      });
    } else {
      res.status(400).json({ message: result.message });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Reload FIRs from file
router.post('/reload', (req, res) => {
  const result = firDataLoader.loadFIRsFromFile();
  if (result.success) {
    res.json({ message: result.message, count: result.count });
  } else {
    res.status(400).json({ message: result.message });
  }
});

// Save current FIRs to file
router. post('/save', (req, res) => {
  const result = firDataLoader.saveFIRsToFile();
  if (result.success) {
    res.json({ message: result.message });
  } else {
    res.status(500).json({ message: result.message });
  }
});

// Clear all FIRs
router.post('/clear', (req, res) => {
  firDataLoader.clearFIRs();
  res.json({ message: 'All FIRs cleared' });
});

module.exports = router;