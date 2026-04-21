import { create } from 'zustand';
import type { ProjectItem } from '../types/portfolio';
import { projectService } from '../services/project.service';

interface ProjectState {
  projects: ProjectItem[];
  isLoading: boolean;
  hydrate: () => Promise<void>;
  getBySlug: (slug: string) => ProjectItem | undefined;
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [],
  isLoading: false,
  hydrate: async () => {
    if (get().projects.length) {
      return;
    }

    set({ isLoading: true });
    const projects = await projectService.getProjects();
    set({ projects, isLoading: false });
  },
  getBySlug: (slug) => get().projects.find((project) => project.slug === slug),
}));
