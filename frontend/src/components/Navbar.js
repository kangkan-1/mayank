import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'nav-link active' : 'nav-link';
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          PropertyHub
        </Link>
        
        <ul className="navbar-nav">
          <li>
            <Link to="/" className={isActive('/')}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/public" className={isActive('/public')}>
              Public
            </Link>
          </li>
          <li>
            <Link to="/rent" className={isActive('/rent')}>
              Rent
            </Link>
          </li>
          <li>
            <Link to="/sale" className={isActive('/sale')}>
              Sale
            </Link>
          </li>
          <li>
            <Link to="/buy" className={isActive('/buy')}>
              Buy
            </Link>
          </li>
        </ul>

        <div className="auth-buttons">
          {isAuthenticated() ? (
            <>
              <span className="nav-link">Welcome, {user?.username}!</span>
              <button onClick={handleLogout} className="btn btn-secondary">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;