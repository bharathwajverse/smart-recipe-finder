import React from 'react';
import { Heart } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <p className="footer-text">
          Built with <Heart size={16} className="heart-icon" /> by RecipeFinder Team
        </p>
        <p className="footer-subtext">
          &copy; {new Date().getFullYear()} All rights reserved. Powered by TheMealDB.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
