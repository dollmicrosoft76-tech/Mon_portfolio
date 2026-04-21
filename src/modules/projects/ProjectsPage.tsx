import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ZoomableImage } from '../../components/media/ZoomableImage';
import { SkeletonProject } from '../../components/skeleton/SkeletonProject';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Reveal } from '../../components/ui/Reveal';
import { useProjectStore } from '../../store/project.store';

export const ProjectsPage = () => {
  const hydrate = useProjectStore((state) => state.hydrate);
  const projects = useProjectStore((state) => state.projects);
  const isLoading = useProjectStore((state) => state.isLoading);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  return (
    <section className="section-spacing">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow=""
            title="PWA, offline mode, data et portfolio professionnel"
            description="Les projets présentés sont soit issus de l’expérience indiquée, soit des démonstrations clairement identifiées comme simulées pour valoriser les compétences du CV."
          />
        </Reveal>
        <div className="mt-14">
          {isLoading ? (
            <SkeletonProject />
          ) : (
            <div className="grid gap-8 md:grid-cols-2">
              {projects.map((project) => (
                <Reveal key={project.slug}>
                  <article className="surface-card overflow-hidden border border-slate-200/80 p-5 transition-transform duration-300 hover:-translate-y-1 dark:border-white/10">
                    <ZoomableImage src={project.image} alt={project.name} aspectClassName="aspect-[16/10]" />
                    <div className="px-2 pb-2 pt-6">
                      <div className="flex flex-wrap gap-2">
                        <span className="bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                          {project.category}
                        </span>
                        <span className="bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:bg-white/5 dark:text-slate-400">
                          {project.year}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-3xl font-bold text-slate-950 dark:text-white">{project.name}</h3>
                      <p className="text-muted mt-4 leading-7">{project.shortDescription}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.technologies.slice(0, 5).map((technology) => (
                          <span key={technology} className="bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300">
                            {technology}
                          </span>
                        ))}
                      </div>
                      <Link to={project.links.demo} className="mt-7 inline-flex items-center gap-2 font-semibold text-slate-950 hover:text-primary dark:text-white">
                        Voir le détail
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
