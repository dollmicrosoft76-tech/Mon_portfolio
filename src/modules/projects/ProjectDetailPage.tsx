import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { projectService } from '../../services/project.service';
import type { ProjectItem } from '../../types/portfolio';
import { MediaFrame } from '../../components/media/MediaFrame';
import { ZoomableImage } from '../../components/media/ZoomableImage';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Reveal } from '../../components/ui/Reveal';

export const ProjectDetailPage = () => {
  const { slug } = useParams();
  const [project, setProject] = useState<ProjectItem | undefined>();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      const result = await projectService.getProjectBySlug(slug ?? '');
      setProject(result);
      setIsLoading(false);
    };

    void load();
  }, [slug]);

  if (isLoading) {
    return (
      <section className="section-spacing">
        <div className="container-shell">
          <div className="animate-pulse bg-slate-200/80 p-10 dark:bg-white/10">
            <div className="h-8 w-48 bg-slate-300 dark:bg-white/10" />
            <div className="mt-6 h-16 w-2/3 bg-slate-300 dark:bg-white/10" />
            <div className="mt-8 aspect-video bg-slate-300 dark:bg-white/10" />
          </div>
        </div>
      </section>
    );
  }

  if (!project) {
    return (
      <section className="section-spacing">
        <div className="container-shell">
          <div className="surface-card border border-slate-200/80 p-10 dark:border-white/10">
            <h1 className="font-display text-4xl font-bold text-slate-950 dark:text-white">Projet introuvable</h1>
            <p className="text-muted mt-4">Le projet demandé n’existe pas ou n’est pas encore chargé.</p>
            <Link to="/projets" className="mt-6 inline-flex font-semibold text-primary">
              Retour à la liste des projets
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="section-spacing">
        <div className="container-shell grid gap-12 lg:grid-cols-[1fr_0.9fr]">
          <Reveal>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-primary">{project.category}</p>
            <h1 className="heading-xl">{project.name}</h1>
            <p className="text-muted mt-6 max-w-3xl text-lg leading-8">{project.description}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span key={technology} className="bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                  {technology}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <ZoomableImage src={project.image} alt={project.name} aspectClassName="aspect-[4/3]" />
          </Reveal>
        </div>
      </section>

      <section className="section-spacing surface-panel">
        <div className="container-shell grid gap-8 lg:grid-cols-3">
          <Reveal className="surface-card border border-slate-200/80 p-8 dark:border-white/10">
            <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white">Besoin</h2>
            <p className="text-muted mt-4 leading-8">{project.problem}</p>
          </Reveal>
          <Reveal className="surface-card border border-slate-200/80 p-8 dark:border-white/10">
            <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white">Solution</h2>
            <p className="text-muted mt-4 leading-8">{project.solution}</p>
          </Reveal>
          <Reveal className="surface-card border border-slate-200/80 p-8 dark:border-white/10">
            <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white">Apport</h2>
            <ul className="mt-4 space-y-3">
              {project.impact.map((item) => (
                <li key={item} className="text-muted flex gap-3 leading-7">
                  <span className="mt-2 h-2 w-2 flex-none bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section-spacing">
        <div className="container-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Médias"
              title="Aperçus du projet"
              description="Les visuels servent d’illustration pour présenter la structure, les compétences mobilisées et le contexte fonctionnel."
            />
          </Reveal>
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {project.media.map((item) => (
              <Reveal key={item.title}>
                <MediaFrame item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
