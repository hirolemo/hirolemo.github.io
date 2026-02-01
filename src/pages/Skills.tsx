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

const SkillSection = styled.div`
  margin-bottom: 30px;
`;

const Category = styled.div`
  color: #4493f8;
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 10px;
`;

const SkillList = styled.div`
  line-height: 1.8;
  padding-left: 20px;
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

const Skills: React.FC = () => {
  return (
    <Container>
      <Title>Technical Skills</Title>

      <SkillSection>
        <Category>Languages</Category>
        <SkillList>
          Java, Python, TypeScript, JavaScript, C, C++, Go, HTML5, CSS
        </SkillList>
      </SkillSection>

      <SkillSection>
        <Category>Technologies</Category>
        <SkillList>
          AWS CDK, gRPC, PostgreSQL, Node.js, React, GraphQL, Ruby on Rails, 
          Protobuf, HLS
        </SkillList>
      </SkillSection>

      <SkillSection>
        <Category>Tools & Platforms</Category>
        <SkillList>
          <div>• AWS: CloudWatch, CloudFormation, DynamoDB, ECS, Redshift, S3, VPC</div>
          <div>• Apache Spark</div>
          <div>• FFmpeg</div>
          <div>• H.264</div>
          <div>• Airflow (MWAA)</div>
          <div>• AWS Glue</div>
        </SkillList>
      </SkillSection>

      <BackLink to="/">← Back to Home</BackLink>
    </Container>
  );
};

export default Skills;
