import React, { useState, useEffect } from 'react';
import PropertyCard from '../components/PropertyCard';
import { propertyAPI } from '../services/api';

const Buy = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    fetchProperties();
  }, [activeTab]);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      let data;
      
      switch (activeTab) {
        case 'sale':
          data = await propertyAPI.getSaleProperties();
          break;
        case 'rent':
          data = await propertyAPI.getRentProperties();
          break;
        default:
          data = await propertyAPI.getPublicProperties();
      }
      
      setProperties(data);
    } catch (error) {
      console.error('Error fetching properties:', error);
      setError('Failed to load properties');
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Buy or Rent Properties</h1>
        <p className="page-subtitle">
          Find the perfect property whether you're looking to buy or rent
        </p>
      </div>

      {/* Tab Navigation */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            className={`btn ${activeTab === 'all' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => handleTabChange('all')}
          >
            All Properties
          </button>
          <button
            className={`btn ${activeTab === 'sale' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => handleTabChange('sale')}
          >
            For Sale
          </button>
          <button
            className={`btn ${activeTab === 'rent' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => handleTabChange('rent')}
          >
            For Rent
          </button>
        </div>
      </div>

      {loading && <div className="loading">Loading properties...</div>}
      
      {error && <div className="error">{error}</div>}

      {!loading && !error && properties.length === 0 && (
        <div className="no-results">
          No properties available in this category at the moment.
        </div>
      )}

      {!loading && !error && properties.length > 0 && (
        <>
          <div style={{ marginBottom: '2rem', color: '#666', textAlign: 'center' }}>
            Showing {properties.length} properties 
            {activeTab !== 'all' && ` for ${activeTab}`}
          </div>
          <div className="properties-grid">
            {properties.map((property) => (
              <PropertyCard key={property._id} property={property} />
            ))}
          </div>
        </>
      )}

      {/* Information Section */}
      <div style={{ marginTop: '4rem', backgroundColor: '#f8f9fa', padding: '2rem', borderRadius: '10px' }}>
        <h3 style={{ textAlign: 'center', marginBottom: '2rem' }}>Why Choose PropertyHub?</h3>
        <div className="property-detail-specs">
          <div className="spec-item">
            <div className="spec-value">🏠</div>
            <div className="spec-label">Wide Selection</div>
            <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
              Browse through thousands of verified properties
            </p>
          </div>
          <div className="spec-item">
            <div className="spec-value">🔍</div>
            <div className="spec-label">Smart Search</div>
            <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
              Advanced filters to find exactly what you need
            </p>
          </div>
          <div className="spec-item">
            <div className="spec-value">🤝</div>
            <div className="spec-label">Trusted Agents</div>
            <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
              Connect with verified real estate professionals
            </p>
          </div>
          <div className="spec-item">
            <div className="spec-value">💰</div>
            <div className="spec-label">Best Prices</div>
            <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
              Competitive pricing with transparent fees
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Buy;