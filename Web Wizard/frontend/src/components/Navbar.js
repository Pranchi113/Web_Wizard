import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../utils/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    navigate('/logout');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🎓</span>
          <span className="brand-text">EventHub</span>
        </Link>
        
        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn" onClick={toggleMenu}>
          <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
          <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
          <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
        </button>
        
        <ul className={`navbar-nav ${isMenuOpen ? 'mobile-open' : ''}`}>
          <li className="nav-item">
            <Link
              to="/"
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              <span className="nav-icon">🏠</span>
              <span className="nav-text">Home</span>
            </Link>
          </li>

          {user ? (
            <>
              {user.role === 'student' ? (
                <li className="nav-item">
                  <Link
                    to="/student-dashboard"
                    className={`nav-link ${location.pathname === '/student-dashboard' ? 'active' : ''}`}
                  >
                    <span className="nav-icon">📊</span>
                    <span className="nav-text">Dashboard</span>
                  </Link>
                </li>
              ) : (
                <li className="nav-item">
                  <Link
                    to="/admin-dashboard"
                    className={`nav-link ${location.pathname === '/admin-dashboard' ? 'active' : ''}`}
                  >
                    <span className="nav-icon">⚙️</span>
                    <span className="nav-text">Admin Panel</span>
                  </Link>
                </li>
              )}
              <li className="nav-item">
                <button
                  onClick={handleLogout}
                  className="btn btn-logout"
                >
                  <span className="btn-icon">🚪</span>
                  <span className="btn-text">Logout</span>
                </button>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <Link
                  to="/login"
                  className={`nav-link ${location.pathname === '/login' ? 'active' : ''}`}
                >
                  <span className="nav-icon">🔑</span>
                  <span className="nav-text">Login</span>
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  to="/register"
                  className={`nav-link ${location.pathname === '/register' ? 'active' : ''}`}
                >
                  <span className="nav-icon">📝</span>
                  <span className="nav-text">Register</span>
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
