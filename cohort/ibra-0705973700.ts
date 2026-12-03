export interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

export const member: CohortMember = {
  name: "Ibrahim Abdikadir Dahir",
  location: "Hagadera, Dadaab, Garissa, Kenya",
  goals: [
    "Build full-stack web applications with TypeScript, React, and NestJS",
    "Collaborate effectively using Git, GitHub, and pull request reviews",
    "Ship clean, well-structured software projects",
  ],
  githubUrl: "https://github.com/ibra-0705973700",
};

export function introduce(cohortMember: CohortMember): string {
  return `Hi, I'm ${cohortMember.name} from ${cohortMember.location}, and my goals in this cohort include: ${cohortMember.goals.join(", ")}.`;
}

console.log(introduce(member));
