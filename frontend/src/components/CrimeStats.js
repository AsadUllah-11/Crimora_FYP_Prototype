import React, { useState, useEffect } from 'react';
import './CrimeStats.css';

function CrimeStats({ firs, areas }) {
  const [crimeByType, setCrimeByType] = useState({});
  const [crimeByArea, setCrimeByArea] = useState({});
  const [topAreas, setTopAreas] = useState([]);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    calculateStats();
    setLastUpdate(new Date());
  }, [firs]);

  const calculateStats = () => {
    // Crime count by type
    const byType = {};
    firs.forEach(fir => {
      byType[fir.type] = (byType[fir.type] || 0) + 1;
    });
    setCrimeByType(byType);

    // Crime count by area with full area data
    const byArea = {};
    firs.forEach(fir => {
      byArea[fir.area] = (byArea[fir.area] || 0) + 1;
    });
    setCrimeByArea(byArea);

    // Top 5 areas with area info
    const sorted = Object.entries(byArea)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
    setTopAreas(sorted);
  };

  const totalFIRs = firs.length;

  return (
    <div className="stats-panel">
      <div className="stats-header">
        <div className="stats-title">
          <h2>📊 Crime Statistics</h2>
          <span className="update-time">Updated: {lastUpdate.toLocaleTimeString()}</span>
        </div>
        <div className="total-firs">
          <span className="total-count">{totalFIRs}</span>
          <span className="total-label">FIRs</span>
        </div>
      </div>

      <div className="stats-section">
        <h3>Crime Type Distribution</h3>
        <div className="crime-type-list">
          {Object.entries(crimeByType).length === 0 ? (
            <p className="no-data">⏳ Waiting for crime data...</p>
          ) : (
            Object.entries(crimeByType)
              .sort((a, b) => b[1] - a[1])
              .map(([type, count], index) => {
                const percentage = ((count / totalFIRs) * 100).toFixed(1);
                return (
                  <div key={index} className="crime-item">
                    <div className="crime-info">
                      <span className="crime-type">{type}</span>
                      <span className="crime-percentage">{percentage}%</span>
                    </div>
                    <div className="crime-bar">
                      <div 
                        className="crime-bar-fill" 
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <span className="crime-count">{count}</span>
                  </div>
                );
              })
          )}
        </div>
      </div>

      <div className="stats-section">
        <h3>🔴 Crime Hotspots (Top 5)</h3>
        <div className="hotspot-list">
          {topAreas.length === 0 ? (
            <p className="no-data">⏳ No hotspots yet...</p>
          ) : (
            topAreas.map(([area, count], index) => {
              const areaObj = areas.find(a => a.name === area);
              const maxCrimes = Math.max(...topAreas.map(a => a[1]));
              const intensity = (count / maxCrimes) * 100;
              
              return (
                <div key={index} className="hotspot-item">
                  <div className="hotspot-rank">#{index + 1}</div>
                  <div className="hotspot-details">
                    <div className="hotspot-name">{area}</div>
                    <div className="hotspot-bar">
                      <div 
                        className="hotspot-bar-fill" 
                        style={{ width: `${intensity}%` }}
                      ></div>
                    </div>
                  </div>
                  <span className="hotspot-count">{count}</span>
                </div>
              );
            })
          )}
        </div>
      </div>

      <div className="stats-footer">
        <p>🔄 Updates every 10 seconds</p>
        <p>Total Areas: {areas.length}</p>
      </div>
    </div>
  );
}

export default CrimeStats;
