import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { propertyAPI } from '../services/api';

const Home = () => {
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchFeaturedProperties();
  }, []);

  const fetchFeaturedProperties = async () => {
    try {
      setLoading(true);
      const properties = await propertyAPI.getPublicProperties();
      // Show only first 6 properties as featured
      setFeaturedProperties(properties.slice(0, 6));
    } catch (error) {
      console.error('Error fetching featured properties:', error);
      setError('Failed to load featured properties');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Find Your Dream Property</h1>
          <p className="hero-subtitle">
            Discover the perfect home, apartment, or commercial space with PropertyHub. 
            Browse thousands of listings, connect with trusted agents, and make your move today.
          </p>
          <div className="hero-buttons">
            <Link to="/rent" className="btn btn-primary">
              Find Rentals
            </Link>
            <Link to="/sale" className="btn btn-secondary">
              Browse Sales
            </Link>
            <Link to="/buy" className="btn btn-outline">
              Start Buying
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="container">
        <div className="page-header">
          <h2 className="page-title">Featured Properties</h2>
          <p className="page-subtitle">
            Check out our handpicked selection of the best properties available right now
          </p>
        </div>

        {loading && <div className="loading">Loading featured properties...</div>}
        
        {error && <div className="error">{error}</div>}

        {!loading && !error && featuredProperties.length === 0 && (
          <div className="no-results">
            No featured properties available at the moment.
          </div>
        )}

        {!loading && !error && featuredProperties.length > 0 && (
          <>
            <div className="properties-grid">
              {featuredProperties.map((property) => (
                <PropertyCard key={property._id} property={property} />
              ))}
            </div>
            
            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
              <Link to="/public" className="btn btn-primary">
                View All Properties
              </Link>
            </div>
          </>
        )}
      </section>

      {/* Quick Stats Section */}
      <section style={{ backgroundColor: '#f8f9fa', padding: '4rem 0', marginTop: '4rem' }}>
        <div className="container">
          <div className="property-detail-specs">
            <div className="spec-item">
              <div className="spec-value">1000+</div>
              <div className="spec-label">Properties Listed</div>
            </div>
            <div className="spec-item">
              <div className="spec-value">500+</div>
              <div className="spec-label">Happy Customers</div>
            </div>
            <div className="spec-item">
              <div className="spec-value">50+</div>
              <div className="spec-label">Trusted Agents</div>
            </div>
            <div className="spec-item">
              <div className="spec-value">25+</div>
              <div className="spec-label">Cities Covered</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;