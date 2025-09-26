import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NavBar = () => {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  // Function to render the profile image or a placeholder
  const renderProfilePicture = () => {
    // A placeholder for the profile image if the user doesn't have one
    const defaultProfile = (
      <div className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center text-red-600 font-bold text-sm">
        {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
      </div>
    );

    return user.profileImageUrl ? (
      <img
        src={user.profileImageUrl}
        alt={`${user.name}'s profile`}
        className="w-8 h-8 rounded-full object-cover border-2 border-white"
      />
    ) : (
      defaultProfile
    );
  };

  return (
    <nav className="bg-gradient-to-r from-red-600 to-orange-500 shadow-2xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                <span className="text-2xl">🍕</span>
              </div>
              <span className="text-2xl font-bold text-white font-pizza">
                Pizza Palace
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Standard Nav Links */}
            <Link 
              to="/" 
              className={`nav-link ${isActive('/') ? 'text-yellow-300 border-b-2 border-yellow-300' : ''}`}
            >
              Home
            </Link>
            <Link 
              to="/pizzas" 
              className={`nav-link ${isActive('/pizzas') ? 'text-yellow-300 border-b-2 border-yellow-300' : ''}`}
            >
              Menu
            </Link>
            <Link 
              to="/cart" 
              className={`nav-link ${isActive('/cart') ? 'text-yellow-300 border-b-2 border-yellow-300' : ''}`}
            >
              Cart 🛒
            </Link>
            
            {user ? (
              <div className="flex items-center space-x-4">
                {user.role === 'admin' && (
                  <Link to="/admin" className="btn-secondary text-sm">
                    Admin Dashboard
                  </Link>
                )}
                
                {/* Profile Link with Photo and Name */}
                <Link 
                  to="/profile" // Assuming you have a /profile route for user settings/upload
                  className={`flex items-center space-x-2 text-white hover:text-yellow-300 transition-colors ${isActive('/profile') ? 'text-yellow-300' : ''}`}
                  title="View Profile"
                >
                  {renderProfilePicture()} 
                  <span>Welcome, {user.name.split(' ')[0]}!</span> {/* Display first name only */}
                </Link>

                <button 
                  onClick={logout}
                  className="bg-white text-red-600 px-4 py-2 rounded-full font-bold hover:bg-gray-100 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex space-x-4">
                <Link to="/login" className="btn-secondary">
                  Login
                </Link>
                <Link to="/register" className="btn-primary">
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-yellow-300 focus:outline-none"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-red-700 px-4 py-6 space-y-4 rounded-b-2xl">
            <Link to="/" className="block nav-link text-center">Home</Link>
            <Link to="/pizzas" className="block nav-link text-center">Menu</Link>
            <Link to="/cart" className="block nav-link text-center">Cart 🛒</Link>
            {user ? (
              <>
                {/* Mobile Profile Display */}
                <Link to="/profile" className="flex items-center justify-center space-x-2 text-white hover:text-yellow-300">
                    {renderProfilePicture()}
                    <span className="font-semibold">Welcome, {user.name}!</span>
                </Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className="block btn-secondary text-center">Admin</Link>
                )}
                <button 
                  onClick={logout}
                  className="w-full bg-white text-red-600 px-4 py-2 rounded-full font-bold"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex flex-col space-y-3">
                <Link to="/login" className="btn-secondary text-center">Login</Link>
                <Link to="/register" className="btn-primary text-center">Register</Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;