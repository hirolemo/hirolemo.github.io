export interface Experience {
  company: string;
  location: string;
  title: string;
  team: string;
  period: string;
  achievements: string[];
}

export const experiences: Experience[] = [
  {
    company: "Amazon",
    location: "Sunnyvale, CA",
    title: "Software Engineer",
    team: "Alexa+ Audio GenAI & LLM Team",
    period: "May 2024 – November 2025",
    achievements: [
      "Architected & deployed a dynamic audio preamble prompt selection engine, enabling Alexa to mask round-trip latency & generate 50 random utterances. Reduced perceived response lag by 91% (~250ms) across devices & demoed feature to senior leadership",
      "Built a full-stack audio attestation POC using Groq speech-to-text APIs, implementing a secure challenge-response verification flow using randomly generated number prompts. Developed a Ruby on Rails backend & React front-end to capture, transcribe, & validate audio input in real-time",
      "Developed a client-based TPS throttling service using Java, CDK, & CloudWatch, enabling automatic request rejection & dynamic rule enforcement. Integrated with Amazon Traffic Shaping's control plane",
      "Assumed technical ownership of deployment lifecycle for three high-priority LLM expert skills – media playback, playable experiences, & audio. Led deployment meetings 6x per week & collaborated with PMs to drive GA readiness from integration-ready to live environments",
      "Automated skill deployment via 3 CDK pipelines provisioning CloudFormation stacks, with an approval workflow for safe roll-out. Configured pipelines for CI/CD, & integrated with AWS suite",
      "Resolved 35+ test failures from a long-standing Java/HTTP bug, unblocking 20+ engineers & delivering a high-traffic test pipeline. Created a UPF Java telemetry library to detect gateway outages; boosted bug detection for 6+ downstream services by 84%",
      "Created 200+ audio tests & reports to evaluate LLM model performance using a custom comparator"
    ]
  },
  {
    company: "Twitch (Amazon Subsidiary)",
    location: "San Francisco, CA",
    title: "Software Engineer",
    team: "Monetization Ads ML Infra Team",
    period: "September 2023 – April 2024",
    achievements: [
      "Designed & deployed a privacy-safe audience targeting ETL pipeline using AWS Glue, Redshift, & MWAA Airflow. Processed 31M user records, expanded the monetizable audience pool 15x, & increased revenue projections by $50M",
      "Created & productionized distributed Apache Spark jobs to securely export & transform hashed PII (phone numbers) into Amazon data systems, enabling compliant audience matching for ad sales channels",
      "Served as primary on-call engineer for Ads ML infrastructure, triaging 90+ Airflow DAG & data pipeline incidents (SEV-2), mitigating data loss, event skew, improving platform reliability, observability, & SLAs"
    ]
  },
  {
    company: "Twitch (Amazon Subsidiary)",
    location: "San Francisco, CA",
    title: "Software Engineer Intern",
    team: "Video Transcoding Team",
    period: "May 2022 – August 2022",
    achievements: [
      "Owned & designed a high-throughput, low-latency HTTP Live Streaming (HLS) validation service in C++ to capture & store video traffic data from 1.2M+ concurrent livestreams & VODs",
      "Developed infrastructure to route video telemetry (FPS, bitrate, IDR frames, segment data) to Twitch Inspector & AWS IVS via CloudWatch. Leveraged Go & gRPC to plumb HLS metrics to Video Ingest team's GoTranscoder system & internal IVS support websites"
    ]
  }
];
