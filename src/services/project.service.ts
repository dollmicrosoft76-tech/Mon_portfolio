import { projects } from '../data/portfolio';
import type { ProjectItem } from '../types/portfolio';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const projectService = {
  async getProjects(): Promise<ProjectItem[]> {
    await delay(700);
    return projects;
  },
  async getProjectBySlug(slug: string): Promise<ProjectItem | undefined> {
    await delay(500);
    return projects.find((project) => project.slug === slug);
  },
};
