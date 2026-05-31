import React from 'react';
import { Link } from 'react-router-dom';
import { ChefHat, Moon, Sun, Bookmark, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = ({ theme, toggleTheme }) => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="logo">
          <ChefHat size={32} className="logo-icon" />
          <span className="logo-text">RecipeFinder</span>
        </Link>
        
        <div className="nav-actions">
          {user ? (
            <>
              <Link to="/saved" className="nav-link">
                <Bookmark size={20} className="nav-link-icon" />
                <span className="nav-link-text">Saved</span>
              </Link>
              <div className="user-profile">
                <User size={20} className="nav-link-icon" />
                <span className="nav-link-text">{user.name}</span>
              </div>
              <button className="btn-icon" onClick={logout} aria-label="Log out" title="Log out">
                <LogOut size={20} />
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary login-btn">
              Login
            </Link>
          )}

          <button 
            className="btn-icon theme-toggle" 
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
