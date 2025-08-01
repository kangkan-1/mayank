# PropertyHub - Quick Start Guide

Get your PropertyHub application running in under 5 minutes!

## Prerequisites Check
```bash
node --version    # Should be v14+
npm --version     # Should be v6+
```

## 🚀 One-Command Setup

1. **Install all dependencies:**
   ```bash
   npm run install-all
   ```

2. **Start the entire application:**
   ```bash
   npm start
   ```
   Or run the startup script directly:
   ```bash
   ./start.sh
   ```

## 🌐 Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 🔐 Demo Login

Use these credentials to test the application:
- **Email**: admin@example.com
- **Password**: admin123

## 📱 Features to Test

### As a Visitor (No Login Required)
1. **Home Page** - View featured properties and stats
2. **Public Properties** - Browse all listings with search/filters
3. **Rent Page** - See rental properties only
4. **Sale Page** - See properties for sale only
5. **Buy Page** - Combined view with tabs

### After Login
1. **Profile Management** - User welcome message in navbar
2. **Property Details** - Click any property to see full details
3. **Search & Filter** - Try searching for "apartment" or "downtown"

## 🛠 Manual Setup (Alternative)

If the automatic setup doesn't work:

1. **Start MongoDB:**
   ```bash
   sudo mongod --fork --logpath /var/log/mongodb/mongod.log --dbpath /data/db
   ```

2. **Start Backend (Terminal 1):**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

3. **Start Frontend (Terminal 2):**
   ```bash
   cd frontend
   npm install
   npm start
   ```

## 📋 Sample Data

The application automatically creates:
- 1 Admin user (admin@example.com / admin123)
- 3 Sample properties (apartment rentals and house for sale)

## 🔧 API Endpoints

Test the API directly:
```bash
# Get all public properties
curl http://localhost:5000/api/properties/public

# Get rental properties
curl http://localhost:5000/api/properties/rent

# Get properties for sale
curl http://localhost:5000/api/properties/sale
```

## ❌ Troubleshooting

### Port Issues
- Frontend (3000) or Backend (5000) port in use?
- Kill existing processes: `lsof -ti:3000 | xargs kill -9`

### MongoDB Issues
- Check if running: `ps aux | grep mongod`
- Check logs: `sudo tail -f /var/log/mongodb/mongod.log`

### Dependencies Issues
- Clear node_modules: `rm -rf */node_modules`
- Reinstall: `npm run install-all`

## 🎯 Next Steps

1. **Register a new user** - Test the registration flow
2. **Create properties** - Use the API to add new listings
3. **Customize styling** - Modify `frontend/src/App.css`
4. **Add features** - Extend the API and components

## 📚 Project Structure

```
property-hub/
├── backend/           # Express API server
├── frontend/          # React application  
├── start.sh          # Startup script
├── package.json      # Root package config
└── README.md         # Full documentation
```

## 🚀 Ready to Code!

Your PropertyHub application is now running with:
- ✅ Modern React frontend
- ✅ Express.js REST API
- ✅ MongoDB database
- ✅ JWT authentication
- ✅ Responsive design
- ✅ Sample data loaded

Happy coding! 🎉