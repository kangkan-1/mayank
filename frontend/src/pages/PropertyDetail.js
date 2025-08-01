import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { propertyAPI } from '../services/api';

const PropertyDetail = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProperty();
  }, [id]);

  const fetchProperty = async () => {
    try {
      setLoading(true);
      const data = await propertyAPI.getProperty(id);
      setProperty(data);
    } catch (error) {
      console.error('Error fetching property:', error);
      setError('Failed to load property details');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price, type) => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);

    return type === 'rent' ? `${formatted}/month` : formatted;
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading property details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">{error}</div>
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link to="/public" className="btn btn-primary">
            Back to Properties
          </Link>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="container">
        <div className="no-results">Property not found</div>
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link to="/public" className="btn btn-primary">
            Back to Properties
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      {/* Back Button */}
      <div style={{ marginBottom: '2rem' }}>
        <Link to="/public" className="btn btn-outline">
          ← Back to Properties
        </Link>
      </div>

      {/* Property Details */}
      <div className="property-detail">
        <div className="property-detail-image">
          {property.images && property.images.length > 0 ? (
            <img src={property.images[0]} alt={property.title} />
          ) : (
            <span>No Image Available</span>
          )}
        </div>

        <div className="property-detail-content">
          <h1 className="property-detail-title">{property.title}</h1>
          
          <div className="property-detail-price">
            {formatPrice(property.price, property.type)}
          </div>

          <div className="property-detail-location">
            📍 {property.location}
          </div>

          {/* Property Specifications */}
          <div className="property-detail-specs">
            {property.bedrooms && (
              <div className="spec-item">
                <div className="spec-value">{property.bedrooms}</div>
                <div className="spec-label">Bedrooms</div>
              </div>
            )}
            {property.bathrooms && (
              <div className="spec-item">
                <div className="spec-value">{property.bathrooms}</div>
                <div className="spec-label">Bathrooms</div>
              </div>
            )}
            {property.area && (
              <div className="spec-item">
                <div className="spec-value">{property.area}</div>
                <div className="spec-label">Sq Ft</div>
              </div>
            )}
            <div className="spec-item">
              <div className="spec-value">{property.type === 'sale' ? 'Sale' : 'Rent'}</div>
              <div className="spec-label">Type</div>
            </div>
            <div className="spec-item">
              <div className="spec-value" style={{ textTransform: 'capitalize' }}>
                {property.category}
              </div>
              <div className="spec-label">Category</div>
            </div>
          </div>

          {/* Description */}
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Description</h3>
            <p style={{ lineHeight: 1.6, color: '#666' }}>{property.description}</p>
          </div>

          {/* Features */}
          {property.features && property.features.length > 0 && (
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1rem' }}>Features & Amenities</h3>
              <div className="card-features">
                {property.features.map((feature, index) => (
                  <span key={index} className="feature-tag">
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Agent Information */}
          {property.agent && (
            <div style={{ 
              backgroundColor: '#f8f9fa', 
              padding: '1.5rem', 
              borderRadius: '5px',
              marginBottom: '2rem'
            }}>
              <h3 style={{ marginBottom: '1rem' }}>Contact Agent</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div>
                  <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>
                    {property.agent.username}
                  </div>
                  <div style={{ color: '#666' }}>
                    {property.agent.email}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" style={{ flex: 1 }}>
              Contact Agent
            </button>
            <button className="btn btn-outline" style={{ flex: 1 }}>
              Schedule Viewing
            </button>
            <button className="btn btn-secondary">
              ❤️ Save
            </button>
          </div>

          {/* Property Info */}
          <div style={{ 
            marginTop: '2rem', 
            padding: '1rem', 
            backgroundColor: '#f8f9fa', 
            borderRadius: '5px',
            fontSize: '0.9rem',
            color: '#666'
          }}>
            <p><strong>Property ID:</strong> {property._id}</p>
            <p><strong>Listed:</strong> {new Date(property.createdAt).toLocaleDateString()}</p>
            {property.isPublic ? (
              <p><strong>Status:</strong> Public Listing</p>
            ) : (
              <p><strong>Status:</strong> Private Listing</p>
            )}
          </div>
        </div>
      </div>

      {/* Similar Properties Section */}
      <div style={{ marginTop: '4rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>
          Similar Properties
        </h2>
        <div style={{ textAlign: 'center' }}>
          <Link to={`/${property.type}`} className="btn btn-primary">
            View More {property.type === 'sale' ? 'Properties for Sale' : 'Rental Properties'}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;