import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import { AboutPage } from './modules/about/AboutPage';
import { ContactPage } from './modules/contact/ContactPage';
import { HomePage } from './modules/home/HomePage';
import { ProjectDetailPage } from './modules/projects/ProjectDetailPage';
import { ProjectsPage } from './modules/projects/ProjectsPage';
import { SkillsPage } from './modules/skills/SkillsPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      { index: true, Component: HomePage },
      { path: 'a-propos', Component: AboutPage },
      { path: 'competences-services', Component: SkillsPage },
      { path: 'projets', Component: ProjectsPage },
      { path: 'projets/:slug', Component: ProjectDetailPage },
      { path: 'contact', Component: ContactPage },
    ],
  },
]);
