import { ArrowDownTrayIcon, ChartBarIcon, CpuChipIcon, RocketLaunchIcon } from '@heroicons/react/24/outline';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HeroPanel } from '../../components/sections/HeroPanel';
import { ZoomableImage } from '../../components/media/ZoomableImage';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { cvPath, overviewSkills, projects, services, testimonials } from '../../data/portfolio';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { ButtonLink } from '../../components/ui/Button';
import { Reveal } from '../../components/ui/Reveal';
import { useProjectStore } from '../../store/project.store';
import { SkeletonProject } from '../../components/skeleton/SkeletonProject';

export const HomePage = () => {
  const hydrate = useProjectStore((state) => state.hydrate);
  const storeProjects = useProjectStore((state) => state.projects);
  const isLoading = useProjectStore((state) => state.isLoading);

  useEffect(() => {
    document.title = 'KAMANGALA ISANDA Julien - Développeur Full Stack';
    void hydrate();
  }, [hydrate]);

  const featuredProjects = (storeProjects.length ? storeProjects : projects).filter((project) => project.featured);

  return (
    <>
      <HeroPanel />

      <section className="section-spacing">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <SectionHeading
              eyebrow=""
              title="Un développeur Full Stack orienté terrain, données et expérience utilisateur"
              description="Mon portfolio présente un profil cohérent pour le recrutement, le freelance et les échanges client: PWA, offline mode, synchronisation backend, data terrain et documentation utilisateur."
            />
          </Reveal>
          <Reveal className="grid gap-6 md:grid-cols-3">
            {[
              { icon: RocketLaunchIcon, title: 'PWA', text: 'Développement d’applications web progressives avec mode hors ligne.' },
              { icon: CpuChipIcon, title: 'Offline', text: 'Service Workers, SQLite locale et synchronisation des données.' },
              { icon: ChartBarIcon, title: 'Data', text: 'ODK, KoboCollect et Power BI pour soutenir la collecte et l’analyse.' },
            ].map((item) => (
              <article key={item.title} className="surface-card border border-slate-200/80 p-8 dark:border-white/10">
                <item.icon className="h-10 w-10 text-primary" />
                <h3 className="mt-6 font-display text-2xl font-bold text-slate-950 dark:text-white">{item.title}</h3>
                <p className="text-muted mt-4 leading-7">{item.text}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section-spacing surface-panel">
        <div className="container-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Compétences"
              title="Compétences techniques, data et services"
              description="Une base technique centrée sur le développement Full Stack, les PWA, l’intégration API, le responsive design et les outils de collecte ou visualisation de données."
            />
          </Reveal>
          <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal className="grid gap-5">
              {overviewSkills.slice(0, 5).map((skill) => (
                <article key={skill.title} className="border border-slate-200/80 bg-white/80 p-5 dark:border-white/10 dark:bg-white/5">
                  <ProgressBar label={`${skill.category} · ${skill.title}`} value={skill.level} helper={skill.description} />
                  <div className="mt-4 flex flex-wrap gap-2">
                    {skill.tools.map((tool) => (
                      <span key={tool} className="bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        {tool}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </Reveal>
            <Reveal className="grid content-start gap-6 sm:grid-cols-2">
              {services.slice(0, 4).map((service) => (
                <article key={service.title} className="surface-card border border-slate-200/80 p-7 dark:border-white/10">
                  <service.icon className="h-10 w-10 text-primary" />
                  <h3 className="mt-5 font-display text-2xl font-bold text-slate-950 dark:text-white">{service.title}</h3>
                  <p className="text-muted mt-3 leading-7">{service.excerpt}</p>
                </article>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-spacing">
        <div className="container-shell">
          <Reveal>
            <SectionHeading
              eyebrow=""
              title="Réalisations et projets de démonstration"
              description="Les projets mettent l’accent sur les PWA, le mode hors ligne, la synchronisation des données et les systèmes utiles aux organisations. Ainsi que le sauvegarde de la base de donnée sur un serveur en ligne SUPABASE"
            />
          </Reveal>
          <div className="mt-14">
            {isLoading ? (
              <SkeletonProject />
            ) : (
              <div className="grid gap-8 lg:grid-cols-2">
                {featuredProjects.map((project) => (
                  <Reveal key={project.slug}>
                    <article className="surface-card overflow-hidden border border-slate-200/80 p-5 transition-transform duration-300 hover:-translate-y-1 dark:border-white/10">
                      <ZoomableImage src={project.image} alt={project.name} aspectClassName="aspect-[16/10]" />
                      <div className="px-2 pb-2 pt-6">
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                          {project.category} · {project.year}
                        </p>
                        <h3 className="mt-3 font-display text-3xl font-bold text-slate-950 dark:text-white">{project.name}</h3>
                        <p className="text-muted mt-4 leading-7">{project.shortDescription}</p>
                        <Link to={project.links.demo} className="mt-6 inline-flex items-center gap-2 font-semibold text-slate-950 hover:text-primary dark:text-white">
                          Découvrir le projet
                          <ArrowDownTrayIcon className="h-5 w-5 rotate-[-90deg]" />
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

      <section className="section-spacing surface-panel">
        <div className="container-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Témoignages"
              title=""
              description="Témoignages simulés, utilisés comme placeholders en attendant des recommandations réelles validées."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <Reveal key={testimonial.quote}>
                <article className="surface-card h-full border border-slate-200/80 p-8 dark:border-white/10">
                  <p className="text-lg leading-8 text-slate-800 dark:text-slate-100">“{testimonial.quote}”</p>
                  <p className="mt-6 font-semibold text-slate-950 dark:text-white">{testimonial.author}</p>
                  {/* <p className="text-muted mt-1 text-sm">{testimonial.context}</p> */}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing">
        <div className="container-shell">
          <Reveal>
            <div className="overflow-hidden bg-primary px-8 py-14 text-center text-white md:px-14">
              <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">Disponible pour contribuer à des produits web utiles</h2>
              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/85">
                Développement Full Stack, PWA, offline mode, data terrain et documentation. Mon CV est disponible en téléchargement.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <ButtonLink to="/contact" variant="secondary" className="bg-white/20 text-primary hover:bg-slate-100">
                  Me contacter
                </ButtonLink>
                <a
                  href={cvPath}
                  download
                  className="inline-flex items-center justify-center gap-2 border border-white/30 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
                >
                  Télécharger mon CV
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
