import React from 'react';
import { skillCategories, education } from '../data/skills';
import './Skills.css';

const Skills: React.FC = () => {
  return (
    <section className="skills-section">
      <h2 className="section-title">Technical Skills</h2>
      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <div key={index} className="skill-category">
            <h3 className="category-name">{category.category}:</h3>
            <p className="skills-list">{category.skills.join(', ')}</p>
          </div>
        ))}
      </div>
      
      <h2 className="section-title education-title">Education</h2>
      <div className="education-item">
        <div className="education-header">
          <h3 className="institution-name">{education.institution}</h3>
          <p className="education-location">{education.location}</p>
        </div>
        <p className="degree">{education.degree}</p>
      </div>
    </section>
  );
};

export default Skills;
