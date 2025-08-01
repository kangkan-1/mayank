import React, { useState, useEffect } from 'react';
import PropertyCard from '../components/PropertyCard';
import { propertyAPI } from '../services/api';

const Public = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    type: '',
    category: '',
    minPrice: '',
    maxPrice: ''
  });

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const data = await propertyAPI.getPublicProperties();
      setProperties(data);
    } catch (error) {
      console.error('Error fetching properties:', error);
      setError('Failed to load properties');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      fetchProperties();
      return;
    }

    try {
      setLoading(true);
      const data = await propertyAPI.searchProperties(searchQuery, filters);
      setProperties(data);
    } catch (error) {
      console.error('Error searching properties:', error);
      setError('Failed to search properties');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const clearFilters = () => {
    setSearchQuery('');
    setFilters({
      type: '',
      category: '',
      minPrice: '',
      maxPrice: ''
    });
    fetchProperties();
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Public Properties</h1>
        <p className="page-subtitle">
          Browse all available properties in our public listings
        </p>
      </div>

      {/* Search and Filter Section */}
      <div className="search-container">
        <form onSubmit={handleSearch} className="search-form">
          <div className="form-group search-input">
            <input
              type="text"
              className="form-input"
              placeholder="Search properties by title, location, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="form-group">
            <select
              name="type"
              className="form-input"
              value={filters.type}
              onChange={handleFilterChange}
            >
              <option value="">All Types</option>
              <option value="sale">For Sale</option>
              <option value="rent">For Rent</option>
            </select>
          </div>

          <div className="form-group">
            <select
              name="category"
              className="form-input"
              value={filters.category}
              onChange={handleFilterChange}
            >
              <option value="">All Categories</option>
              <option value="house">House</option>
              <option value="apartment">Apartment</option>
              <option value="commercial">Commercial</option>
              <option value="land">Land</option>
            </select>
          </div>

          <div className="form-group">
            <input
              type="number"
              name="minPrice"
              className="form-input"
              placeholder="Min Price"
              value={filters.minPrice}
              onChange={handleFilterChange}
            />
          </div>

          <div className="form-group">
            <input
              type="number"
              name="maxPrice"
              className="form-input"
              placeholder="Max Price"
              value={filters.maxPrice}
              onChange={handleFilterChange}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Search
          </button>

          <button type="button" onClick={clearFilters} className="btn btn-outline">
            Clear
          </button>
        </form>
      </div>

      {/* Results Section */}
      {loading && <div className="loading">Loading properties...</div>}
      
      {error && <div className="error">{error}</div>}

      {!loading && !error && properties.length === 0 && (
        <div className="no-results">
          No properties found. Try adjusting your search criteria.
        </div>
      )}

      {!loading && !error && properties.length > 0 && (
        <>
          <div style={{ marginBottom: '2rem', color: '#666' }}>
            Found {properties.length} properties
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

export default Public;