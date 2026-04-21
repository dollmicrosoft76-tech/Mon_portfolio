import { SectionHeading } from '../../components/ui/SectionHeading';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { overviewSkills, services } from '../../data/portfolio';
import { Reveal } from '../../components/ui/Reveal';

const groupedSkills = ['Tech', 'Data', 'Soft skills'] as const;

export const SkillsPage = () => (
  <>
    <section className="section-spacing">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow=""
            title="Un profil Full Stack avec une vraie sensibilité offline, data et UX"
            description="Les compétences sont séparées entre technique, data et soft skills pour faciliter la lecture par les recruteurs et clients."
          />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <Reveal className="surface-card border border-slate-200/80 p-8 dark:border-white/10">
            <div className="space-y-8">
              {overviewSkills.map((skill) => (
                <ProgressBar key={skill.title} label={`${skill.category} · ${skill.title}`} value={skill.level} helper={skill.description} />
              ))}
            </div>
          </Reveal>

          <Reveal className="grid gap-6">
            {groupedSkills.map((category) => (
              <article key={category} className="surface-card border border-slate-200/80 p-7 dark:border-white/10">
                <h3 className="font-display text-2xl font-bold text-slate-950 dark:text-white">{category}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {overviewSkills
                    .filter((skill) => skill.category === category)
                    .flatMap((skill) => skill.tools)
                    .map((tool) => (
                      <span key={`${category}-${tool}`} className="bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                        {tool}
                      </span>
                    ))}
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </div>
    </section>

    <section className="section-spacing surface-panel">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow=""
            title="Création, intégration et accompagnement"
            description="Des services alignés sur les compétences du CV: web Full Stack, PWA, offline mode, intégration API, data terrain et documentation."
          />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <Reveal key={service.title}>
              <article className="surface-card h-full border border-slate-200/80 p-7 dark:border-white/10">
                <service.icon className="h-10 w-10 text-primary" />
                <h3 className="mt-6 font-display text-2xl font-bold text-slate-950 dark:text-white">{service.title}</h3>
                <p className="text-muted mt-4 leading-7">{service.excerpt}</p>
                <p className="mt-4 text-sm leading-7 text-slate-500 dark:text-slate-400">{service.details}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="section-spacing">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow=""
            title="Une exécution claire, du besoin à la livraison"
            description="Le travail reste centré sur la compréhension du besoin, la construction progressive et la documentation utile."
            align="center"
          />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            ['01', 'Comprendre', 'Identifier le besoin, les contraintes terrain et les priorités fonctionnelles.'],
            ['02', 'Construire', 'Développer l’interface, la logique applicative, l’intégration API et le mode hors ligne si nécessaire.'],
            ['03', 'Documenter', 'Livrer une solution claire, testable et accompagnée de guides ou FAQ exploitables.'],
          ].map(([index, title, text]) => (
            <Reveal key={title}>
              <article className="surface-card border border-slate-200/80 p-8 text-center dark:border-white/10">
                <div className="mx-auto flex h-14 w-14 items-center justify-center bg-primary text-sm font-bold text-white">{index}</div>
                <h3 className="mt-6 font-display text-2xl font-bold text-slate-950 dark:text-white">{title}</h3>
                <p className="text-muted mt-4 leading-7">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  </>
);
