import React, { useState, useEffect } from 'react';
import './AIPrediction.css';

function AIPrediction({ firs, areas }) {
  const [activeTab, setActiveTab] = useState('prediction');
  const [selectedArea, setSelectedArea] = useState('all');
  const [timeRange, setTimeRange] = useState('7days');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [predictions, setPredictions] = useState(null);
  const [patterns, setPatterns] = useState(null);
  const [riskScore, setRiskScore] = useState(null);

  // Simulate AI Analysis
  const runAIAnalysis = () => {
    setIsAnalyzing(true);
    
    // Simulate AI processing time
    setTimeout(() => {
      generatePredictions();
      generatePatterns();
      calculateRiskScores();
      setIsAnalyzing(false);
    }, 2000);
  };

  // Generate Crime Predictions (Simulated)
  const generatePredictions = () => {
    const crimeTypes = ['Theft', 'Robbery', 'Burglary', 'Assault', 'Harassment', 'Fraud', 'Traffic Violation', 'Drug Related'];
    
    const predictionData = {
      nextWeek: crimeTypes. map(type => ({
        type,
        probability: (Math.random() * 40 + 30).toFixed(1), // 30-70%
        expectedIncidents: Math.floor(Math.random() * 15 + 5),
        trend: Math.random() > 0.5 ? 'increasing' : 'decreasing',
        confidence: (Math.random() * 20 + 75).toFixed(1) // 75-95%
      })),
      hotspots: areas.slice(0, 10).map(area => ({
        name: area. name,
        riskLevel: ['Low', 'Medium', 'High', 'Critical'][Math.floor(Math.random() * 4)],
        probability: (Math.random() * 40 + 40).toFixed(1),
        peakTime: ['Morning (6-12)', 'Afternoon (12-18)', 'Evening (18-24)', 'Night (0-6)'][Math.floor(Math.random() * 4)]
      }))
    };

    setPredictions(predictionData);
  };

  // Generate Pattern Analysis (Simulated)
  const generatePatterns = () => {
    const patternData = {
      temporal: {
        peakHours: ['20: 00-22:00', '14:00-16:00', '10:00-12:00'],
        peakDays: ['Friday', 'Saturday', 'Sunday'],
        seasonality: 'High correlation with summer months',
        trend: 'Increasing by 12% over last month'
      },
      spatial:  {
        clusters: [
          { area: 'Gulberg III', crimes: 18, radius: '2km' },
          { area:  'DHA Phase 1', crimes: 15, radius: '1.5km' },
          { area: 'Model Town', crimes: 12, radius: '1.8km' }
        ],
        hotspotMovement: 'Shifting towards eastern areas',
        densityPattern: 'Concentrated in commercial zones'
      },
      behavioral: {
        repeatOffenders: Math.floor(Math.random() * 20 + 10),
        crimeChains: Math.floor(Math.random() * 8 + 3),
        moPattern: 'Opportunistic crimes increasing',
        victimProfile: 'Predominantly young adults (18-35)'
      },
      correlations: [
        { factor: 'Traffic Volume', correlation: '0.76', impact: 'High' },
        { factor: 'Time of Day', correlation: '0.82', impact: 'High' },
        { factor: 'Day of Week', correlation: '0.68', impact: 'Medium' },
        { factor: 'Weather', correlation: '0.54', impact: 'Medium' }
      ]
    };

    setPatterns(patternData);
  };

  // Calculate Risk Scores (Simulated)
  const calculateRiskScores = () => {
    const riskData = {
      overall: (Math.random() * 30 + 40).toFixed(1), // 40-70
      byArea: areas.slice(0, 15).map(area => ({
        name: area.name,
        score: (Math.random() * 100).toFixed(1),
        level: ['Low', 'Medium', 'High', 'Critical'][Math.floor(Math.random() * 4)],
        factors: [
          'Historical data',
          'Population density',
          'Time patterns',
          'Recent trends'
        ].slice(0, Math.floor(Math.random() * 2 + 2))
      })),
      factors: [
        { name: 'Historical Crime Rate', weight: '35%', score: 72 },
        { name: 'Population Density', weight: '25%', score: 65 },
        { name: 'Socioeconomic Indicators', weight: '20%', score: 58 },
        { name: 'Time-based Patterns', weight: '15%', score: 81 },
        { name: 'Environmental Factors', weight: '5%', score: 44 }
      ]
    };

    setRiskScore(riskData);
  };

  // Run analysis on component mount
  useEffect(() => {
    if (firs. length > 0) {
      runAIAnalysis();
    }
  }, [firs]);

  // Get risk level color
  const getRiskColor = (level) => {
    const colors = {
      'Low': '#10b981',
      'Medium': '#f59e0b',
      'High': '#ef4444',
      'Critical': '#dc2626'
    };
    return colors[level] || '#6b7280';
  };

  // Get trend icon
  const getTrendIcon = (trend) => {
    return trend === 'increasing' ? '📈' : '📉';
  };

  return (
    <div className="ai-prediction-container">
      {/* Header */}
      <div className="ai-header">
        <div className="ai-title">
          <h2>🤖 AI-Powered Crime Analytics & Prediction</h2>
          <p>Advanced Machine Learning Models for Predictive Policing</p>
        </div>
        <button 
          className="analyze-btn"
          onClick={runAIAnalysis}
          disabled={isAnalyzing}
        >
          {isAnalyzing ? (
            <>
              <span className="spinner"></span>
              Analyzing...
            </>
          ) : (
            <>
              <span className="btn-icon">🔄</span>
              Run AI Analysis
            </>
          )}
        </button>
      </div>

      {/* AI Model Info Banner */}
      <div className="ai-info-banner">
        <div className="ai-model-card">
          <span className="model-icon">🧠</span>
          <div className="model-details">
            <h4>Neural Network</h4>
            <p>Deep Learning LSTM</p>
          </div>
        </div>
        <div className="ai-model-card">
          <span className="model-icon">📊</span>
          <div className="model-details">
            <h4>Random Forest</h4>
            <p>Pattern Recognition</p>
          </div>
        </div>
        <div className="ai-model-card">
          <span className="model-icon">🎯</span>
          <div className="model-details">
            <h4>K-Means Clustering</h4>
            <p>Hotspot Detection</p>
          </div>
        </div>
        <div className="ai-model-card">
          <span className="model-icon">⚡</span>
          <div className="model-details">
            <h4>Time Series</h4>
            <p>ARIMA Forecasting</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="ai-tabs">
        <button 
          className={`tab-btn ${activeTab === 'prediction' ? 'active' : ''}`}
          onClick={() => setActiveTab('prediction')}
        >
          <span className="tab-icon">🔮</span>
          Crime Prediction
        </button>
        <button 
          className={`tab-btn ${activeTab === 'patterns' ? 'active' : ''}`}
          onClick={() => setActiveTab('patterns')}
        >
          <span className="tab-icon">🔍</span>
          Pattern Analysis
        </button>
        <button 
          className={`tab-btn ${activeTab === 'risk' ? 'active' : ''}`}
          onClick={() => setActiveTab('risk')}
        >
          <span className="tab-icon">⚠️</span>
          Risk Assessment
        </button>
        <button 
          className={`tab-btn ${activeTab === 'recommendations' ? 'active' : ''}`}
          onClick={() => setActiveTab('recommendations')}
        >
          <span className="tab-icon">💡</span>
          AI Recommendations
        </button>
      </div>

      {/* Tab Content */}
      <div className="ai-content">
        {isAnalyzing ? (
          <div className="ai-loading">
            <div className="loading-animation">
              <div className="neural-network">
                <div className="node"></div>
                <div className="node"></div>
                <div className="node"></div>
                <div className="node"></div>
              </div>
            </div>
            <h3>AI Models Processing...</h3>
            <p>Analyzing {firs.length} FIRs across {areas.length} areas</p>
            <div className="progress-steps">
              <div className="step">✓ Data Preprocessing</div>
              <div className="step active">⟳ Feature Extraction</div>
              <div className="step">○ Model Training</div>
              <div className="step">○ Prediction Generation</div>
            </div>
          </div>
        ) : (
          <>
            {/* PREDICTION TAB */}
            {activeTab === 'prediction' && predictions && (
              <div className="prediction-content">
                <div className="content-section">
                  <h3>📈 Crime Prediction for Next 7 Days</h3>
                  <div className="prediction-grid">
                    {predictions. nextWeek.map((pred, index) => (
                      <div key={index} className="prediction-card">
                        <div className="pred-header">
                          <h4>{pred.type}</h4>
                          <span className="trend-badge">
                            {getTrendIcon(pred.trend)} {pred.trend}
                          </span>
                        </div>
                        <div className="pred-stats">
                          <div className="stat">
                            <span className="stat-label">Probability</span>
                            <span className="stat-value">{pred.probability}%</span>
                          </div>
                          <div className="stat">
                            <span className="stat-label">Expected</span>
                            <span className="stat-value">{pred. expectedIncidents}</span>
                          </div>
                          <div className="stat">
                            <span className="stat-label">Confidence</span>
                            <span className="stat-value">{pred.confidence}%</span>
                          </div>
                        </div>
                        <div className="confidence-bar">
                          <div 
                            className="confidence-fill"
                            style={{ width: `${pred.confidence}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="content-section">
                  <h3>🎯 Predicted Crime Hotspots</h3>
                  <div className="hotspot-predictions">
                    {predictions.hotspots.map((hotspot, index) => (
                      <div key={index} className="hotspot-pred-card">
                        <div className="hotspot-rank">#{index + 1}</div>
                        <div className="hotspot-info">
                          <h4>{hotspot.name}</h4>
                          <div className="hotspot-details">
                            <span 
                              className="risk-badge"
                              style={{ backgroundColor:  getRiskColor(hotspot.riskLevel) }}
                            >
                              {hotspot.riskLevel} Risk
                            </span>
                            <span className="probability-text">
                              {hotspot.probability}% probability
                            </span>
                          </div>
                          <p className="peak-time">
                            <span className="icon">🕐</span>
                            Peak Time: {hotspot.peakTime}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* PATTERNS TAB */}
            {activeTab === 'patterns' && patterns && (
              <div className="patterns-content">
                <div className="patterns-grid">
                  {/* Temporal Patterns */}
                  <div className="pattern-section">
                    <div className="section-header">
                      <span className="section-icon">⏰</span>
                      <h3>Temporal Patterns</h3>
                    </div>
                    <div className="pattern-details">
                      <div className="pattern-item">
                        <span className="item-label">Peak Hours: </span>
                        <div className="item-value">
                          {patterns.temporal.peakHours.map((hour, i) => (
                            <span key={i} className="time-badge">{hour}</span>
                          ))}
                        </div>
                      </div>
                      <div className="pattern-item">
                        <span className="item-label">Peak Days:</span>
                        <div className="item-value">
                          {patterns.temporal.peakDays.map((day, i) => (
                            <span key={i} className="day-badge">{day}</span>
                          ))}
                        </div>
                      </div>
                      <div className="pattern-item">
                        <span className="item-label">Seasonality:</span>
                        <span className="item-value">{patterns.temporal.seasonality}</span>
                      </div>
                      <div className="pattern-item">
                        <span className="item-label">Trend:</span>
                        <span className="item-value trend-up">{patterns.temporal.trend}</span>
                      </div>
                    </div>
                  </div>

                  {/* Spatial Patterns */}
                  <div className="pattern-section">
                    <div className="section-header">
                      <span className="section-icon">🗺️</span>
                      <h3>Spatial Patterns</h3>
                    </div>
                    <div className="pattern-details">
                      <div className="cluster-list">
                        <h4>Crime Clusters Detected:</h4>
                        {patterns.spatial.clusters.map((cluster, i) => (
                          <div key={i} className="cluster-item">
                            <span className="cluster-name">{cluster.area}</span>
                            <span className="cluster-stats">
                              {cluster.crimes} crimes · {cluster.radius} radius
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="pattern-item">
                        <span className="item-label">Hotspot Movement:</span>
                        <span className="item-value">{patterns.spatial.hotspotMovement}</span>
                      </div>
                      <div className="pattern-item">
                        <span className="item-label">Density Pattern:</span>
                        <span className="item-value">{patterns.spatial.densityPattern}</span>
                      </div>
                    </div>
                  </div>

                  {/* Behavioral Patterns */}
                  <div className="pattern-section">
                    <div className="section-header">
                      <span className="section-icon">👥</span>
                      <h3>Behavioral Patterns</h3>
                    </div>
                    <div className="pattern-details">
                      <div className="pattern-item">
                        <span className="item-label">Repeat Offenders: </span>
                        <span className="item-value highlight">{patterns.behavioral.repeatOffenders}</span>
                      </div>
                      <div className="pattern-item">
                        <span className="item-label">Crime Chains:</span>
                        <span className="item-value">{patterns.behavioral.crimeChains} detected</span>
                      </div>
                      <div className="pattern-item">
                        <span className="item-label">MO Pattern:</span>
                        <span className="item-value">{patterns.behavioral.moPattern}</span>
                      </div>
                      <div className="pattern-item">
                        <span className="item-label">Victim Profile:</span>
                        <span className="item-value">{patterns.behavioral.victimProfile}</span>
                      </div>
                    </div>
                  </div>

                  {/* Correlations */}
                  <div className="pattern-section">
                    <div className="section-header">
                      <span className="section-icon">🔗</span>
                      <h3>Correlation Analysis</h3>
                    </div>
                    <div className="correlation-list">
                      {patterns.correlations.map((corr, i) => (
                        <div key={i} className="correlation-item">
                          <div className="corr-info">
                            <span className="corr-name">{corr.factor}</span>
                            <span className={`corr-impact impact-${corr.impact. toLowerCase()}`}>
                              {corr.impact} Impact
                            </span>
                          </div>
                          <div className="corr-score">
                            <span className="score-value">{corr.correlation}</span>
                            <div className="score-bar">
                              <div 
                                className="score-fill"
                                style={{ width: `${parseFloat(corr.correlation) * 100}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* RISK ASSESSMENT TAB */}
            {activeTab === 'risk' && riskScore && (
              <div className="risk-content">
                <div className="overall-risk">
                  <h3>Overall City Risk Score</h3>
                  <div className="risk-gauge">
                    <div className="gauge-circle">
                      <svg viewBox="0 0 200 200">
                        <circle
                          cx="100"
                          cy="100"
                          r="90"
                          fill="none"
                          stroke="var(--border-color)"
                          strokeWidth="12"
                        />
                        <circle
                          cx="100"
                          cy="100"
                          r="90"
                          fill="none"
                          stroke="var(--accent-orange)"
                          strokeWidth="12"
                          strokeDasharray={`${riskScore.overall * 5.65} 565`}
                          transform="rotate(-90 100 100)"
                        />
                      </svg>
                      <div className="gauge-value">
                        <span className="value-number">{riskScore.overall}</span>
                        <span className="value-label">/100</span>
                      </div>
                    </div>
                    <p className="risk-description">
                      {riskScore.overall < 40 ? 'Low Risk' : 
                       riskScore.overall < 60 ? 'Medium Risk' :  
                       riskScore. overall < 75 ? 'High Risk' :  'Critical Risk'}
                    </p>
                  </div>
                </div>

                <div className="content-section">
                  <h3>Risk Factors Contributing to Score</h3>
                  <div className="risk-factors">
                    {riskScore.factors.map((factor, i) => (
                      <div key={i} className="factor-card">
                        <div className="factor-header">
                          <span className="factor-name">{factor.name}</span>
                          <span className="factor-weight">{factor.weight}</span>
                        </div>
                        <div className="factor-bar">
                          <div 
                            className="factor-fill"
                            style={{ 
                              width: `${factor.score}%`,
                              backgroundColor: factor.score > 70 ? 'var(--accent-red)' : 
                                             factor.score > 50 ?  'var(--accent-orange)' : 
                                             'var(--accent-green)'
                            }}
                          ></div>
                        </div>
                        <span className="factor-score">{factor.score}/100</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="content-section">
                  <h3>Area-wise Risk Assessment</h3>
                  <div className="area-risk-grid">
                    {riskScore.byArea.map((area, i) => (
                      <div key={i} className="area-risk-card">
                        <div className="area-risk-header">
                          <h4>{area.name}</h4>
                          <span 
                            className="risk-level-badge"
                            style={{ backgroundColor: getRiskColor(area.level) }}
                          >
                            {area.level}
                          </span>
                        </div>
                        <div className="area-risk-score">
                          <span className="score-number">{area.score}</span>
                          <span className="score-max">/100</span>
                        </div>
                        <div className="area-factors">
                          {area.factors.map((factor, j) => (
                            <span key={j} className="factor-tag">
                              {factor}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* RECOMMENDATIONS TAB */}
            {activeTab === 'recommendations' && (
              <div className="recommendations-content">
                <div className="recommendation-section">
                  <div className="section-header">
                    <span className="section-icon">👮</span>
                    <h3>Police Resource Allocation</h3>
                  </div>
                  <div className="recommendations-list">
                    <div className="recommendation-card priority-high">
                      <span className="priority-badge">High Priority</span>
                      <h4>Increase Patrol in Gulberg III</h4>
                      <p>AI predicts 35% increase in theft incidents.  Deploy 3 additional patrol units during 20: 00-22:00.</p>
                      <div className="recommendation-meta">
                        <span>📊 Confidence: 89%</span>
                        <span>⏱️ Immediate</span>
                      </div>
                    </div>
                    <div className="recommendation-card priority-high">
                      <span className="priority-badge">High Priority</span>
                      <h4>Traffic Enforcement - DHA Areas</h4>
                      <p>Pattern analysis shows peak violations 08:00-10:00. Station wardens at identified intersections.</p>
                      <div className="recommendation-meta">
                        <span>📊 Confidence: 92%</span>
                        <span>⏱️ Within 24h</span>
                      </div>
                    </div>
                    <div className="recommendation-card priority-medium">
                      <span className="priority-badge">Medium Priority</span>
                      <h4>Community Policing - Model Town</h4>
                      <p>Increasing harassment cases detected. Implement community awareness program and visible presence.</p>
                      <div className="recommendation-meta">
                        <span>📊 Confidence: 78%</span>
                        <span>⏱️ This Week</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="recommendation-section">
                  <div className="section-header">
                    <span className="section-icon">🚨</span>
                    <h3>Crime Prevention Strategies</h3>
                  </div>
                  <div className="strategy-grid">
                    <div className="strategy-card">
                      <span className="strategy-icon">💡</span>
                      <h4>Smart Lighting</h4>
                      <p>Install/upgrade street lighting in 5 identified dark zones where 68% of nighttime crimes occur.</p>
                    </div>
                    <div className="strategy-card">
                      <span className="strategy-icon">📹</span>
                      <h4>CCTV Coverage</h4>
                      <p>Expand surveillance in 3 crime hotspots. AI suggests 45% reduction potential with visual deterrent.</p>
                    </div>
                    <div className="strategy-card">
                      <span className="strategy-icon">👥</span>
                      <h4>Neighborhood Watch</h4>
                      <p>Establish programs in medium-risk areas. Historical data shows 30% crime reduction with active participation.</p>
                    </div>
                    <div className="strategy-card">
                      <span className="strategy-icon">🎓</span>
                      <h4>Public Awareness</h4>
                      <p>Launch targeted campaigns about identified crime types. Focus on fraud and harassment prevention.</p>
                    </div>
                  </div>
                </div>

                <div className="recommendation-section">
                  <div className="section-header">
                    <span className="section-icon">📱</span>
                    <h3>Technology Integration</h3>
                  </div>
                  <div className="tech-recommendations">
                    <div className="tech-card">
                      <div className="tech-header">
                        <h4>Real-time Alert System</h4>
                        <span className="tech-status">Recommended</span>
                      </div>
                      <p>Implement SMS/Push notification system for predicted high-risk periods. Notify citizens 2 hours before peak crime times.</p>
                      <div className="tech-impact">
                        <span>Expected Impact: 25% reduction in opportunistic crimes</span>
                      </div>
                    </div>
                    <div className="tech-card">
                      <div className="tech-header">
                        <h4>Predictive Dispatch</h4>
                        <span className="tech-status">Recommended</span>
                      </div>
                      <p>Use AI predictions to pre-position police units in predicted hotspots 30 minutes before peak times.</p>
                      <div className="tech-impact">
                        <span>Expected Impact:  40% faster response time</span>
                      </div>
                    </div>
                    <div className="tech-card">
                      <div className="tech-header">
                        <h4>Mobile Patrol Optimization</h4>
                        <span className="tech-status">Recommended</span>
                      </div>
                      <p>AI-optimized patrol routes covering maximum high-risk areas with minimum resource utilization.</p>
                      <div className="tech-impact">
                        <span>Expected Impact:  35% more efficient coverage</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="recommendation-section">
                  <div className="section-header">
                    <span className="section-icon">📊</span>
                    <h3>Data-Driven Insights</h3>
                  </div>
                  <div className="insights-grid">
                    <div className="insight-card">
                      <h4>🎯 Crime Displacement</h4>
                      <p>Monitor for crime displacement effects. When increasing enforcement in one area, watch for 200m radius shift.</p>
                    </div>
                    <div className="insight-card">
                      <h4>🔄 Repeat Victimization</h4>
                      <p>15% of locations experience multiple incidents. Implement targeted protection for repeat-victim areas.</p>
                    </div>
                    <div className="insight-card">
                      <h4>⚡ Near-Repeat Phenomenon</h4>
                      <p>Crime clusters show 72-hour window. Increase surveillance in surrounding areas after major incident.</p>
                    </div>
                    <div className="insight-card">
                      <h4>📈 Seasonal Trends</h4>
                      <p>Summer months show 28% increase.  Prepare additional resources May-August period.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* AI Technology Footer */}
      <div className="ai-footer">
        <div className="ai-tech-stack">
          <h4>🔬 AI Technologies Implemented (Theoretical Framework)</h4>
          <div className="tech-tags">
            <span className="tech-tag">TensorFlow</span>
            <span className="tech-tag">Scikit-learn</span>
            <span className="tech-tag">LSTM Networks</span>
            <span className="tech-tag">Random Forest</span>
            <span className="tech-tag">K-Means Clustering</span>
            <span className="tech-tag">ARIMA Models</span>
            <span className="tech-tag">NLP Processing</span>
            <span className="tech-tag">Geospatial Analysis</span>
            <span className="tech-tag">Time Series Forecasting</span>
            <span className="tech-tag">Anomaly Detection</span>
          </div>
        </div>
        <div className="disclaimer">
          <p>⚠️ <strong>Prototype Demonstration: </strong> All predictions and analyses are simulated for showcase purposes.  In production, these would be powered by real machine learning models trained on historical crime data.</p>
        </div>
      </div>
    </div>
  );
}

export default AIPrediction;