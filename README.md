# PropertyHub - Real Estate Web Application

A modern full-stack web application for property listings, built with React frontend and Node.js/Express backend.

## Features

### Frontend (React)
- **Home Page**: Hero section with featured properties and stats
- **Public Properties**: Browse all available properties with search and filters
- **Rent/Sale Pages**: Dedicated pages for rental and sale properties
- **Buy Page**: Combined view with tab navigation for all property types
- **Login/Register**: User authentication with role-based access
- **Property Details**: Detailed view of individual properties
- **Responsive Design**: Modern UI that works on all devices

### Backend (Node.js/Express)
- **RESTful API**: Complete CRUD operations for properties
- **Authentication**: JWT-based user authentication
- **User Roles**: Support for users, agents, and admins
- **Search**: Advanced search with filters (price, type, location)
- **Database**: MongoDB with Mongoose for data modeling
- **Security**: Password hashing with bcrypt

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Axios for API calls
- Modern CSS with responsive design

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- CORS for cross-origin requests

## Project Structure

```
property-hub/
├── frontend/                 # React application
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React context providers
│   │   ├── services/       # API service functions
│   │   └── App.js          # Main app component
│   └── package.json
├── backend/                 # Express API server
│   ├── index.js            # Main server file
│   ├── .env                # Environment variables
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd property-hub
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Setup Environment Variables**
   
   Create/update `backend/.env`:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/property_app
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   ```

5. **Start MongoDB**
   
   Make sure MongoDB is running on your system:
   ```bash
   # For local MongoDB installation
   mongod
   
   # Or use MongoDB Atlas cloud database
   # Update MONGODB_URI in .env with your Atlas connection string
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   Server will run on http://localhost:5000

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm start
   ```
   Application will open at http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Properties
- `GET /api/properties/public` - Get all public properties
- `GET /api/properties/sale` - Get properties for sale
- `GET /api/properties/rent` - Get properties for rent
- `GET /api/properties/:id` - Get single property
- `GET /api/properties/search/:query` - Search properties
- `POST /api/properties` - Create property (authenticated)
- `PUT /api/properties/:id` - Update property (authenticated)
- `DELETE /api/properties/:id` - Delete property (authenticated)

## Demo Credentials

The application comes with sample data and a demo admin account:

**Email**: admin@example.com  
**Password**: admin123

## Features in Detail

### User Authentication
- Secure JWT-based authentication
- Role-based access (User, Agent, Admin)
- Protected routes for authenticated users

### Property Management
- CRUD operations for properties
- Image support (placeholder ready)
- Advanced filtering and search
- Property categories: House, Apartment, Commercial, Land
- Property types: Sale, Rent

### Search & Filtering
- Text search across title, description, location
- Filter by type (sale/rent)
- Filter by category
- Price range filtering
- Real-time search results

### Responsive Design
- Mobile-first approach
- Modern CSS Grid and Flexbox layouts
- Smooth animations and transitions
- Accessible UI components

## Development

### Adding New Features
1. Create new API endpoints in `backend/index.js`
2. Add corresponding frontend service functions in `frontend/src/services/api.js`
3. Create new React components/pages as needed
4. Update routing in `frontend/src/App.js`

### Database Schema

**User Model**:
- username, email, password (hashed)
- role (user/agent/admin)
- timestamps

**Property Model**:
- title, description, price, location
- type (sale/rent), category (house/apartment/commercial/land)
- bedrooms, bathrooms, area
- features, images, agent reference
- public/private status, timestamps

## Deployment

### Production Build
```bash
# Build frontend
cd frontend
npm run build

# The build folder contains the optimized production files
```

### Environment Setup
- Set NODE_ENV=production in backend/.env
- Use a production MongoDB database
- Configure proper JWT secrets
- Set up proper CORS origins

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or issues, please create an issue in the repository or contact the development team.
