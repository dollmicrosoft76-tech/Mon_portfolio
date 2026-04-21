import { ArrowRightIcon, DocumentArrowDownIcon, EnvelopeIcon } from '@heroicons/react/24/outline';
import { ButtonLink } from '../ui/Button';
import { cvPath, heroStats, profile } from '../../data/portfolio';
import { Reveal } from '../ui/Reveal';

export const HeroPanel = () => (
  <section className="relative overflow-hidden border-b border-slate-200/80 bg-white dark:border-white/10 dark:bg-ink">
    <div className="container-shell section-spacing grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
      <Reveal className="lg:order-2 lg:justify-self-end">
        <div className="relative mx-auto max-w-sm">
          <img
            src="/images/profile-ico.jpg"
            alt={profile.fullName}
            className="aspect-square w-full rounded-full border-4 border-primary bg-slate-100 object-cover object-center dark:bg-white/10"
            loading="eager"
          />
          <div className="absolute bottom-6 left-6 right-6 border border-white/15 bg-white/95 p-4 shadow-soft dark:bg-slate-950/95">
            <p className="text-sm font-semibold text-slate-950 dark:text-white">Disponible pour recrutement et freelance</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{profile.email}</p>
          </div>
        </div>
      </Reveal>

      <Reveal className="lg:order-1">
        <div className="max-w-4xl text-center lg:text-left">
          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-7xl">
            {profile.fullName}
            <span className="mt-3 block text-2xl text-primary sm:text-4xl lg:text-5xl">{profile.role}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-medium leading-8 text-slate-700 dark:text-slate-200 lg:mx-0 lg:text-xl lg:leading-9">
            {profile.tagline}
          </p>
          <p className="text-muted mx-auto mt-4 max-w-2xl leading-8 lg:mx-0">{profile.bio}</p>
          <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap sm:justify-center lg:justify-start">
            <ButtonLink to="/projets" icon={ArrowRightIcon}>
              Voir mes projets
            </ButtonLink>
            <ButtonLink to="/contact" icon={EnvelopeIcon} variant="secondary">
              Me contacter
            </ButtonLink>
            <a
              href={cvPath}
              download
              className="inline-flex items-center justify-center gap-2 border border-slate-300 px-5 py-3 font-semibold text-slate-900 transition-all duration-300 hover:border-primary hover:text-primary dark:border-white/15 dark:text-white"
            >
              <DocumentArrowDownIcon className="h-5 w-5" />
              Télécharger mon CV
            </a>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-3 lg:mt-14 lg:gap-5">
            {heroStats.map((stat) => (
              <div key={stat.label} className="surface-card border border-slate-200/70 px-4 py-5 text-center dark:border-white/10 lg:p-6">
                <p className="font-display text-2xl font-extrabold text-slate-950 dark:text-white lg:text-3xl">{stat.value}</p>
                <p className="text-muted mt-2 text-xs leading-5 sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
