import React, { useState, useEffect } from 'react';
import PropertyCard from '../components/PropertyCard';
import { propertyAPI } from '../services/api';

const Sale = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSaleProperties();
  }, []);

  const fetchSaleProperties = async () => {
    try {
      setLoading(true);
      const data = await propertyAPI.getSaleProperties();
      setProperties(data);
    } catch (error) {
      console.error('Error fetching sale properties:', error);
      setError('Failed to load properties for sale');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Properties for Sale</h1>
        <p className="page-subtitle">
          Discover your dream home from our selection of properties for sale
        </p>
      </div>

      {loading && <div className="loading">Loading properties for sale...</div>}
      
      {error && <div className="error">{error}</div>}

      {!loading && !error && properties.length === 0 && (
        <div className="no-results">
          No properties for sale available at the moment.
        </div>
      )}

      {!loading && !error && properties.length > 0 && (
        <>
          <div style={{ marginBottom: '2rem', color: '#666' }}>
            {properties.length} properties for sale
          </div>
          <div className="properties-grid">
            {properties.map((property) => (
              <PropertyCard key={property._id} property={property} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Sale;