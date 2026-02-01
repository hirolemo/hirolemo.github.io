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
  margin-bottom: 30px;
  font-size: 24px;
`;

const Project = styled.div`
  margin-bottom: 35px;
  padding: 20px;
  border-left: 3px solid #00ff00;
  padding-left: 20px;
`;

const ProjectTitle = styled.div`
  color: #4493f8;
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 8px;
`;

const Role = styled.div`
  color: #00ff00;
  font-size: 15px;
  margin-bottom: 12px;
`;

const Description = styled.p`
  line-height: 1.6;
  color: #00ff00;
`;

const BackLink = styled(Link)`
  color: #4493f8;
  text-decoration: none;
  display: inline-block;
  margin-top: 20px;
  
  &:hover {
    text-decoration: underline;
  }
`;

const Projects: React.FC = () => {
  return (
    <Container>
      <Title>Projects & Extracurriculars</Title>

      <Project>
        <ProjectTitle>UofT Aerospace Team - Space Systems Division</ProjectTitle>
        <Role>Electrical Power Systems Lead</Role>
        <Description>
          Designed PCBs for a microbiology 3U Cube-satellite launched in Fall 2023. Led a team of 5 
          engineers in developing the electrical power subsystem for the satellite, ensuring reliable 
          power distribution and management in space conditions.
        </Description>
      </Project>

      <Project>
        <ProjectTitle>National Society of Black Engineers - UofT Chapter</ProjectTitle>
        <Role>President</Role>
        <Description>
          Managed 300+ member club and organized events with Google, Shopify, & Microsoft. Led initiatives 
          to support Black engineering students and foster professional development through networking events, 
          technical workshops, and career development programs.
        </Description>
      </Project>

      <BackLink to="/">← Back to Home</BackLink>
    </Container>
  );
};

export default Projects;
