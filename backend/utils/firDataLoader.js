const fs = require('fs');
const path = require('path');
const FIR = require('../models/FIR');
const areas = require('../models/areas');
const crimeTypes = require('../models/crimeTypes');

let firDatabase = [];
let firIdCounter = 1;

/**
 * Load FIRs from JSON file
 */
function loadFIRsFromFile(filePath = null) {
  try {
    const dataPath = filePath || path.join(__dirname, '../data/sample-firs.json');
    
    if (!fs.existsSync(dataPath)) {
      console.log('No FIR data file found.  Creating empty database.');
      return { success: false, message: 'No data file found' };
    }

    const rawData = fs.readFileSync(dataPath, 'utf8');
    const firs = JSON.parse(rawData);

    // Clear existing data
    firDatabase = [];
    
    // Load FIRs and convert to FIR objects
    firs. forEach(firData => {
      const fir = new FIR(
        firData.id,
        firData.location,
        firData.type,
        new Date(firData.timestamp),
        firData.area
      );
      
      // Add additional fields if present
      if (firData.description) fir.description = firData.description;
      if (firData.reportedBy) fir.reportedBy = firData. reportedBy;
      if (firData.status) fir.status = firData.status;
      
      firDatabase.push(fir);
      
      // Update counter
      if (firData.id >= firIdCounter) {
        firIdCounter = firData.id + 1;
      }
    });

    console.log(`✅ Loaded ${firDatabase.length} FIRs from file`);
    return { 
      success: true, 
      message: `Loaded ${firDatabase.length} FIRs successfully`,
      count: firDatabase.length 
    };
    
  } catch (error) {
    console.error('Error loading FIRs from file:', error);
    return { success: false, message: error.message };
  }
}

/**
 * Save FIRs to JSON file
 */
function saveFIRsToFile(filePath = null) {
  try {
    const dataPath = filePath || path.join(__dirname, '../data/firs-backup.json');
    const dirPath = path.dirname(dataPath);

    // Create directory if it doesn't exist
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }

    const jsonData = JSON.stringify(firDatabase, null, 2);
    fs.writeFileSync(dataPath, jsonData, 'utf8');

    console.log(`✅ Saved ${firDatabase.length} FIRs to file`);
    return { 
      success: true, 
      message: `Saved ${firDatabase.length} FIRs successfully` 
    };
    
  } catch (error) {
    console.error('Error saving FIRs to file:', error);
    return { success: false, message: error.message };
  }
}

/**
 * Add new FIR
 */
function addFIR(firData) {
  try {
    const fir = new FIR(
      firIdCounter++,
      firData. location,
      firData.type,
      new Date(),
      firData.area
    );

    if (firData.description) fir.description = firData.description;
    if (firData.reportedBy) fir.reportedBy = firData.reportedBy;
    if (firData. status) fir.status = firData.status;

    firDatabase.push(fir);
    
    // Auto-save to backup file
    saveFIRsToFile();
    
    return { success: true, fir: fir };
  } catch (error) {
    console.error('Error adding FIR:', error);
    return { success: false, message: error. message };
  }
}

/**
 * Import FIRs from uploaded file
 */
function importFIRsFromJSON(jsonData) {
  try {
    const firs = JSON.parse(jsonData);
    
    if (!Array.isArray(firs)) {
      throw new Error('Invalid data format.  Expected an array of FIRs.');
    }

    let importedCount = 0;
    
    firs.forEach(firData => {
      const fir = new FIR(
        firIdCounter++,
        firData. location,
        firData.type,
        new Date(firData.timestamp || Date.now()),
        firData.area
      );
      
      if (firData. description) fir.description = firData.description;
      if (firData.reportedBy) fir.reportedBy = firData.reportedBy;
      if (firData.status) fir.status = firData.status;
      
      firDatabase.push(fir);
      importedCount++;
    });

    saveFIRsToFile();
    
    return { 
      success: true, 
      message: `Imported ${importedCount} FIRs successfully`,
      count: importedCount 
    };
    
  } catch (error) {
    console.error('Error importing FIRs:', error);
    return { success: false, message: error.message };
  }
}

/**
 * Get all FIRs
 */
function getAllFIRs() {
  return firDatabase;
}

/**
 * Get FIRs in time range (in minutes)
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
  return firDatabase. filter(fir => fir. type === crimeType);
}

/**
 * Get heatmap data - aggregated FIR counts by area
 */
function getHeatmapData() {
  const heatmap = {};
  
  areas.forEach(area => {
    const firCount = firDatabase.filter(fir => fir.area === area. name).length;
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
 * Clear all FIRs
 */
function clearFIRs() {
  firDatabase = [];
  firIdCounter = 1;
  saveFIRsToFile(); // Save empty state
}

/**
 * Get statistics
 */
function getStatistics() {
  const stats = {
    total: firDatabase.length,
    byType: {},
    byArea: {},
    byStatus: {},
    recent24h: 0
  };

  const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

  firDatabase.forEach(fir => {
    // Count by type
    stats.byType[fir.type] = (stats.byType[fir.type] || 0) + 1;
    
    // Count by area
    stats.byArea[fir.area] = (stats.byArea[fir.area] || 0) + 1;
    
    // Count by status
    const status = fir.status || 'Unknown';
    stats.byStatus[status] = (stats.byStatus[status] || 0) + 1;
    
    // Count recent
    if (new Date(fir.timestamp) > twentyFourHoursAgo) {
      stats.recent24h++;
    }
  });

  return stats;
}

module.exports = {
  loadFIRsFromFile,
  saveFIRsToFile,
  addFIR,
  importFIRsFromJSON,
  getAllFIRs,
  getFIRsInTimeRange,
  getFIRsByArea,
  getFIRsByCrimeType,
  getHeatmapData,
  clearFIRs,
  getStatistics
};