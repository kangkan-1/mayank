import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Property API calls
export const propertyAPI = {
  // Get all public properties
  getPublicProperties: async () => {
    const response = await api.get('/properties/public');
    return response.data;
  },

  // Get properties for sale
  getSaleProperties: async () => {
    const response = await api.get('/properties/sale');
    return response.data;
  },

  // Get properties for rent
  getRentProperties: async () => {
    const response = await api.get('/properties/rent');
    return response.data;
  },

  // Get single property
  getProperty: async (id) => {
    const response = await api.get(`/properties/${id}`);
    return response.data;
  },

  // Search properties
  searchProperties: async (query, filters = {}) => {
    const params = new URLSearchParams();
    if (filters.type) params.append('type', filters.type);
    if (filters.minPrice) params.append('minPrice', filters.minPrice);
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
    if (filters.category) params.append('category', filters.category);

    const response = await api.get(`/properties/search/${query}?${params.toString()}`);
    return response.data;
  },

  // Create property (authenticated)
  createProperty: async (propertyData) => {
    const response = await api.post('/properties', propertyData);
    return response.data;
  },

  // Update property (authenticated)
  updateProperty: async (id, propertyData) => {
    const response = await api.put(`/properties/${id}`, propertyData);
    return response.data;
  },

  // Delete property (authenticated)
  deleteProperty: async (id) => {
    const response = await api.delete(`/properties/${id}`);
    return response.data;
  },
};

export default api;