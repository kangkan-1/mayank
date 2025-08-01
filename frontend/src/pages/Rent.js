import React, { useState, useEffect } from 'react';
import PropertyCard from '../components/PropertyCard';
import { propertyAPI } from '../services/api';

const Rent = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRentProperties();
  }, []);

  const fetchRentProperties = async () => {
    try {
      setLoading(true);
      const data = await propertyAPI.getRentProperties();
      setProperties(data);
    } catch (error) {
      console.error('Error fetching rent properties:', error);
      setError('Failed to load rental properties');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Properties for Rent</h1>
        <p className="page-subtitle">
          Find the perfect rental property for your next home
        </p>
      </div>

      {loading && <div className="loading">Loading rental properties...</div>}
      
      {error && <div className="error">{error}</div>}

      {!loading && !error && properties.length === 0 && (
        <div className="no-results">
          No rental properties available at the moment.
        </div>
      )}

      {!loading && !error && properties.length > 0 && (
        <>
          <div style={{ marginBottom: '2rem', color: '#666' }}>
            {properties.length} rental properties available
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

export default Rent;