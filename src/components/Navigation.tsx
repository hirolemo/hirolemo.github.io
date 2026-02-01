import React from 'react';
import { Link } from 'react-router-dom';
import './Navigation.css';

const Navigation: React.FC = () => {
  return (
    <nav className="navigation">
      <div className="nav-content">
        <Link to="/" className="nav-logo">MH</Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <a href="#experience" className="nav-link">Experience</a>
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#skills" className="nav-link">Skills</a>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
