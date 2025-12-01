import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import apiService from '../services/api';
import '../style/header.css';
import '../style/footer.css';
import '../style/main.css';
import '../style/dashboard.css';

const Dashboard = ({ user, onLogout }) => {
  const [userProperties, setUserProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const navigate = useNavigate();
  
  // Filter states
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    type: '',
    category: '',
    location: '',
    sortBy: 'latest'
  });

  // Load user properties when component mounts or user changes
  useEffect(() => {
    if (user) {
      loadUserProperties();
    }
  }, [user]);

  // Apply filters when properties or filters change
  useEffect(() => {
    applyFilters();
  }, [userProperties, filters]);

  // Close mobile sidebar when resizing to larger screen
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024 && mobileSidebarOpen) {
        setMobileSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [mobileSidebarOpen]);

  const loadUserProperties = async () => {
    try {
      setLoading(true);
      console.log('Loading properties for user:', user.id);
      
      const userProps = await apiService.getUserProperties(user.id);
      console.log('User properties loaded:', userProps);
      
      setUserProperties(userProps);
    } catch (error) {
      console.error('Error loading user properties:', error);
      alert('Failed to load your properties. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...userProperties];

    // Apply price filter
    if (filters.minPrice) {
      filtered = filtered.filter(property => 
        parseFloat(property.price) >= parseFloat(filters.minPrice)
      );
    }
    if (filters.maxPrice) {
      filtered = filtered.filter(property => 
        parseFloat(property.price) <= parseFloat(filters.maxPrice)
      );
    }

    // Apply type filter
    if (filters.type) {
      filtered = filtered.filter(property => 
        property.type === filters.type
      );
    }

    // Apply category filter
    if (filters.category) {
      filtered = filtered.filter(property => 
        property.category === filters.category
      );
    }

    // Apply location filter
    if (filters.location) {
      filtered = filtered.filter(property => 
        property.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    // Apply sorting
    filtered = sortProperties(filtered, filters.sortBy);

    setFilteredProperties(filtered);
  };

  const sortProperties = (properties, sortBy) => {
    const sorted = [...properties];
    
    switch (sortBy) {
      case 'price-low-high':
        return sorted.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
      
      case 'price-high-low':
        return sorted.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
      
      case 'latest':
        return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      
      case 'oldest':
        return sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      
      default:
        return sorted;
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      minPrice: '',
      maxPrice: '',
      type: '',
      category: '',
      location: '',
      sortBy: 'latest'
    });
  };

  const deleteProperty = async (propertyId) => {
    if (window.confirm('Are you sure you want to delete this property? This action cannot be undone.')) {
      try {
        const result = await apiService.deleteProperty(propertyId);
        
        if (result.success) {
          alert('Property deleted successfully!');
          // Refresh the properties list
          loadUserProperties();
        } else {
          alert(result.message || 'Failed to delete property');
        }
      } catch (error) {
        console.error('Error deleting property:', error);
        alert('Error deleting property. Please try again.');
      }
    }
  };

  const refreshProperties = () => {
    loadUserProperties();
    setMobileSidebarOpen(false);
  };

  const handleNavigation = (path) => {
    navigate(path);
    setMobileSidebarOpen(false);
  };

  const handleLogout = () => {
    onLogout();
    setMobileSidebarOpen(false);
  };

  // Get unique values for filter options
  const uniqueTypes = [...new Set(userProperties.map(p => p.type))].filter(Boolean);
  const uniqueCategories = [...new Set(userProperties.map(p => p.category))].filter(Boolean);
  const uniqueLocations = [...new Set(userProperties.map(p => p.location))].filter(Boolean);

  return (
    <div className="dashboard">
      {/* Mobile Header */}
      <div className="mobile-header">
        <div className="mobile-header-content">

        <div className="mobile-header-title">
          <h2 style={{ color: 'black', margin: '0 40px 0 10px' }}>Dashboard</h2>
        </div>
        <div className="mobile-header-title">
          <h2 style={{ color: 'black' }}></h2>
        </div>
        

        <a 
          className="sidebar-item"
          onClick={() => handleNavigation('/')}
          style={{ color: 'black' }}
        >
          🏠 Home
        </a>

        <a 
          className="sidebar-item"
          onClick={handleLogout}
          style={{ color: 'black' }}
        >
          🚪 Logout
        </a>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div 
          className="sidebar-overlay show"
          onClick={() => setMobileSidebarOpen(false)}
        ></div>
      )}

      <div className="dashboard-layout">
        {/* Sidebar */}
        <div className={`dashboard-sidebar ${mobileSidebarOpen ? 'open' : ''}`}>
          <div className="sidebar-header">
            <div className="sidebar-user">
              <div className="user-avatar-large">
                {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <div className="user-info">
                <h3>{user.name}</h3>
                <p>{user.email}</p>
              </div>
            </div>
          </div>

          <div className="sidebar-nav">
            <a 
              className={`sidebar-item ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('dashboard');
                setMobileSidebarOpen(false);
              }}
            >
              <span className="sidebar-icon">📊</span>
              Dashboard
            </a>
            
            <a 
              className={`sidebar-item ${activeTab === 'properties' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('properties');
                setMobileSidebarOpen(false);
              }}
            >
              <span className="sidebar-icon">🏠</span>
              My Properties
              <span className="sidebar-badge">{userProperties.length}</span>
            </a>
            
            <a 
              className="sidebar-item"
              onClick={() => handleNavigation('/add-property')}
            >
              <span className="sidebar-icon">➕</span>
              Add Property
            </a>
            
            <a 
              className="sidebar-item"
              onClick={() => handleNavigation('/')}
            >
              <span className="sidebar-icon">🏠</span>
              Home
            </a>

            <div className="sidebar-divider"></div>

            <a 
              className="sidebar-item"
              onClick={refreshProperties}
            >
              <span className="sidebar-icon">🔄</span>
              Refresh
            </a>
            
            <a 
              className="sidebar-item"
              onClick={handleLogout}
            >
              <span className="sidebar-icon">🚪</span>
              Logout
            </a>
          </div>
        </div>

        {/* Main Content */}
        <div className="dashboard-main">
          <div className="dashboard-header">
            <h1 className="dashboard-title">Dashboard</h1>
            <p className="dashboard-subtitle">Manage your properties and view analytics</p>
          </div>

          {/* Rest of your existing dashboard content remains the same */}
          {/* Stats Grid */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon primary">
                🏠
              </div>
              <div className="stat-content">
                <div className="stat-number">{userProperties.length}</div>
                <div className="stat-label">Total Properties</div>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon success">
                ✅
              </div>
              <div className="stat-content">
                <div className="stat-number">
                  {userProperties.filter(p => p.status === 'active').length}
                </div>
                <div className="stat-label">Active Listings</div>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon warning">
                🔍
              </div>
              <div className="stat-content">
                <div className="stat-number">{filteredProperties.length}</div>
                <div className="stat-label">Filtered Properties</div>
              </div>
            </div>
          </div>

          {/* Filters Section */}
          <div className="dashboard-section">
            <div className="section-header">
              <h2>Filter & Sort Properties</h2>
              <button 
                className="btn" 
                onClick={clearFilters}
                style={{ background: '#95a5a6', color: 'white' }}
              >
                Clear Filters
              </button>
            </div>
            
            <div className="filter-grid" style={{ padding: 'var(--space-6)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-4)' }}>
              {/* Price Range */}
              <div className="form-group">
                <label>Min Price (₹)</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Min Price"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                />
              </div>
              
              <div className="form-group">
                <label>Max Price (₹)</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Max Price"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                />
              </div>

              {/* Property Type */}
              <div className="form-group">
                <label>Property Type</label>
                <select
                  className="form-control"
                  value={filters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                >
                  <option value="">All Types</option>
                  {uniqueTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              {/* Category */}
              <div className="form-group">
                <label>Category</label>
                <select
                  className="form-control"
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                >
                  <option value="">All Categories</option>
                  {uniqueCategories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              {/* Location Search */}
              <div className="form-group">
                <label>Location</label>
                <select
                  className="form-control"
                  value={filters.location}
                  onChange={(e) => handleFilterChange('location', e.target.value)}
                >
                  <option value="">All Locations</option>
                  {uniqueLocations.map(location => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>

              {/* Sorting */}
              <div className="form-group">
                <label>Sort By</label>
                <select
                  className="form-control"
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                >
                  <option value="latest">Latest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="price-low-high">Price: Low to High</option>
                  <option value="price-high-low">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Active Filters Display */}
            {(filters.minPrice || filters.maxPrice || filters.type || filters.category || filters.location) && (
              <div style={{ padding: 'var(--space-4) var(--space-6)', background: '#e8f4fd', borderTop: '1px solid var(--gray-lighter)' }}>
                <strong>Active Filters:</strong>
                {filters.minPrice && <span style={filterBadgeStyle}>Min Price: ₹{filters.minPrice}</span>}
                {filters.maxPrice && <span style={filterBadgeStyle}>Max Price: ₹{filters.maxPrice}</span>}
                {filters.type && <span style={filterBadgeStyle}>Type: {filters.type}</span>}
                {filters.category && <span style={filterBadgeStyle}>Category: {filters.category}</span>}
                {filters.location && <span style={filterBadgeStyle}>Location: {filters.location}</span>}
              </div>
            )}
          </div>

          {/* Properties Section */}
          <div className="dashboard-section">
            <div className="section-header">
              <h2>
                Your Properties 
                <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--gray)', marginLeft: 'var(--space-2)' }}>
                  (Showing {filteredProperties.length} of {userProperties.length})
                </span>
              </h2>
            </div>

            {loading ? (
              <div style={{ textAlign: 'center', padding: '3rem' }}>
                <div>Loading your properties...</div>
              </div>
            ) : (
              <div style={{ padding: 'var(--space-4)' }}>
                {/* Properties Table View for Horizontal Layout */}
                <div className="properties-table-container">
                  <table className="properties-table">
                    <thead>
                      <tr>
                        <th>Property</th>
                        <th>Price</th>
                        <th>Location</th>
                        <th>Type</th>
                        <th>Category</th>
                        <th>Status</th>
                        <th>Date Added</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProperties.map(property => (
                        <tr key={property.id}>
                          <td>
                            <div className="property-cell">
                              <img 
                                src={property.images || '/default-property.jpg'} 
                                alt={property.title}
                                className="property-image-small"
                                onError={(e) => {
                                  e.target.src = '/default-property.jpg';
                                }}
                              />
                              <div className="property-info-small">
                                <h4>{property.title}</h4>
                                <p>{property.description?.substring(0, 50)}...</p>
                              </div>
                            </div>
                          </td>
                          <td>₹{property.price}</td>
                          <td>{property.location}</td>
                          <td>{property.type}</td>
                          <td>{property.category}</td>
                          <td>
                            <span className={`status-badge status-${property.status || 'active'}`}>
                              {property.status || 'active'}
                            </span>
                          </td>
                          <td>{new Date(property.createdAt).toLocaleDateString()}</td>
                          <td>
                            <div className="table-actions">
                              <button 
                                className="btn btn-primary btn-sm"
                                onClick={() => navigate(`/property/${property.id}`)}
                              >
                                View
                              </button>
                              <button 
                                className="btn btn-warning btn-sm"
                                onClick={() => navigate(`/edit-property/${property.id}`)}
                              >
                                Edit
                              </button>
                              <button 
                                className="btn btn-danger btn-sm"
                                onClick={() => deleteProperty(property.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {filteredProperties.length === 0 && userProperties.length > 0 && (
                    <div style={{ textAlign: 'center', padding: '3rem' }}>
                      <h3>No properties match your filters</h3>
                      <p>Try adjusting your filters to see more properties</p>
                      <button 
                        className="btn btn-primary"
                        onClick={clearFilters}
                      >
                        Clear Filters
                      </button>
                    </div>
                  )}

                  {userProperties.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '3rem' }}>
                      <h3>No properties listed yet</h3>
                      <p>Start by adding your first property listing</p>
                      <button 
                        className="btn btn-primary"
                        onClick={() => navigate('/add-property')}
                      >
                        Add Your First Property
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Style for filter badges
const filterBadgeStyle = {
  display: 'inline-block',
  background: '#3498db',
  color: 'white',
  padding: '0.25rem 0.75rem',
  borderRadius: '15px',
  fontSize: '0.8rem',
  margin: '0.25rem 0.5rem',
  marginLeft: '0.5rem'
};

export default Dashboard;