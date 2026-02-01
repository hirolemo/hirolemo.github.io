import React from 'react';
import { experiences } from '../data/experience';
import './Experience.css';

const Experience: React.FC = () => {
  return (
    <section className="experience-section">
      <h2 className="section-title">Experience</h2>
      {experiences.map((exp, index) => (
        <div key={index} className="experience-item">
          <div className="experience-header">
            <div className="company-info">
              <h3 className="company-name">{exp.company}</h3>
              <p className="location">{exp.location}</p>
            </div>
            <p className="period">{exp.period}</p>
          </div>
          <p className="job-title">{exp.title} – {exp.team}</p>
          <ul className="achievements">
            {exp.achievements.map((achievement, idx) => (
              <li key={idx}>{achievement}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
};

export default Experience;
