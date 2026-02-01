import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const Container = styled.div`
  color: #00ff00;
  font-family: 'Courier New', Courier, monospace;
  padding: 20px;
  max-width: 1000px;
`;

const Title = styled.h1`
  color: #4493f8;
  margin-bottom: 30px;
  font-size: 24px;
`;

const Job = styled.div`
  margin-bottom: 40px;
  padding: 20px;
  border-left: 3px solid #00ff00;
  padding-left: 20px;
`;

const JobHeader = styled.div`
  margin-bottom: 10px;
`;

const Company = styled.div`
  color: #4493f8;
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 5px;
`;

const Position = styled.div`
  color: #00ff00;
  font-size: 16px;
  margin-bottom: 5px;
`;

const Period = styled.div`
  color: #888;
  font-size: 14px;
  margin-bottom: 15px;
`;

const Achievement = styled.li`
  margin-bottom: 10px;
  line-height: 1.5;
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

const Experience: React.FC = () => {
  return (
    <Container>
      <Title>Professional Experience</Title>

      <Job>
        <JobHeader>
          <Company>Amazon</Company>
          <Position>Software Engineer – Alexa+ Audio GenAI & LLM Team</Position>
          <Period>May 2024 – November 2025 | Sunnyvale, CA</Period>
        </JobHeader>
        <ul>
          <Achievement>
            Architected & deployed a dynamic audio preamble prompt selection engine, enabling Alexa to mask 
            round-trip latency & generate 50 random utterances. Reduced perceived response lag by 91% (~250ms) 
            across devices & demoed feature to senior leadership
          </Achievement>
          <Achievement>
            Built a full-stack audio attestation POC using Groq speech-to-text APIs, implementing a secure 
            challenge-response verification flow. Developed a Ruby on Rails backend & React front-end to capture, 
            transcribe, & validate audio input in real-time
          </Achievement>
          <Achievement>
            Developed a client-based TPS throttling service using Java, CDK, & CloudWatch, enabling automatic 
            request rejection & dynamic rule enforcement. Integrated with Amazon Traffic Shaping's control plane
          </Achievement>
          <Achievement>
            Assumed technical ownership of deployment lifecycle for three high-priority LLM expert skills. 
            Led deployment meetings 6x per week & collaborated with PMs to drive GA readiness
          </Achievement>
          <Achievement>
            Automated skill deployment via 3 CDK pipelines provisioning CloudFormation stacks, with an approval 
            workflow for safe roll-out. Configured pipelines for CI/CD & integrated with AWS suite
          </Achievement>
          <Achievement>
            Resolved 35+ test failures from a long-standing Java/HTTP bug, unblocking 20+ engineers. Created a 
            UPF Java telemetry library to detect gateway outages; boosted bug detection for 6+ downstream services by 84%
          </Achievement>
          <Achievement>
            Created 200+ audio tests & reports to evaluate LLM model performance using a custom comparator
          </Achievement>
        </ul>
      </Job>

      <Job>
        <JobHeader>
          <Company>Twitch (Amazon Subsidiary)</Company>
          <Position>Software Engineer – Monetization Ads ML Infra Team</Position>
          <Period>September 2023 – April 2024 | San Francisco, CA</Period>
        </JobHeader>
        <ul>
          <Achievement>
            Designed & deployed a privacy-safe audience targeting ETL pipeline using AWS Glue, Redshift, & MWAA 
            Airflow. Processed 31M user records, expanded the monetizable audience pool 15x, & increased revenue 
            projections by $50M
          </Achievement>
          <Achievement>
            Created & productionized distributed Apache Spark jobs to securely export & transform hashed PII 
            (phone numbers) into Amazon data systems, enabling compliant audience matching for ad sales channels
          </Achievement>
          <Achievement>
            Served as primary on-call engineer for Ads ML infrastructure, triaging 90+ Airflow DAG & data pipeline 
            incidents (SEV-2), mitigating data loss, event skew, improving platform reliability, observability, & SLAs
          </Achievement>
        </ul>
      </Job>

      <Job>
        <JobHeader>
          <Company>Twitch (Amazon Subsidiary)</Company>
          <Position>Software Engineer Intern – Video Transcoding Team</Position>
          <Period>May 2022 – August 2022 | San Francisco, CA</Period>
        </JobHeader>
        <ul>
          <Achievement>
            Owned & designed a high-throughput, low-latency HTTP Live Streaming (HLS) validation service in C++ 
            to capture & store video traffic data from 1.2M+ concurrent livestreams & VODs
          </Achievement>
          <Achievement>
            Developed infrastructure to route video telemetry (FPS, bitrate, IDR frames, segment data) to Twitch 
            Inspector & AWS IVS via CloudWatch. Leveraged Go & gRPC to plumb HLS metrics to Video Ingest team's 
            GoTranscoder system & internal IVS support websites
          </Achievement>
        </ul>
      </Job>

      <BackLink to="/">← Back to Home</BackLink>
    </Container>
  );
};

export default Experience;
