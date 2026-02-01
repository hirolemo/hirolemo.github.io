import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const Container = styled.div`
  color: #00ff00;
  font-family: 'Courier New', Courier, monospace;
  padding: 20px;
  max-width: 900px;
`;

const Title = styled.h1`
  color: #4493f8;
  margin-bottom: 20px;
  font-size: 24px;
`;

const Section = styled.div`
  margin-bottom: 20px;
  line-height: 1.6;
`;

const NavLink = styled(Link)`
  color: #4493f8;
  text-decoration: none;
  display: inline-block;
  margin-right: 20px;
  margin-bottom: 10px;
  
  &:hover {
    text-decoration: underline;
  }
`;

const About: React.FC = () => {
  return (
    <Container>
      <Title>About Me</Title>
      
      <Section>
        <p><strong>➜ ~</strong></p>
        <p>|</p>
      </Section>

      <Section>
        <NavLink to="/">### About Me</NavLink>
        <NavLink to="/experience">### Professional Experience</NavLink>
        <NavLink to="/education">### Education</NavLink>
        <NavLink to="/projects">### Portfolio</NavLink>
        <NavLink to="/skills">### Skills</NavLink>
      </Section>

      <Section>
        <p>
          Hi! I'm <strong style={{color: '#4493f8'}}>Mohamed Hirole</strong>, a Software Engineer with experience 
          in AI/ML infrastructure, backend systems, and cloud technologies.
        </p>
        <p style={{marginTop: '15px'}}>
          I previously worked at <strong>Amazon</strong> on the Alexa+ Audio GenAI & LLM Team, where I built 
          systems to reduce latency and improve user experience. Before that, I was at <strong>Twitch</strong> 
          working on monetization infrastructure and video transcoding.
        </p>
        <p style={{marginTop: '15px'}}>
          I'm passionate about building scalable, high-performance systems and working with cutting-edge 
          technologies like distributed systems, ML infrastructure, and cloud platforms.
        </p>
      </Section>

      <Section>
        <p style={{color: '#666'}}>
          Type 'experience' to see my work history<br />
          Type 'projects' to see what I've built<br />
          Type 'skills' to see my technical expertise<br />
          Type 'contact' to get in touch<br />
          Type 'help' for all commands
        </p>
      </Section>
    </Container>
  );
};

export default About;
