import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import apiService from '../services/api';
import '../style/header.css';
import '../style/footer.css';
import '../style/main.css';
import '../style/property-form.css';

const EditProperty = ({ user, onPropertyUpdated }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: '',
    category: '',
    price: '',
    location: '',
    area: '',
    bedroom: '',
    bathrooms: '',
    amenities: '',
    images: '',
    contactInfo: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [property, setProperty] = useState(null);

  useEffect(() => {
    loadProperty();
  }, [id]);

  const loadProperty = async () => {
    try {
      setLoading(true);
      const result = await apiService.getPropertyById(id);
      
      if (result.success) {
        // Check if the property belongs to the current user
        if (result.property.userId !== user.id) {
          alert('You are not authorized to edit this property');
          navigate('/dashboard');
          return;
        }
        
        setProperty(result.property);
        setFormData({
          title: result.property.title,
          description: result.property.description,
          type: result.property.type,
          category: result.property.category,
          price: result.property.price,
          location: result.property.location,
          area: result.property.area,
          bedroom: result.property.bedroom,
          bathrooms: result.property.bathrooms,
          amenities: result.property.amenities,
          images: result.property.images,
          contactInfo: result.property.contactInfo
        });
      } else {
        alert('Property not found');
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Error loading property:', error);
      alert('Error loading property details');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      alert('Please login first!');
      navigate('/auth');
      return;
    }

    setLoading(true);
    
    try {
      const result = await apiService.updateProperty(id, formData);
      
      if (result.success) {
        alert('Property updated successfully!');
        
        // Call the callback to refresh properties
        if (onPropertyUpdated) {
          onPropertyUpdated();
        }
        
        // Redirect to dashboard
        navigate('/dashboard');
      } else {
        alert(result.message || 'Failed to update property');
      }
    } catch (error) {
      console.error('Error updating property:', error);
      alert('Error updating property. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading && !property) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <div>Loading property details...</div>
      </div>
    );
  }

  return (
    <div>
      <header className="header">
        <nav className="navbar">
          <div className="logo">RealEstatePro</div>
          <div className="nav-links">
            <a href="/">Home</a>
            <a href="/dashboard">Dashboard</a>
            <span>Welcome, {user?.name}</span>
          </div>
        </nav>
      </header>

      <div className="container">
        <div className="form-box">
          <h2>Edit Property</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Property Title *</label>
              <input
                type="text"
                name="title"
                className="form-control"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                name="description"
                className="form-control"
                rows="4"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Property Type *</label>
              <select
                name="type"
                className="form-control"
                value={formData.type}
                onChange={handleChange}
                required
              >
                <option value="">Select Type</option>
                <option value="Flat">Flat/Apartment</option>
                <option value="Villa">Villa</option>
                <option value="Plot">Plot</option>
                <option value="Commercial">Commercial</option>
                <option value="Farm House">Farm House</option>
              </select>
            </div>

            <div className="form-group">
              <label>Category *</label>
              <select
                name="category"
                className="form-control"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="Rent">For Rent</option>
                <option value="Sale">For Sale</option>
                <option value="New Launch">New Launch Project</option>
              </select>
            </div>

            <div className="form-group">
              <label>Price (₹) *</label>
              <input
                type="number"
                name="price"
                className="form-control"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Location *</label>
              <input
                type="text"
                name="location"
                className="form-control"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Area (sq ft)</label>
              <input
                type="text"
                name="area"
                className="form-control"
                value={formData.area}
                onChange={handleChange}
                placeholder="e.g., 1500"
              />
            </div>

            <div className="form-group">
              <label>Bedrooms</label>
              <input
                type="number"
                name="bedroom"
                className="form-control"
                value={formData.bedroom}
                onChange={handleChange}
                placeholder="e.g., 3"
              />
            </div>

            <div className="form-group">
              <label>Bathrooms</label>
              <input
                type="number"
                name="bathrooms"
                className="form-control"
                value={formData.bathrooms}
                onChange={handleChange}
                placeholder="e.g., 2"
              />
            </div>

            <div className="form-group">
              <label>Amenities (comma separated)</label>
              <input
                type="text"
                name="amenities"
                className="form-control"
                placeholder="Swimming Pool, Gym, Garden, etc."
                value={formData.amenities}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Image URL</label>
              <input
                type="url"
                name="images"
                className="form-control"
                placeholder="https://example.com/image.jpg"
                value={formData.images}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Contact Information</label>
              <input
                type="text"
                name="contactInfo"
                className="form-control"
                placeholder="Additional contact details"
                value={formData.contactInfo}
                onChange={handleChange}
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
  <button 
    type="submit" 
    className="btn btn-primary"
    disabled={loading}
    style={{ 
      flex: '1 1 50%', // Each button takes equal 50% width
      width: '100%',
      padding: '12px 24px',
      fontSize: '16px'
    }}
  >
    {loading ? 'Updating Property...' : 'Update Property'}
  </button>
  <button 
    type="button" 
    className="btn"
    onClick={() => navigate('/dashboard')}
    style={{ 
      flex: '1 1 50%', // Same flex property
      width: '100%',
      padding: '12px 24px',
      fontSize: '16px',
      background: '#95a5a6', 
      color: 'white',
      border: 'none'
    }}
  >
    Cancel
  </button>
</div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditProperty;