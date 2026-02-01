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

const ContactBlock = styled.div`
  padding: 20px;
  line-height: 2;
`;

const ContactItem = styled.div`
  margin-bottom: 15px;
  
  strong {
    color: #4493f8;
    display: inline-block;
    width: 120px;
  }
  
  a {
    color: #00ff00;
    text-decoration: none;
    
    &:hover {
      text-decoration: underline;
    }
  }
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

const Contact: React.FC = () => {
  return (
    <Container>
      <Title>Contact Information</Title>

      <ContactBlock>
        <ContactItem>
          <strong>Email:</strong>
          <a href="mailto:hirole.mohamed@gmail.com">hirole.mohamed@gmail.com</a>
        </ContactItem>
        
        <ContactItem>
          <strong>Phone:</strong>
          <a href="tel:628-358-7821">628-358-7821</a>
        </ContactItem>
        
        <ContactItem>
          <strong>LinkedIn:</strong>
          <a href="https://linkedin.com/in/mohirole" target="_blank" rel="noopener noreferrer">
            linkedin.com/in/mohirole
          </a>
        </ContactItem>
        
        <ContactItem>
          <strong>GitHub:</strong>
          <a href="https://github.com/hirolemo" target="_blank" rel="noopener noreferrer">
            github.com/hirolemo
          </a>
        </ContactItem>
        
        <ContactItem>
          <strong>Location:</strong>
          San Francisco Bay Area
        </ContactItem>
      </ContactBlock>

      <BackLink to="/">← Back to Home</BackLink>
    </Container>
  );
};

export default Contact;
