import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { navItems, profile } from '../../data/portfolio';
import { ThemeToggle } from '../ui/ThemeToggle';
import { cn } from '../../utils/cn';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/65">
      <div className="container-shell flex h-20 items-center justify-between gap-3 md:gap-4">
        <div className="flex items-center gap-3 md:order-3">
          <button
            type="button"
            onClick={() => setIsOpen((state) => !state)}
            className="glass inline-flex h-11 w-11 items-center justify-center md:hidden"
            aria-label="Ouvrir le menu"
          >
            {isOpen ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
          </button>
          <ThemeToggle />
        </div>

        <NavLink to="/" className="flex min-w-0 items-center gap-3 text-slate-950 dark:text-white md:order-1">
          <img
            src="/images/profile-ico.jpg"
            alt={profile.fullName}
            className="h-11 w-11 rounded-full border-2 border-primary object-cover object-center"
            loading="eager"
          />
          <span className="hidden truncate font-display text-base font-extrabold tracking-tight sm:text-lg md:inline">
            {profile.fullName}
          </span>
        </NavLink>

        <nav className="hidden items-center gap-8 md:order-2 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'text-sm font-semibold transition-colors duration-300',
                  isActive ? 'text-primary' : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {isOpen ? (
        <div className="container-shell pb-4 md:hidden">
          <div className="glass flex flex-col p-4">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'px-4 py-3 text-sm font-semibold transition-colors duration-300',
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-slate-700 hover:bg-slate-900/5 dark:text-slate-200 dark:hover:bg-white/5',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
};
