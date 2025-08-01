const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// User Schema
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'agent', 'admin'], default: 'user' },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Property Schema
const propertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  location: { type: String, required: true },
  type: { type: String, enum: ['sale', 'rent'], required: true },
  category: { type: String, enum: ['house', 'apartment', 'commercial', 'land'], required: true },
  bedrooms: { type: Number },
  bathrooms: { type: Number },
  area: { type: Number }, // in square feet
  images: [{ type: String }],
  features: [{ type: String }],
  agent: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isPublic: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

const Property = mongoose.model('Property', propertySchema);

// Auth Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Routes

// Health Check
app.get('/', (req, res) => {
  res.json({ message: 'Property API Server is running!' });
});

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create user
    const user = new User({
      username,
      email,
      password: hashedPassword,
      role: role || 'user'
    });

    await user.save();

    // Generate token
    const token = jwt.sign(
      { userId: user._id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = jwt.sign(
      { userId: user._id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Property Routes

// Get all public properties
app.get('/api/properties/public', async (req, res) => {
  try {
    const properties = await Property.find({ isPublic: true })
      .populate('agent', 'username email')
      .sort({ createdAt: -1 });
    res.json(properties);
  } catch (error) {
    console.error('Error fetching public properties:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get properties for sale
app.get('/api/properties/sale', async (req, res) => {
  try {
    const properties = await Property.find({ type: 'sale', isPublic: true })
      .populate('agent', 'username email')
      .sort({ createdAt: -1 });
    res.json(properties);
  } catch (error) {
    console.error('Error fetching sale properties:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get properties for rent
app.get('/api/properties/rent', async (req, res) => {
  try {
    const properties = await Property.find({ type: 'rent', isPublic: true })
      .populate('agent', 'username email')
      .sort({ createdAt: -1 });
    res.json(properties);
  } catch (error) {
    console.error('Error fetching rental properties:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all properties (authenticated)
app.get('/api/properties', authenticateToken, async (req, res) => {
  try {
    const properties = await Property.find()
      .populate('agent', 'username email')
      .sort({ createdAt: -1 });
    res.json(properties);
  } catch (error) {
    console.error('Error fetching properties:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single property
app.get('/api/properties/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate('agent', 'username email');
    
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    res.json(property);
  } catch (error) {
    console.error('Error fetching property:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create property (authenticated)
app.post('/api/properties', authenticateToken, async (req, res) => {
  try {
    const propertyData = {
      ...req.body,
      agent: req.user.userId
    };

    const property = new Property(propertyData);
    await property.save();

    const populatedProperty = await Property.findById(property._id)
      .populate('agent', 'username email');

    res.status(201).json({
      message: 'Property created successfully',
      property: populatedProperty
    });
  } catch (error) {
    console.error('Error creating property:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update property (authenticated)
app.put('/api/properties/:id', authenticateToken, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Check if user owns this property or is admin
    if (property.agent.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const updatedProperty = await Property.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate('agent', 'username email');

    res.json({
      message: 'Property updated successfully',
      property: updatedProperty
    });
  } catch (error) {
    console.error('Error updating property:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete property (authenticated)
app.delete('/api/properties/:id', authenticateToken, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Check if user owns this property or is admin
    if (property.agent.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    await Property.findByIdAndDelete(req.params.id);

    res.json({ message: 'Property deleted successfully' });
  } catch (error) {
    console.error('Error deleting property:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Search properties
app.get('/api/properties/search/:query', async (req, res) => {
  try {
    const { query } = req.params;
    const { type, minPrice, maxPrice, category } = req.query;

    let searchCriteria = {
      isPublic: true,
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
        { location: { $regex: query, $options: 'i' } }
      ]
    };

    if (type) searchCriteria.type = type;
    if (category) searchCriteria.category = category;
    if (minPrice || maxPrice) {
      searchCriteria.price = {};
      if (minPrice) searchCriteria.price.$gte = Number(minPrice);
      if (maxPrice) searchCriteria.price.$lte = Number(maxPrice);
    }

    const properties = await Property.find(searchCriteria)
      .populate('agent', 'username email')
      .sort({ createdAt: -1 });

    res.json(properties);
  } catch (error) {
    console.error('Error searching properties:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/property_app')
  .then(() => {
    console.log('Connected to MongoDB');
    
    // Create sample data if database is empty
    createSampleData();
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
  });

// Function to create sample data
async function createSampleData() {
  try {
    const propertyCount = await Property.countDocuments();
    const userCount = await User.countDocuments();

    if (userCount === 0) {
      // Create sample admin user
      const hashedPassword = await bcrypt.hash('admin123', 10);
      const adminUser = new User({
        username: 'admin',
        email: 'admin@example.com',
        password: hashedPassword,
        role: 'admin'
      });
      await adminUser.save();
      console.log('Sample admin user created');
    }

    if (propertyCount === 0) {
      const sampleUser = await User.findOne({ role: 'admin' });
      
      const sampleProperties = [
        {
          title: 'Modern Downtown Apartment',
          description: 'Beautiful 2-bedroom apartment in the heart of downtown with city views.',
          price: 2500,
          location: 'Downtown, City Center',
          type: 'rent',
          category: 'apartment',
          bedrooms: 2,
          bathrooms: 2,
          area: 1200,
          features: ['City View', 'Parking', 'Gym', 'Pool'],
          agent: sampleUser._id,
          isPublic: true
        },
        {
          title: 'Spacious Family House',
          description: 'Perfect family home with large backyard and modern amenities.',
          price: 450000,
          location: 'Suburbia, Residential Area',
          type: 'sale',
          category: 'house',
          bedrooms: 4,
          bathrooms: 3,
          area: 2500,
          features: ['Backyard', 'Garage', 'Modern Kitchen', 'Fireplace'],
          agent: sampleUser._id,
          isPublic: true
        },
        {
          title: 'Luxury Penthouse',
          description: 'Exclusive penthouse with panoramic views and premium finishes.',
          price: 5000,
          location: 'Uptown, Premium District',
          type: 'rent',
          category: 'apartment',
          bedrooms: 3,
          bathrooms: 3,
          area: 2000,
          features: ['Panoramic View', 'Balcony', 'Concierge', 'Premium Finishes'],
          agent: sampleUser._id,
          isPublic: true
        }
      ];

      await Property.insertMany(sampleProperties);
      console.log('Sample properties created');
    }
  } catch (error) {
    console.error('Error creating sample data:', error);
  }
}

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});