import React from 'react';
import { projects } from '../data/projects';
import './Projects.css';

const Projects: React.FC = () => {
  return (
    <section className="projects-section">
      <h2 className="section-title">Projects & Extracurriculars</h2>
      {projects.map((project, index) => (
        <div key={index} className="project-item">
          <h3 className="project-title">{project.title}</h3>
          <p className="project-role">{project.role}</p>
          <p className="project-description">{project.description}</p>
        </div>
      ))}
    </section>
  );
};

export default Projects;
