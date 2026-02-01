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

const EducationBlock = styled.div`
  padding: 20px;
  border-left: 3px solid #00ff00;
  padding-left: 20px;
`;

const Institution = styled.div`
  color: #4493f8;
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 8px;
`;

const Degree = styled.div`
  color: #00ff00;
  font-size: 16px;
  line-height: 1.6;
  margin-bottom: 8px;
`;

const Location = styled.div`
  color: #888;
  font-size: 14px;
`;

const BackLink = styled(Link)`
  color: #4493f8;
  text-decoration: none;
  display: inline-block;
  margin-top: 30px;
  
  &:hover {
    text-decoration: underline;
  }
`;

const Education: React.FC = () => {
  return (
    <Container>
      <Title>Education</Title>

      <EducationBlock>
        <Institution>University of Toronto</Institution>
        <Degree>Bachelor of Applied Science in Computer Engineering</Degree>
        <Location>Toronto, Canada</Location>
      </EducationBlock>

      <BackLink to="/">← Back to Home</BackLink>
    </Container>
  );
};

export default Education;
