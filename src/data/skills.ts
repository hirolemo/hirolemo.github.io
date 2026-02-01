export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    skills: ["Java", "Python", "TypeScript", "JavaScript", "C", "C++", "Go", "HTML5", "CSS"]
  },
  {
    category: "Technologies",
    skills: ["AWS CDK", "gRPC", "PostgreSQL", "Node.js", "React", "GraphQL", "Ruby on Rails", "Protobuf", "HLS"]
  },
  {
    category: "Tools & Platforms",
    skills: [
      "AWS (CloudWatch, CloudFormation, DynamoDB, ECS, Redshift, S3, VPC)",
      "Apache Spark",
      "FFmpeg",
      "H.264",
      "Airflow",
      "AWS Glue"
    ]
  }
];

export interface Education {
  institution: string;
  location: string;
  degree: string;
  period?: string;
}

export const education: Education = {
  institution: "University of Toronto",
  location: "Toronto, Canada",
  degree: "Bachelor of Applied Science in Computer Engineering",
  period: "2019 - 2023"
};
