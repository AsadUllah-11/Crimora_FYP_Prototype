const FIR = require('../models/FIR');
const areas = require('../models/areas');
const crimeTypes = require('../models/crimeTypes');

let firDatabase = [];
let firIdCounter = 1;

/**
 * Generate a random FIR
 */
function generateRandomFIR() {
  const randomArea = areas[Math.floor(Math.random() * areas.length)];
  const randomCrime = crimeTypes[Math.floor(Math.random() * crimeTypes.length)];
  
  // Add some randomness to coordinates within the area (±0.01 degrees)
  const lat = randomArea.lat + (Math.random() - 0.5) * 0.02;
  const lng = randomArea.lng + (Math.random() - 0.5) * 0.02;
  
  const fir = new FIR(
    firIdCounter++,
    { lat, lng },
    randomCrime,
    new Date(),
    randomArea.name
  );
  
  firDatabase.push(fir);
  return fir;
}

/**
 * Get all FIRs
 */
function getAllFIRs() {
  return firDatabase;
}

/**
 * Get FIRs within a specific time range (in minutes)
 */
function getFIRsInTimeRange(minutes = 60) {
  const now = new Date();
  const timeAgo = new Date(now.getTime() - minutes * 60000);
  
  return firDatabase.filter(fir => new Date(fir.timestamp) > timeAgo);
}

/**
 * Get FIRs by area
 */
function getFIRsByArea(areaName) {
  return firDatabase.filter(fir => fir.area === areaName);
}

/**
 * Get FIRs by crime type
 */
function getFIRsByCrimeType(crimeType) {
  return firDatabase.filter(fir => fir.type === crimeType);
}

/**
 * Get heatmap data - aggregated FIR counts by area
 */
function getHeatmapData() {
  const heatmap = {};
  
  areas.forEach(area => {
    const firCount = firDatabase.filter(fir => fir.area === area.name).length;
    heatmap[area.name] = {
      lat: area.lat,
      lng: area.lng,
      count: firCount,
      intensity: Math.min(firCount / 10, 1), // Normalize intensity 0-1
    };
  });
  
  return heatmap;
}

/**
 * Clear all FIRs (for testing)
 */
function clearFIRs() {
  firDatabase = [];
  firIdCounter = 1;
}

module.exports = {
  generateRandomFIR,
  getAllFIRs,
  getFIRsInTimeRange,
  getFIRsByArea,
  getFIRsByCrimeType,
  getHeatmapData,
  clearFIRs,
};
