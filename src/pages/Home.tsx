import React from 'react';
import Header from '../components/Header';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import './Home.css';

const Home: React.FC = () => {
  return (
    <div className="home">
      <Header />
      <div className="content">
        <div id="experience">
          <Experience />
        </div>
        <div id="projects">
          <Projects />
        </div>
        <div id="skills">
          <Skills />
        </div>
      </div>
      <footer className="footer">
        <p>© 2026 Mohamed Hirole. Built with React & TypeScript.</p>
      </footer>
    </div>
  );
};

export default Home;
