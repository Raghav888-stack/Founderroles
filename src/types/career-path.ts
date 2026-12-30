import type { RoleCategory } from "./opportunity";

export interface RoadmapStage {
  level: "Beginner" | "Intermediate" | "Advanced";
  timeframe: string;
  headline: string;
  objective: string;
  recommendedSkills: string[];
  practicalProjects: {
    title: string;
    deliverable: string;
  }[];
}

export interface CareerPathProject {
  title: string;
  difficulty: "Starter" | "Intermediate" | "High-Signal";
  description: string;
  deliverable: string;
}

export interface CareerPathDetail {
  id: string;
  slug: string;
  title: string;
  category: RoleCategory;
  shortTag: string;
  focusGroup: "Executive & Generalist" | "Revenue & Distribution" | "Systems & Narrative";
  tagline: string;
  shortDescription: string;
  ownershipScope: string;
  typicalStage: string;
  accent: "electric" | "cyan";
  whatIsThisRole: string[];
  whatTheyActuallyDo: string[];
  dayToDayResponsibilities: {
    cadence: string;
    task: string;
    detail: string;
  }[];
  skillsRequired: {
    core: string[];
    differentiators: string[];
  };
  toolsCommonlyUsed: {
    name: string;
    purpose: string;
  }[];
  industriesAndCompanies: {
    sector: string;
    stageContext: string;
    whyTheyHire: string;
  }[];
  howToEnter: {
    step: string;
    title: string;
    guidance: string;
  }[];
  relevantProjects: CareerPathProject[];
  interviewPrepTips: {
    area: string;
    tip: string;
  }[];
  roadmap: RoadmapStage[];
}
