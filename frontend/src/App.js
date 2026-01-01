import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MapComponent from './components/MapComponent';
import CrimeStats from './components/CrimeStats';
import FIRTable from './components/FIRTable';
import AIPrediction from './components/AIPrediction';
import './App.css';

function App() {
  const [areas, setAreas] = useState([]);
  const [firs, setFirs] = useState([]);
  const [heatmapData, setHeatmapData] = useState({});
  const [loading, setLoading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');
  const [currentView, setCurrentView] = useState('map'); // 'map', 'table', 'ai'

  // Fetch data on mount
  useEffect(() => {
    fetchAreas();
    fetchHeatmapData();
  }, []);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const refreshInterval = setInterval(fetchHeatmapData, 30000);
    return () => clearInterval(refreshInterval);
  }, []);

  const fetchAreas = async () => {
    try {
      const response = await axios.get('/api/areas');
      setAreas(response. data);
    } catch (error) {
      console.error('Error fetching areas:', error);
      alert('Error connecting to backend.  Make sure it\'s running on port 5000');
    }
  };

  const fetchFIRs = async () => {
    try {
      const response = await axios.get('/api/firs');
      setFirs(response.data);
    } catch (error) {
      console.error('Error fetching FIRs:', error);
    }
  };

  const fetchHeatmapData = async () => {
    try {
      const response = await axios.get('/api/firs/heatmap/data');
      setHeatmapData(response.data);
      fetchFIRs();
    } catch (error) {
      console.error('Error fetching heatmap data:', error);
    }
  };

  const handleReloadData = async () => {
    try {
      setLoading(true);
      const response = await axios.post('/api/firs/reload');
      setUploadStatus(response.data.message);
      await fetchHeatmapData();
      setTimeout(() => setUploadStatus(''), 3000);
    } catch (error) {
      console.error('Error reloading data:', error);
      setUploadStatus('Error reloading data');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (event) => {
    const file = event. target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      setLoading(true);
      const response = await axios.post('/api/firs/import', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setUploadStatus(response.data.message);
      await fetchHeatmapData();
      setTimeout(() => setUploadStatus(''), 3000);
    } catch (error) {
      console.error('Error uploading file:', error);
      setUploadStatus('Error uploading file');
    } finally {
      setLoading(false);
      event.target.value = '';
    }
  };

  const handleClearFIRs = async () => {
    if (! window.confirm('Are you sure you want to clear all FIRs? ')) return;

    try {
      await axios.post('/api/firs/clear');
      setFirs([]);
      setHeatmapData({});
    } catch (error) {
      console.error('Error clearing FIRs:', error);
    }
  };

  return (
    <div className="App">
      {/* HEADER */}
      <header className="App-header">
        <div className="header-content">
          <div className="header-text">
            <h1>
              <span className="logo-icon">🚔</span>
              <span className="logo-text">CRIMORA</span>
            </h1>
            <p>Real-time Crime Tracking System for Lahore, Pakistan</p>
          </div>
          <div className="header-stats">
            <div className="stat-badge">
              <span className="stat-value">{firs.length}</span>
              <span className="stat-label">FIRs</span>
            </div>
            <div className="stat-badge">
              <span className="stat-value">{areas.length}</span>
              <span className="stat-label">Areas</span>
            </div>
          </div>
        </div>
      </header>

      {/* VIEW TOGGLE */}
      <div className="view-toggle">
        <button 
          className={`toggle-btn ${currentView === 'map' ? 'active' :  ''}`}
          onClick={() => setCurrentView('map')}
        >
          <span className="btn-icon">🗺️</span>
          Map View
        </button>
        <button 
          className={`toggle-btn ${currentView === 'table' ? 'active' :  ''}`}
          onClick={() => setCurrentView('table')}
        >
          <span className="btn-icon">📊</span>
          Table View
        </button>
        <button 
          className={`toggle-btn ${currentView === 'ai' ?  'active' : ''}`}
          onClick={() => setCurrentView('ai')}
        >
          <span className="btn-icon">🤖</span>
          AI Prediction
        </button>
      </div>

      {/* CONTROLS */}
      <div className="controls">
        <div className="control-group">
          <button 
            onClick={handleReloadData}
            className="control-btn"
            disabled={loading}
            title="Reload FIRs from data file"
          >
            <span className="btn-icon">🔄</span>
            {loading ? 'Loading...' : 'Reload Data'}
          </button>
          
          <label className="control-btn upload-btn" title="Upload JSON file with FIRs">
            <span className="btn-icon">📁</span>
            Import File
            <input 
              type="file" 
              accept=".json"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
              disabled={loading}
            />
          </label>
        </div>

        <div className="control-group">
          {uploadStatus && (
            <span className="status-message">
              {uploadStatus}
            </span>
          )}
          <button 
            onClick={handleClearFIRs} 
            className="control-btn clear"
            title="Clear all FIRs"
          >
            <span className="btn-icon">🗑</span>
            Clear All
          </button>
        </div>
      </div>

      {/* MAIN CONTENT - CONDITIONAL RENDERING */}
      {currentView === 'map' ? (
        <div className="main-content">
          <MapComponent 
            areas={areas} 
            heatmapData={heatmapData} 
            firs={firs} 
          />
          <CrimeStats 
            firs={firs} 
            areas={areas} 
          />
        </div>
      ) : currentView === 'table' ? (
        <div className="table-view">
          <FIRTable firs={firs} />
        </div>
      ) : (
        <div className="ai-view">
          <AIPrediction firs={firs} areas={areas} />
        </div>
      )}
    </div>
  );
}

export default App;