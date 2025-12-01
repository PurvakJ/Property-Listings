import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../style/header.css';
import '../style/footer.css';
import '../style/main.css';
import '../style/typepage.css';

const TypePage = ({ user, properties }) => {
  const { type } = useParams();
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    category: '',
    minPrice: '',
    maxPrice: '',
    location: '',
    sortBy: 'latest'
  });

  // Decode type from URL and map to proper type names
  const getDecodedType = () => {
    const typeMap = {
      'flats': 'Flat',
      'villas': 'Villa',
      'plots': 'Plot',
      'commercial': 'Commercial',
      'farm-houses': 'Farm House'
    };
    
    return typeMap[type.toLowerCase()] || type.replace('-', ' ');
  };

  const decodedType = getDecodedType();

  // Filter properties by type
  const typeProperties = properties.filter(property => 
    property.type.toLowerCase() === decodedType.toLowerCase()
  );

  // Apply additional filters
  const filteredProperties = typeProperties.filter(property => {
    return (
      (!filters.category || property.category === filters.category) &&
      (!filters.minPrice || property.price >= filters.minPrice) &&
      (!filters.maxPrice || property.price <= filters.maxPrice) &&
      (!filters.location || property.location.toLowerCase().includes(filters.location.toLowerCase()))
    );
  }).sort((a, b) => {
    switch (filters.sortBy) {
      case 'price-low-high':
        return parseFloat(a.price) - parseFloat(b.price);
      case 'price-high-low':
        return parseFloat(b.price) - parseFloat(a.price);
      case 'latest':
        return new Date(b.createdAt) - new Date(a.createdAt);
      case 'oldest':
        return new Date(a.createdAt) - new Date(b.createdAt);
      default:
        return 0;
    }
  });

  const handlePropertyClick = (property) => {
    if (!user) {
      navigate('/auth');
    } else {
      navigate(`/property/${property.id}`);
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
      category: '',
      minPrice: '',
      maxPrice: '',
      location: '',
      sortBy: 'latest'
    });
  };

  const getTypeTitle = () => {
    const titleMap = {
      'flat': 'Flats & Apartments',
      'villa': 'Villas & Independent Houses',
      'plot': 'Plots & Land',
      'commercial': 'Commercial Properties',
      'farm house': 'Farm Houses'
    };
    
    return titleMap[decodedType.toLowerCase()] || `${decodedType} Properties`;
  };

  const getTypeDescription = () => {
    const descriptionMap = {
      'flat': 'Discover modern flats and apartments with premium amenities',
      'villa': 'Explore luxurious villas and independent houses',
      'plot': 'Find the perfect plot for your dream project',
      'commercial': 'Commercial spaces for offices, shops, and businesses',
      'farm house': 'Peaceful farm houses and countryside properties'
    };
    
    return descriptionMap[decodedType.toLowerCase()] || `Browse all ${decodedType} properties`;
  };

  const getTypeIcon = () => {
    const iconMap = {
      'flat': '🏢',
      'villa': '🏡',
      'plot': '📐',
      'commercial': '🏬',
      'farm house': '🌾'
    };
    
    return iconMap[decodedType.toLowerCase()] || '🏠';
  };

  // Get unique values for filters
  const uniqueCategories = [...new Set(typeProperties.map(p => p.category))].filter(Boolean);
  const uniqueLocations = [...new Set(typeProperties.map(p => p.location))].filter(Boolean);

  return (
    <div className="type-page">
      <header className="header sticky-header">
        <nav className="navbar">
          <div className="logo">
            <span className="logo-icon">🏠</span>
            RealEstatePro
          </div>
          <div className="nav-links">
            <button className="btn btn-outline" onClick={() => navigate('/')}>
              ← Back to Home
            </button>
            {user ? (
              <>
                <span className="welcome-text">Welcome, {user.name}</span>
                <a href="/dashboard" className="nav-link">Dashboard</a>
              </>
            ) : (
              <a href="/auth" className="nav-link">Login/Signup</a>
            )}
          </div>
        </nav>
      </header>

      <div className="container">
        {/* Page Header */}
        <div className="page-header">
          <div className="type-icon-large">{getTypeIcon()}</div>
          <h1>{getTypeTitle()}</h1>
          <p>{getTypeDescription()}</p>
          <div className="page-stats">
            <span className="stat-badge">{filteredProperties.length} Properties Found</span>
            <span className="stat-badge">{typeProperties.length} Total {decodedType}s</span>
          </div>
        </div>

        {/* Filters Section */}
        <div className="filters-section">
          <div className="filters-header">
            <h3>Refine Your Search</h3>
            <button className="btn clear-btn" onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
          <div className="filters-grid">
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

          {/* Active Filters */}
          {(filters.category || filters.minPrice || filters.maxPrice || filters.location) && (
            <div className="active-filters">
              <strong>Active Filters:</strong>
              {filters.category && <span className="filter-tag">Category: {filters.category}</span>}
              {filters.minPrice && <span className="filter-tag">Min: ₹{filters.minPrice}</span>}
              {filters.maxPrice && <span className="filter-tag">Max: ₹{filters.maxPrice}</span>}
              {filters.location && <span className="filter-tag">Location: {filters.location}</span>}
            </div>
          )}
        </div>

        {/* Properties List */}
        <div className="properties-list">
          {filteredProperties.length > 0 ? (
            filteredProperties.map(property => (
              <div 
                key={property.id} 
                className="property-row"
                onClick={() => handlePropertyClick(property)}
              >
                <div className="property-image">
                  <img 
                    src={property.images || '/default-property.jpg'} 
                    alt={property.title}
                    onError={(e) => {
                      e.target.src = '/default-property.jpg';
                    }}
                  />
                  <div className="property-badge">{property.category}</div>
                </div>
                <div className="property-details">
                  <div className="property-header">
                    <h3 className="property-title">{property.title}</h3>
                    <div className="property-price">₹{Number(property.price).toLocaleString()}</div>
                  </div>
                  <p className="property-location">
                    <span className="location-icon">📍</span> 
                    {property.location}
                  </p>
                  <div className="property-tags">
                    <span className="tag type-tag">{property.type}</span>
                    <span className="tag status-tag">{property.status || 'Available'}</span>
                  </div>
                  <p className="property-description">
                    {property.description}
                  </p>
                  <div className="property-meta">
                    <div className="meta-item">
                      <span className="meta-label">Posted by:</span>
                      <span className="meta-value">{property.userName}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-label">Date:</span>
                      <span className="meta-value">{new Date(property.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-label">Contact:</span>
                      <span className="meta-value">{property.userPhone}</span>
                    </div>
                  </div>
                  <button className="btn btn-primary view-details-btn">
                    View Full Details
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3>No {decodedType} Properties Found</h3>
              <p>Try adjusting your filters or browse other property types</p>
              <div className="empty-state-actions">
                <button 
                  className="btn btn-primary"
                  onClick={clearFilters}
                >
                  Clear Filters
                </button>
                <button 
                  className="btn btn-outline"
                  onClick={() => navigate('/')}
                >
                  Back to Home
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Related Types Section */}
        {filteredProperties.length > 0 && (
          <div className="related-types">
            <h3>Browse Other Property Types</h3>
            <div className="related-types-grid">
              {[
                { type: 'flats', name: 'Flats', icon: '🏢' },
                { type: 'villas', name: 'Villas', icon: '🏡' },
                { type: 'plots', name: 'Plots', icon: '📐' },
                { type: 'commercial', name: 'Commercial', icon: '🏬' },
                { type: 'farm-houses', name: 'Farm Houses', icon: '🌾' }
              ]
              .filter(item => item.type !== type)
              .map(item => (
                <div 
                  key={item.type}
                  className="related-type-card"
                  onClick={() => navigate(`/type/${item.type}`)}
                >
                  <div className="related-type-icon">{item.icon}</div>
                  <span className="related-type-name">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TypePage;