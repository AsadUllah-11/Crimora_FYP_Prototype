import React, { useState, useEffect, useMemo } from 'react';
import './FIRTable.css';

function FIRTable({ firs }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'id', direction: 'asc' });
  const [filterType, setFilterType] = useState('all');
  const [filterArea, setFilterArea] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [selectedFIR, setSelectedFIR] = useState(null);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterType, filterArea, filterStatus]);

  // Get unique values for filters
  const crimeTypes = useMemo(() => {
    const types = [... new Set(firs.map(fir => fir.type))];
    return types. sort();
  }, [firs]);

  const areas = useMemo(() => {
    const areaList = [...new Set(firs. map(fir => fir. area))];
    return areaList.sort();
  }, [firs]);

  const statuses = useMemo(() => {
    const statusList = [...new Set(firs.map(fir => fir.status || 'Unknown'))];
    return statusList. sort();
  }, [firs]);

  // Filter and search FIRs
  const filteredFIRs = useMemo(() => {
    return firs.filter(fir => {
      // Search filter
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = 
        fir.id. toString().includes(searchLower) ||
        fir.type.toLowerCase().includes(searchLower) ||
        fir.area.toLowerCase().includes(searchLower) ||
        (fir.description && fir.description.toLowerCase().includes(searchLower)) ||
        (fir.reportedBy && fir.reportedBy.toLowerCase().includes(searchLower)) ||
        (fir.status && fir.status.toLowerCase().includes(searchLower));

      // Type filter
      const matchesType = filterType === 'all' || fir.type === filterType;

      // Area filter
      const matchesArea = filterArea === 'all' || fir.area === filterArea;

      // Status filter
      const matchesStatus = filterStatus === 'all' || (fir.status || 'Unknown') === filterStatus;

      return matchesSearch && matchesType && matchesArea && matchesStatus;
    });
  }, [firs, searchTerm, filterType, filterArea, filterStatus]);

  // Sort FIRs
  const sortedFIRs = useMemo(() => {
    const sorted = [...filteredFIRs];
    
    if (sortConfig.key) {
      sorted.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];

        // Handle nested location object
        if (sortConfig.key === 'location') {
          aValue = `${a.location.lat},${a.location.lng}`;
          bValue = `${b.location.lat},${b. location.lng}`;
        }

        // Handle date
        if (sortConfig.key === 'timestamp') {
          aValue = new Date(aValue).getTime();
          bValue = new Date(bValue).getTime();
        }

        // Handle null/undefined
        if (aValue == null) aValue = '';
        if (bValue == null) bValue = '';

        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return sorted;
  }, [filteredFIRs, sortConfig]);

  // Pagination
  const totalPages = Math.ceil(sortedFIRs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentFIRs = sortedFIRs.slice(startIndex, endIndex);

  // Handle sort
  const handleSort = (key) => {
    setSortConfig(prevConfig => ({
      key,
      direction: prevConfig.key === key && prevConfig.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  // Get sort icon
  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return '⇅';
    return sortConfig. direction === 'asc' ?  '↑' : '↓';
  };

  // Format date
  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Format time
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  // Get crime type color
  const getCrimeTypeColor = (type) => {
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
    return colors[type] || '#6b7280';
  };

  // Get status color
  const getStatusColor = (status) => {
    const colors = {
      'FIR Registered': '#10b981',
      'Under Investigation': '#f59e0b',
      'Investigation Started': '#f59e0b',
      'Challan Issued': '#3b82f6',
      'Arrested': '#ef4444',
      'Unknown': '#6b7280'
    };
    return colors[status] || '#6b7280';
  };

  // Clear all filters
  const clearFilters = () => {
    setSearchTerm('');
    setFilterType('all');
    setFilterArea('all');
    setFilterStatus('all');
    setCurrentPage(1);
  };

  // Export to CSV
  const exportToCSV = () => {
    const headers = ['ID', 'Type', 'Area', 'Description', 'Reported By', 'Status', 'Date', 'Time', 'Latitude', 'Longitude'];
    const csvData = sortedFIRs.map(fir => [
      fir.id,
      fir. type,
      fir.area,
      fir.description || '',
      fir.reportedBy || '',
      fir.status || '',
      formatDate(fir. timestamp),
      formatTime(fir.timestamp),
      fir.location.lat,
      fir.location.lng
    ]);

    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type:  'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document. createElement('a');
    a.href = url;
    a. download = `firs_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="fir-table-container">
      {/* Header */}
      <div className="table-header">
        <div className="header-title">
          <h2>📋 FIR Records Database</h2>
          <span className="record-count">
            Showing {currentFIRs.length} of {sortedFIRs. length} records
            {filteredFIRs.length !== firs.length && ` (filtered from ${firs.length} total)`}
          </span>
        </div>
        <button className="export-btn" onClick={exportToCSV} title="Export to CSV">
          <span className="btn-icon">📥</span>
          Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="table-filters">
        {/* Search Bar */}
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by ID, type, area, description, reporter, or status..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e. target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button className="clear-search" onClick={() => setSearchTerm('')}>
              ✕
            </button>
          )}
        </div>

        {/* Filter Dropdowns */}
        <div className="filter-controls">
          <select 
            value={filterType} 
            onChange={(e) => setFilterType(e.target. value)}
            className="filter-select"
          >
            <option value="all">All Crime Types</option>
            {crimeTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

          <select 
            value={filterArea} 
            onChange={(e) => setFilterArea(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Areas</option>
            {areas.map(area => (
              <option key={area} value={area}>{area}</option>
            ))}
          </select>

          <select 
            value={filterStatus} 
            onChange={(e) => setFilterStatus(e.target. value)}
            className="filter-select"
          >
            <option value="all">All Statuses</option>
            {statuses.map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>

          {(searchTerm || filterType !== 'all' || filterArea !== 'all' || filterStatus !== 'all') && (
            <button className="clear-filters-btn" onClick={clearFilters}>
              🔄 Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table className="fir-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('id')} className="sortable">
                ID {getSortIcon('id')}
              </th>
              <th onClick={() => handleSort('type')} className="sortable">
                Crime Type {getSortIcon('type')}
              </th>
              <th onClick={() => handleSort('area')} className="sortable">
                Area {getSortIcon('area')}
              </th>
              <th>Description</th>
              <th onClick={() => handleSort('reportedBy')} className="sortable">
                Reported By {getSortIcon('reportedBy')}
              </th>
              <th onClick={() => handleSort('status')} className="sortable">
                Status {getSortIcon('status')}
              </th>
              <th onClick={() => handleSort('timestamp')} className="sortable">
                Date & Time {getSortIcon('timestamp')}
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentFIRs.length > 0 ? (
              currentFIRs.map((fir) => (
                <tr key={fir.id} className="table-row">
                  <td className="fir-id">#{fir.id}</td>
                  <td>
                    <span 
                      className="crime-type-badge"
                      style={{ backgroundColor: getCrimeTypeColor(fir. type) }}
                    >
                      {fir.type}
                    </span>
                  </td>
                  <td className="area-cell">{fir.area}</td>
                  <td className="description-cell">
                    {fir.description || 'No description'}
                  </td>
                  <td className="reporter-cell">{fir.reportedBy || 'Unknown'}</td>
                  <td>
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(fir.status) }}
                    >
                      {fir. status || 'Unknown'}
                    </span>
                  </td>
                  <td className="datetime-cell">
                    <div className="date">{formatDate(fir.timestamp)}</div>
                    <div className="time">{formatTime(fir.timestamp)}</div>
                  </td>
                  <td>
                    <button 
                      className="view-btn"
                      onClick={() => setSelectedFIR(fir)}
                      title="View Details"
                    >
                      👁️
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="no-data">
                  <div className="no-data-message">
                    <span className="no-data-icon">🔍</span>
                    <p>No FIRs found matching your criteria</p>
                    <button className="clear-filters-btn" onClick={clearFilters}>
                      Clear Filters
                    </button>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {sortedFIRs.length > 0 && (
        <div className="pagination">
          <div className="pagination-info">
            <span>Show</span>
            <select 
              value={itemsPerPage} 
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="items-per-page"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
            <span>per page</span>
          </div>

          <div className="pagination-controls">
            <button 
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="page-btn"
              title="First Page"
            >
              ⏮
            </button>
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="page-btn"
              title="Previous Page"
            >
              ◀
            </button>
            
            <span className="page-indicator">
              Page {currentPage} of {totalPages}
            </span>

            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="page-btn"
              title="Next Page"
            >
              ▶
            </button>
            <button 
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className="page-btn"
              title="Last Page"
            >
              ⏭
            </button>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {selectedFIR && (
        <div className="modal-overlay" onClick={() => setSelectedFIR(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>🚨 FIR Details - #{selectedFIR.id}</h3>
              <button className="modal-close" onClick={() => setSelectedFIR(null)}>
                ✕
              </button>
            </div>
            <div className="modal-body">
              <div className="detail-row">
                <span className="detail-label">Crime Type:</span>
                <span 
                  className="crime-type-badge"
                  style={{ backgroundColor: getCrimeTypeColor(selectedFIR.type) }}
                >
                  {selectedFIR.type}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Area:</span>
                <span className="detail-value">{selectedFIR.area}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Description: </span>
                <span className="detail-value">{selectedFIR.description || 'No description'}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Reported By:</span>
                <span className="detail-value">{selectedFIR.reportedBy || 'Unknown'}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Status:</span>
                <span 
                  className="status-badge"
                  style={{ backgroundColor:  getStatusColor(selectedFIR.status) }}
                >
                  {selectedFIR. status || 'Unknown'}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Date: </span>
                <span className="detail-value">{formatDate(selectedFIR.timestamp)}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Time:</span>
                <span className="detail-value">{formatTime(selectedFIR.timestamp)}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Location:</span>
                <span className="detail-value">
                  {selectedFIR.location.lat. toFixed(4)}, {selectedFIR.location.lng.toFixed(4)}
                </span>
              </div>
            </div>
            <div className="modal-footer">
              <button className="modal-btn" onClick={() => setSelectedFIR(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FIRTable;