import { Link } from 'react-router-dom';
import { navItems, profile, socialLinks } from '../../data/portfolio';

const emailIcon = (
  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6.5h16v11H4v-11Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 7 7.5 6 7.5-6" />
  </svg>
);

const locationIcon = (
  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s6-5.36 6-11a6 6 0 0 0-12 0c0 5.64 6 11 6 11Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.25a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z" />
  </svg>
);

const socialIcons: Record<string, JSX.Element> = {
  LinkedIn: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="currentColor">
      <path d="M6.94 8.98H3.46V20h3.48V8.98ZM5.2 4a2.02 2.02 0 1 0 0 4.04A2.02 2.02 0 0 0 5.2 4Zm14.34 9.68c0-3.12-1.66-4.98-4.36-4.98a3.78 3.78 0 0 0-3.42 1.88v-1.6H8.42V20h3.48v-5.45c0-1.44.27-2.84 2.06-2.84 1.76 0 1.78 1.65 1.78 2.93V20h3.48v-6.32h.32Z" />
    </svg>
  ),
  GitHub: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="currentColor">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2.25a9.75 9.75 0 0 0-3.08 19c.49.09.67-.21.67-.47v-1.7c-2.73.59-3.31-1.17-3.31-1.17-.45-1.14-1.09-1.44-1.09-1.44-.89-.61.07-.6.07-.6.98.07 1.5 1.01 1.5 1.01.88 1.5 2.3 1.07 2.86.82.09-.63.34-1.07.62-1.31-2.18-.25-4.47-1.09-4.47-4.86 0-1.07.38-1.95 1.01-2.64-.1-.25-.44-1.25.1-2.6 0 0 .83-.26 2.69 1.01A9.3 9.3 0 0 1 12 5.97c.83 0 1.66.11 2.44.33 1.86-1.27 2.68-1.01 2.68-1.01.55 1.35.21 2.35.11 2.6.63.69 1 1.57 1 2.64 0 3.78-2.29 4.61-4.48 4.85.35.31.67.91.67 1.83v3.57c0 .26.17.57.68.47A9.75 9.75 0 0 0 12 2.25Z"
      />
    </svg>
  ),
  'X / Twitter': (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="currentColor">
      <path d="M13.86 10.47 21.14 2h-1.72l-6.32 7.35L8.05 2H2.23l7.63 11.1L2.23 22h1.72l6.67-7.76L15.95 22h5.82l-7.91-11.53Zm-2.36 2.74-.77-1.1L4.58 3.3h2.64l4.96 7.1.77 1.1 6.47 9.26h-2.64l-5.28-7.55Z" />
    </svg>
  ),
};

export const Footer = () => (
  <footer className="border-t border-slate-200/80 bg-slate-100/80 py-16 dark:border-white/10 dark:bg-slate-950/70">
    <div className="container-shell grid gap-12 md:grid-cols-3">
      <div>
        <p className="font-display text-xl font-bold text-slate-950 dark:text-white">{profile.fullName}</p>
        <p className="text-muted mt-4 max-w-sm leading-7">{profile.bio}</p>
      </div>

      <div>
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Navigation</p>
        <div className="flex flex-col gap-3">
          {navItems.map((item) => (
            <Link key={item.path} to={item.path} className="text-muted transition-colors duration-300 hover:text-primary">
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Contact</p>
        <div className="grid gap-3 sm:max-w-sm">
          <a
            href={`mailto:${profile.email}`}
            className="group flex items-center gap-3 text-muted transition-colors duration-300 hover:text-slate-950 dark:hover:text-white"
          >
            <span className="flex h-10 w-10 flex-none items-center justify-center text-primary">{emailIcon}</span>
            <span className="min-w-0 break-all font-medium">{profile.email}</span>
          </a>
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 text-muted transition-colors duration-300 hover:text-slate-950 dark:hover:text-white"
            >
              <span className="flex h-10 w-10 flex-none items-center justify-center text-primary">{socialIcons[social.label] ?? emailIcon}</span>
              <span className="min-w-0 break-all font-medium">{social.label}</span>
            </a>
          ))}
          <p className="text-muted flex items-center gap-3 leading-7">
            <span className="flex h-10 w-10 flex-none items-center justify-center text-primary">{locationIcon}</span>
            <span>{profile.location}</span>
          </p>
        </div>
      </div>
    </div>
    <div className="container-shell mt-12 border-t border-slate-200/80 pt-6 text-center text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">
      © 2026 {profile.fullName}. Tous droits réservés.
    </div>
  </footer>
);
