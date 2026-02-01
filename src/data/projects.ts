export interface Project {
  title: string;
  role: string;
  description: string;
  period?: string;
}

export const projects: Project[] = [
  {
    title: "UofT Aerospace Team - Space Systems Division",
    role: "Electrical Power Systems Lead",
    description: "Designed PCBs for a microbiology 3U Cube-satellite launched in Fall 2023. Led a team of 5 engineers in developing the electrical power subsystem for the satellite.",
    period: "2022 - 2023"
  },
  {
    title: "National Society of Black Engineers - UofT Chapter",
    role: "President",
    description: "Managed 300+ member club, organized events with Google, Shopify, & Microsoft. Led initiatives to support Black engineering students and foster professional development.",
    period: "2021 - 2023"
  }
];
