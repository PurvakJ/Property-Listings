import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import apiService from '../services/api';
import '../style/header.css';
import '../style/footer.css';
import '../style/main.css';
import '../style/property-form.css';

const AddProperty = ({ user, onPropertyAdded }) => {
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
    images: [], // Changed to array for multiple images
    contactInfo: ''
  });

  const [imageUrls, setImageUrls] = useState('');
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageUrlChange = (e) => {
    setImageUrls(e.target.value);
  };

  const processImageUrls = () => {
    if (!imageUrls.trim()) return;

    const urls = imageUrls.split(',')
      .map(url => url.trim())
      .filter(url => url.length > 0 && url.startsWith('http'));

    if (urls.length === 0) {
      alert('Please enter valid image URLs starting with http or https');
      return;
    }

    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...urls]
    }));
    setImageUrls('');
  };

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const files = Array.from(e.dataTransfer.files);
      handleFiles(files);
    }
  }, []);

  const handleFiles = (files) => {
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    
    if (imageFiles.length === 0) {
      alert('Please drop only image files (JPEG, PNG, GIF, etc.)');
      return;
    }

    if (imageFiles.length > 5) {
      alert('You can upload maximum 5 images');
      return;
    }

    // Convert files to data URLs for preview and storage
    const fileReaders = imageFiles.map(file => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve({
          url: e.target.result,
          name: file.name,
          type: file.type
        });
        reader.readAsDataURL(file);
      });
    });

    Promise.all(fileReaders).then(imageData => {
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, ...imageData.map(img => img.url)]
      }));
    });
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(Array.from(e.target.files));
      // Reset file input to allow selecting same files again
      e.target.value = '';
    }
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      alert('Please login first!');
      navigate('/auth');
      return;
    }

    // Validate required fields
    if (!formData.title || !formData.description || !formData.type || 
        !formData.category || !formData.price || !formData.location) {
      alert('Please fill all required fields');
      return;
    }

    setLoading(true);

    try {
      // Use default image if no images provided, otherwise use all images
      const finalImages = formData.images.length > 0 
        ? formData.images 
        : ['https://png.pngtree.com/png-vector/20220122/ourmid/pngtree-modern-house-illustration-vector-png-image_4337263.png'];

      const propertyData = {
        title: formData.title,
        description: formData.description,
        type: formData.type,
        category: formData.category,
        price: parseFloat(formData.price),
        location: formData.location,
        area: formData.area || null,
        bedroom: formData.bedroom || null,
        bathrooms: formData.bathrooms || null,
        amenities: formData.amenities || '',
        images: finalImages, // This should be an array of image URLs/data URLs
        contactInfo: formData.contactInfo || '',
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        userPhone: user.phone || ''
      };

      console.log('Adding property with images:', finalImages);
      const result = await apiService.addProperty(propertyData);
      
      if (result.success) {
        alert('Property added successfully!');

        // Reset form
        setFormData({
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
          images: [],
          contactInfo: ''
        });
        setImageUrls('');
        
        if (onPropertyAdded) {
          onPropertyAdded();
        }
        
        // Redirect to dashboard
        navigate('/dashboard');
      } else {
        alert(result.message || 'Failed to add property');
      }
    } catch (error) {
      console.error('Error adding property:', error);
      alert('Error adding property. Please check console for details.');
    } finally {
      setLoading(false);
    }
  };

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
          <h2>Add New Property</h2>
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
                placeholder="Enter property title"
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
                placeholder="Describe your property in detail"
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
                min="0"
                placeholder="Enter price in INR"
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
                placeholder="Enter property location"
              />
            </div>

            <div className="form-group">
              <label>Area (sq ft)</label>
              <input
                type="number"
                name="area"
                className="form-control"
                value={formData.area}
                onChange={handleChange}
                placeholder="e.g., 1500"
                min="0"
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
                min="0"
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
                min="0"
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

            {/* Updated Images Section */}
            <div className="form-group">
              <label>Property Images (Max 5 images)</label>
              
              {/* Drag and Drop Area */}
              <div 
                className={`drag-drop-area ${dragActive ? 'drag-active' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <div className="drag-drop-content">
                  <p>📁 Drag & Drop multiple images here</p>
                  <p className="drag-drop-subtext">or</p>
                  <input
                    type="file"
                    id="file-input"
                    multiple
                    accept="image/*"
                    onChange={handleFileInput}
                    className="file-input"
                  />
                  <label htmlFor="file-input" className="file-input-label">
                    📸 Browse Files
                  </label>
                  <p className="drag-drop-hint">Supports JPG, PNG, GIF (Max 5 images)</p>
                </div>
              </div>

              {/* URL Input */}
              <div className="url-input-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Paste image URLs separated by commas"
                  value={imageUrls}
                  onChange={handleImageUrlChange}
                />
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={processImageUrls}
                  disabled={!imageUrls.trim() || formData.images.length >= 5}
                >
                  Add URLs
                </button>
              </div>

              {/* Image Previews */}
              {formData.images.length > 0 && (
                <div className="image-previews">
                  <div className="preview-header">
                    <h4>Selected Images ({formData.images.length}/5)</h4>
                    {formData.images.length >= 5 && (
                      <span className="max-images-warning">Maximum 5 images reached</span>
                    )}
                  </div>
                  <div className="preview-grid">
                    {formData.images.map((image, index) => (
                      <div key={index} className="image-preview">
                        <img 
                          src={image} 
                          alt={`Preview ${index + 1}`} 
                          onError={(e) => {
                            e.target.src = 'https://png.pngtree.com/png-vector/20220122/ourmid/pngtree-modern-house-illustration-vector-png-image_4337263.png';
                          }}
                        />
                        <span className="image-number">{index + 1}</span>
                        <button
                          type="button"
                          className="remove-image-btn"
                          onClick={() => removeImage(index)}
                          title="Remove image"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Default Image Notice */}
              {formData.images.length === 0 && (
                <p className="default-image-notice">
                  ℹ️ Default house image will be used if no images are provided
                </p>
              )}
            </div>

            <div className="form-group">
              <label>Contact Information</label>
              <input
                type="text"
                name="contactInfo"
                className="form-control"
                placeholder="Additional contact details (phone, email, etc.)"
                value={formData.contactInfo}
                onChange={handleChange}
              />
            </div>

            <button 
              type="submit" 
              className="btn btn-primary submit-btn"
              disabled={loading}
            >
              {loading ? '📤 Adding Property...' : '🏠 Add Property'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddProperty;