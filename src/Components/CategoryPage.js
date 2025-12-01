import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../style/header.css';
import '../style/footer.css';
import '../style/CategoryPage.css'; // Make sure this import is correct

const CategoryPage = ({ user, properties }) => {
  const { category } = useParams();
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    type: '',
    minPrice: '',
    maxPrice: '',
    location: '',
    sortBy: 'latest'
  });

  // Decode category from URL
  const decodedCategory = category ? decodeURIComponent(category.replace(/-/g, ' ')) : '';

  // Filter properties by category
  const categoryProperties = properties.filter(property => 
    property.category.toLowerCase() === decodedCategory.toLowerCase()
  );

  // Apply additional filters
  const filteredProperties = categoryProperties.filter(property => {
    return (
      (!filters.type || property.type === filters.type) &&
      (!filters.minPrice || property.price >= parseFloat(filters.minPrice)) &&
      (!filters.maxPrice || property.price <= parseFloat(filters.maxPrice)) &&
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
      type: '',
      minPrice: '',
      maxPrice: '',
      location: '',
      sortBy: 'latest'
    });
  };

  const getCategoryTitle = () => {
    switch (decodedCategory.toLowerCase()) {
      case 'rent': return 'Properties for Rent';
      case 'sale': return 'Properties for Sale';
      case 'new launch': return 'New Launch Projects';
      case 'plot': return 'Plots & Land';
      case 'commercial': return 'Commercial Properties';
      default: return `${decodedCategory} Properties`;
    }
  };

  const getCategoryDescription = () => {
    switch (decodedCategory.toLowerCase()) {
      case 'rent': return 'Find your perfect rental property from our extensive collection';
      case 'sale': return 'Discover properties available for purchase';
      case 'new launch': return 'Explore our latest property projects and developments';
      case 'plot': return 'Browse through available plots and land for your dream project';
      case 'commercial': return 'Find commercial spaces for your business needs';
      default: return `Browse all ${decodedCategory} properties`;
    }
  };

  // Get unique values for filters
  const uniqueTypes = [...new Set(categoryProperties.map(p => p.type))].filter(Boolean);
  const uniqueLocations = [...new Set(categoryProperties.map(p => p.location))].filter(Boolean);

  return (
// ... inside the return statement ...

<div className="category-page">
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
    {/* Page Header - Single Line */}
    <div className="page-header">
      <div className="header-content">
        <div className="header-text">
          <h1>{getCategoryTitle()}</h1>
          <p>{getCategoryDescription()}</p>
        </div>
        <div className="header-stats">
          <span className="stat-badge">{filteredProperties.length} Properties Found</span>
          <span className="stat-badge">{categoryProperties.length} Total in Category</span>
        </div>
      </div>
    </div>

    {/* Filters Section - Single Line */}
    <div className="filters-section">
      <div className="filters-header">
        <h3>Refine Your Search</h3>
        <button className="btn clear-btn" onClick={clearFilters}>
          Clear Filters
        </button>
      </div>
      <div className="filters-content">
        <div className="filter-group">
          <label>Property Type</label>
          <select
            className="filter-control"
            value={filters.type}
            onChange={(e) => handleFilterChange('type', e.target.value)}
          >
            <option value="">All Types</option>
            {uniqueTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Min Price (₹)</label>
          <input
            type="number"
            className="filter-control"
            placeholder="Min Price"
            value={filters.minPrice}
            onChange={(e) => handleFilterChange('minPrice', e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label>Max Price (₹)</label>
          <input
            type="number"
            className="filter-control"
            placeholder="Max Price"
            value={filters.maxPrice}
            onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label>Location</label>
          <select
            className="filter-control"
            value={filters.location}
            onChange={(e) => handleFilterChange('location', e.target.value)}
          >
            <option value="">All Locations</option>
            {uniqueLocations.map(location => (
              <option key={location} value={location}>{location}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Sort By</label>
          <select
            className="filter-control"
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
      {(filters.type || filters.minPrice || filters.maxPrice || filters.location) && (
        <div className="active-filters">
          <strong>Active Filters:</strong>
          {filters.type && <span className="filter-tag">Type: {filters.type}</span>}
          {filters.minPrice && <span className="filter-tag">Min: ₹{filters.minPrice}</span>}
          {filters.maxPrice && <span className="filter-tag">Max: ₹{filters.maxPrice}</span>}
          {filters.location && <span className="filter-tag">Location: {filters.location}</span>}
        </div>
      )}
    </div>

    {/* Properties List - Keep the same structure as before */}
    <div className="properties-list">
      {filteredProperties.length > 0 ? (
        filteredProperties.map(property => (
          <div 
            key={property.id} 
            className="property-row"
            onClick={() => handlePropertyClick(property)}
          >
            {/* Property Image Section */}
            <div className="property-image-section">
              <img 
                src={property.images || '/default-property.jpg'} 
                alt={property.title}
                onError={(e) => {
                  e.target.src = '/default-property.jpg';
                }}
              />
              <div className="property-badge">{property.category}</div>
            </div>

            {/* Property Details Section */}
            <div className="property-details-section">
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
                  <span className="meta-label">Posted by</span>
                  <span className="meta-value">{property.userName}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Date</span>
                  <span className="meta-value">{new Date(property.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Contact</span>
                  <span className="meta-value">{property.userPhone}</span>
                </div>
              </div>
            </div>

            {/* Property Actions Section */}
            <div className="property-actions-section">
              <button className="view-details-btn">
                View Full Details
              </button>
              <div className="contact-info">
                <div className="contact-label">Direct Contact</div>
                <div className="contact-phone">{property.userPhone}</div>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>No Properties Found</h3>
          <p>Try adjusting your filters or browse other categories</p>
          <button 
            className="btn btn-primary"
            onClick={clearFilters}
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  </div>
</div>
  );
};

export default CategoryPage;