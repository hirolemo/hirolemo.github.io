import React from 'react';
import { profile } from '../data/profile';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="name">{profile.name}</h1>
        <p className="title">{profile.title}</p>
        <div className="contact-info">
          <a href={`mailto:${profile.email}`} className="contact-link">
            {profile.email}
          </a>
          <span className="separator">|</span>
          <a href={`tel:${profile.phone.replace(/-/g, '')}`} className="contact-link">
            {profile.phone}
          </a>
          <span className="separator">|</span>
          <a 
            href={`https://${profile.linkedin}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="contact-link"
          >
            LinkedIn
          </a>
          <span className="separator">|</span>
          <a 
            href={`https://${profile.github}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="contact-link"
          >
            GitHub
          </a>
        </div>
        <p className="bio">{profile.bio}</p>
      </div>
    </header>
  );
};

export default Header;
