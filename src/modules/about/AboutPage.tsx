import { ArrowDownTrayIcon, CheckBadgeIcon, LanguageIcon } from '@heroicons/react/24/outline';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { cvPath, education, experiences, languages, profile, values } from '../../data/portfolio';
import { Reveal } from '../../components/ui/Reveal';
import { Button } from '../../components/ui/Button';

export const AboutPage = () => (
  <>
    <section className="section-spacing">
      <div className="container-shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal>
          <SectionHeading
            eyebrow=""
            title="Parcours académique, vision professionnelle et valeurs"
            description="Mon profil relie l’informatique de gestion, le développement Full Stack et les besoins concrets des organisations."
          />
        </Reveal>
        <Reveal className="space-y-6 lg:space-y-8">
          <div className="surface-card border border-slate-200/80 p-6 dark:border-white/10 sm:p-8">
            <p className="text-muted text-base leading-8 lg:text-lg">{profile.bio}</p>
            <p className="text-muted mt-5 text-base leading-8 lg:text-lg">
              Ma vision professionnelle est de créer des solutions numériques fiables, accessibles et utiles, capables de rester performantes dans des contextes où la connectivité et les usages terrain imposent de vraies contraintes.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:gap-6">
            {values.map((value) => (
              <article key={value.title} className="surface-card h-full border border-slate-200/80 p-6 dark:border-white/10">
                <value.icon className="h-9 w-9 text-primary" />
                <h3 className="mt-5 font-display text-2xl font-bold text-slate-950 dark:text-white">{value.title}</h3>
                <p className="text-muted mt-3 text-sm leading-7 sm:text-base">{value.text}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>

    <section className="section-spacing surface-panel">
      <div className="container-shell">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Expériences"
            title="Timeline professionnelle"
            description="Les expériences sont présentées autour des missions réellement indiquées dans le CV et les informations fournies."
          />
          <a href={cvPath} download>
            <Button icon={ArrowDownTrayIcon}>Télécharger mon CV</Button>
          </a>
        </Reveal>

        <div className="relative mt-14 grid gap-8">
          <div className="absolute bottom-0 left-5 top-0 hidden w-px bg-primary/30 md:block" />
          {experiences.map((experience) => (
            <Reveal key={`${experience.company}-${experience.role}`}>
              <article className="surface-card relative border border-slate-200/80 p-8 dark:border-white/10 md:ml-14">
                <span className="absolute -left-[3.7rem] top-8 hidden h-4 w-4 border-4 border-white bg-primary dark:border-ink md:block" />
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <p className="font-display text-3xl font-bold text-slate-950 dark:text-white">{experience.role}</p>
                    <p className="mt-2 text-lg font-semibold text-primary">{experience.company}</p>
                  </div>
                  <div className="text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                    <p>{experience.period}</p>
                    <p className="mt-2">{experience.location}</p>
                  </div>
                </div>
                <p className="text-muted mt-6 max-w-4xl leading-8">{experience.summary}</p>
                <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                  <div className="space-y-4">
                    {experience.achievements.map((achievement) => (
                      <div key={achievement} className="flex gap-3">
                        <CheckBadgeIcon className="mt-1 h-5 w-5 flex-none text-primary" />
                        <p className="text-muted leading-7">{achievement}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {experience.stack.map((item) => (
                      <span key={item} className="bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="section-spacing">
      <div className="container-shell grid gap-8 lg:grid-cols-[1fr_0.8fr]">
        <Reveal>
          <div className="surface-card h-full border border-slate-200/80 p-8 dark:border-white/10">
            <h3 className="font-display text-3xl font-bold text-slate-950 dark:text-white">Formation</h3>
            <div className="mt-8 space-y-8">
              {education.map((item) => (
                <article key={item.title}>
                  <p className="text-sm uppercase tracking-[0.2em] text-primary">{item.period}</p>
                  <h4 className="mt-2 font-display text-2xl font-bold text-slate-950 dark:text-white">{item.title}</h4>
                  <p className="mt-1 font-medium text-slate-700 dark:text-slate-200">{item.school}</p>
                  <p className="text-muted mt-3 leading-7">{item.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="surface-card h-full border border-slate-200/80 p-8 dark:border-white/10">
            <div className="flex items-center gap-3">
              <LanguageIcon className="h-8 w-8 text-primary" />
              <h3 className="font-display text-3xl font-bold text-slate-950 dark:text-white">Langues</h3>
            </div>
            <div className="mt-8 grid gap-4">
              {languages.map((language) => (
                <article key={language.name} className="flex items-center justify-between border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
                  <p className="font-semibold text-slate-950 dark:text-white">{language.name}</p>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{language.level}</p>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  </>
);
