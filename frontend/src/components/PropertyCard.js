import React from 'react';
import { Link } from 'react-router-dom';

const PropertyCard = ({ property }) => {
  const formatPrice = (price, type) => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);

    return type === 'rent' ? `${formatted}/month` : formatted;
  };

  return (
    <div className="card">
      <div className="card-image">
        {property.images && property.images.length > 0 ? (
          <img src={property.images[0]} alt={property.title} />
        ) : (
          <span>No Image Available</span>
        )}
      </div>
      
      <div className="card-content">
        <h3 className="card-title">{property.title}</h3>
        <p className="card-description">{property.description}</p>
        
        <div className="card-details">
          <span>📍 {property.location}</span>
          {property.bedrooms && <span>🛏️ {property.bedrooms} beds</span>}
          {property.bathrooms && <span>🚿 {property.bathrooms} baths</span>}
          {property.area && <span>📐 {property.area} sqft</span>}
        </div>

        <div className="card-price">
          {formatPrice(property.price, property.type)}
        </div>

        {property.features && property.features.length > 0 && (
          <div className="card-features">
            {property.features.slice(0, 3).map((feature, index) => (
              <span key={index} className="feature-tag">
                {feature}
              </span>
            ))}
            {property.features.length > 3 && (
              <span className="feature-tag">+{property.features.length - 3} more</span>
            )}
          </div>
        )}

        <div className="card-actions">
          <Link to={`/property/${property._id}`} className="btn btn-primary">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;