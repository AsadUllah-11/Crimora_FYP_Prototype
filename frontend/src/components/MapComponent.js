import React, { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './MapComponent.css';

// Component to handle map updates
function MapUpdater({ bounds }) {
  const map = useMap();
  
  useEffect(() => {
    if (bounds && map) {
      setTimeout(() => {
        map.fitBounds(bounds, { padding: [50, 50] });
        map.invalidateSize();
      }, 100);
    }
  }, [bounds, map]);
  
  return null;
}

function MapComponent({ areas, heatmapData, firs }) {
  const mapRef = useRef(null);
  const [showLabels, setShowLabels] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  
  // Lahore bounds
  const lahoreBounds = [
    [31.4500, 74.2500], // Southwest
    [31.6500, 74.4500]  // Northeast
  ];
  const lahoreLat = 31.5497;
  const lahoreLng = 74.3436;

  // Get color based on crime count for AREA HEATMAP
  const getAreaHeatmapColor = (count) => {
    if (count === 0) return '#10b981';
    if (count <= 2) return '#22c55e';
    if (count <= 5) return '#eab308';
    if (count <= 10) return '#f97316';
    if (count <= 15) return '#ef4444';
    return '#dc2626';
  };

  // Get color for INDIVIDUAL FIR based on crime type
  const getFIRColor = (crimeType) => {
    const colors = {
      'Theft': '#f59e0b',
      'Robbery': '#ef4444',
      'Burglary': '#dc2626',
      'Assault': '#b91c1c',
      'Harassment': '#ec4899',
      'Fraud': '#8b5cf6',
      'Traffic Violation': '#3b82f6',
      'Drug Related': '#6366f1'
    };
    return colors[crimeType] || '#6b7280';
  };

  // Get radius based on crime count
  const getAreaRadius = (count) => {
    if (count === 0) return 25;
    return Math.min(25 + (count * 3), 55);
  };

  // Get intensity level
  const getIntensityLevel = (count) => {
    if (count === 0) return 'Safe';
    if (count <= 2) return 'Very Low';
    if (count <= 5) return 'Low';
    if (count <= 10) return 'Medium';
    if (count <= 15) return 'High';
    return 'Critical';
  };

  return (
    <div className="map-container">
      <MapContainer
        center={[lahoreLat, lahoreLng]}
        zoom={12}
        zoomControl={true}
        scrollWheelZoom={true}
        doubleClickZoom={true}
        className="leaflet-map"
        style={{ height: '100%', width: '100%' }}
        whenCreated={(mapInstance) => {
          mapRef. current = mapInstance;
          setMapReady(true);
          // Force map to refresh
          setTimeout(() => {
            mapInstance. invalidateSize();
          }, 100);
        }}
      >
        {/* PRIMARY TILE LAYER - Carto Light (Most Reliable) */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          subdomains='abcd'
          maxZoom={19}
          minZoom={10}
          crossOrigin={true}
        />

        {/* Map Updater Component */}
        <MapUpdater bounds={lahoreBounds} />

        {/* LAYER 1: Area Heatmap Circles */}
        {heatmapData && Object.keys(heatmapData).length > 0 && 
          Object.entries(heatmapData).map(([areaName, data]) => {
            const count = data.count || 0;
            const radius = getAreaRadius(count);
            const color = getAreaHeatmapColor(count);
            const intensityLevel = getIntensityLevel(count);
            
            return (
              <CircleMarker
                key={`area-heatmap-${areaName}`}
                center={[data. lat, data.lng]}
                radius={radius}
                pathOptions={{
                  fillColor: color,
                  fillOpacity: 0.25,
                  color: color,
                  weight: 2,
                  opacity: 0.5
                }}
              >
                <Popup maxWidth={250}>
                  <div className="popup-content">
                    <div className="popup-header">
                      <span className="popup-icon">📍</span>
                      <strong>{areaName}</strong>
                    </div>
                    <div className="popup-divider"></div>
                    <div className="popup-row">
                      <span className="popup-label">Total FIRs:</span>
                      <span className="count-badge">{count}</span>
                    </div>
                    <div className="popup-row">
                      <span className="popup-label">Intensity:</span>
                      <span className="intensity-badge" style={{ backgroundColor: color }}>
                        {intensityLevel}
                      </span>
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })
        }

        {/* LAYER 2: Individual FIR Points */}
        {firs && firs.length > 0 && firs.map((fir, index) => {
          const firColor = getFIRColor(fir.type);
          
          return (
            <CircleMarker
              key={`fir-${fir.id}-${index}`}
              center={[fir.location.lat, fir.location. lng]}
              radius={7}
              pathOptions={{
                fillColor: firColor,
                fillOpacity: 1,
                color: '#ffffff',
                weight: 2,
                opacity: 1
              }}
              className="fir-marker"
            >
              <Popup maxWidth={250}>
                <div className="popup-content">
                  <div className="popup-header">
                    <span className="popup-icon">🚨</span>
                    <strong>FIR #{fir.id}</strong>
                  </div>
                  <div className="popup-divider"></div>
                  <div className="popup-row">
                    <span className="popup-label">Crime Type:</span>
                    <span className="crime-badge" style={{ backgroundColor: firColor }}>
                      {fir. type}
                    </span>
                  </div>
                  <div className="popup-row">
                    <span className="popup-label">Area:</span>
                    <span className="popup-value">{fir.area}</span>
                  </div>
                  <div className="popup-row">
                    <span className="popup-label">Time:</span>
                    <span className="popup-value">
                      {new Date(fir.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <div className="popup-row">
                    <span className="popup-label">Date:</span>
                    <span className="popup-value">
                      {new Date(fir. timestamp).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>

      {/* Toggle Labels Button */}
      <button 
        className="toggle-labels-btn"
        onClick={() => setShowLabels(!showLabels)}
        title={showLabels ? 'Hide area labels' : 'Show area labels'}
      >
        🏷️ {showLabels ? 'Hide' : 'Show'} Labels
      </button>

      {/* Info Panel - Top Right */}
      <div className="map-info-panel">
        <div className="info-stat">
          <span className="info-icon">🚨</span>
          <div className="info-content">
            <span className="info-value">{firs.length}</span>
            <span className="info-label">Total FIRs</span>
          </div>
        </div>
        <div className="info-divider"></div>
        <div className="info-stat">
          <span className="info-icon">📍</span>
          <div className="info-content">
            <span className="info-value">{areas.length}</span>
            <span className="info-label">Areas</span>
          </div>
        </div>
      </div>

      {/* LEGEND - Bottom Right */}
      <div className="map-legend">
        <div className="legend-header">
          <span className="legend-icon">🌡️</span>
          <h4>Crime Intensity</h4>
        </div>
        
        <div className="legend-section">
          <div className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: '#10b981' }}></span>
            <span>No Crime (0)</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot" style={{ backgroundColor:  '#22c55e' }}></span>
            <span>Very Low (1-2)</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: '#eab308' }}></span>
            <span>Low (3-5)</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: '#f97316' }}></span>
            <span>Medium (6-10)</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot" style={{ backgroundColor:  '#ef4444' }}></span>
            <span>High (11-15)</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: '#dc2626' }}></span>
            <span>Critical (15+)</span>
          </div>
        </div>
        
        <div className="legend-divider"></div>
        
        <div className="legend-footer">
          <p>💡 Click any marker for details</p>
          <p>🔍 Zoom in/out for better view</p>
        </div>
      </div>
    </div>
  );
}

export default MapComponent;