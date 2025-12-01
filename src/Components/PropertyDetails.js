import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../style/header.css';
import '../style/footer.css';
import '../style/propertydetails.css';

const PropertyDetails = ({ properties }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const property = properties.find(p => p.id === id);

  if (!property) {
    return (
      <div className="container">
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <h2>Property not found</h2>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/')}
          >
            Back to Home
          </button>
        </div>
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
            <button 
              className="btn"
              onClick={() => navigate(-1)}
            >
              Back
            </button>
          </div>
        </nav>
      </header>

      <div className="container">
        <div style={{ background: 'white', borderRadius: '10px', overflow: 'hidden', margin: '2rem 0' }}>
          <img 
            src={property.images || '/default-property.jpg'} 
            alt={property.title}
            style={{ width: '100%', height: '400px', objectFit: 'cover' }}
          />
          
          <div style={{ padding: '2rem' }}>
            <h1>{property.title}</h1>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#e74c3c', margin: '1rem 0' }}>
              ₹{property.price}
            </div>
            
            <div style={{ display: 'flex', gap: '2rem', margin: '1rem 0', flexWrap: 'wrap' }}>
              <span className="property-type">{property.type}</span>
              <span className="property-type">{property.category}</span>
              <span style={{ color: '#7f8c8d' }}>{property.location}</span>
            </div>

            <div style={{ margin: '2rem 0' }}>
              <h3>Description</h3>
              <p style={{ lineHeight: '1.8' }}>{property.description}</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', margin: '2rem 0' }}>
              {property.area && (
                <div style={{ textAlign: 'center', padding: '1rem', background: '#f8f9fa', borderRadius: '5px' }}>
                  <div style={{ fontWeight: 'bold' }}>Area</div>
                  <div>{property.area} sq ft</div>
                </div>
              )}
              
              {property.bedroom && (
                <div style={{ textAlign: 'center', padding: '1rem', background: '#f8f9fa', borderRadius: '5px' }}>
                  <div style={{ fontWeight: 'bold' }}>Bedrooms</div>
                  <div>{property.bedroom}</div>
                </div>
              )}
              
              {property.bathrooms && (
                <div style={{ textAlign: 'center', padding: '1rem', background: '#f8f9fa', borderRadius: '5px' }}>
                  <div style={{ fontWeight: 'bold' }}>Bathrooms</div>
                  <div>{property.bathrooms}</div>
                </div>
              )}
            </div>

            {property.amenities && (
              <div style={{ margin: '2rem 0' }}>
                <h3>Amenities</h3>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {property.amenities.split(',').map((amenity, index) => (
                    <span 
                      key={index}
                      style={{ 
                        background: '#3498db', 
                        color: 'white', 
                        padding: '0.5rem 1rem', 
                        borderRadius: '20px',
                        fontSize: '0.9rem'
                      }}
                    >
                      {amenity.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div style={{ background: '#f8f9fa', padding: '1.5rem', borderRadius: '5px', marginTop: '2rem' }}>
              <h3>Contact Information</h3>
              <p><strong>Posted by:</strong> {property.userName}</p>
              <p><strong>Email:</strong> {property.userEmail}</p>
              <p><strong>Phone:</strong> {property.userPhone}</p>
              {property.contactInfo && (
                <p><strong>Additional Info:</strong> {property.contactInfo}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;