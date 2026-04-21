import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';
import type { ComponentType, ReactNode, SVGProps } from 'react';

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

interface SharedProps {
  children: ReactNode;
  icon?: IconComponent;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
}

interface ButtonProps extends SharedProps {
  onClick?: () => void;
  type?: 'button' | 'submit';
}

interface LinkProps extends SharedProps {
  to: string;
}

const variants = {
  primary:
    'bg-primary text-white hover:-translate-y-0.5 hover:brightness-110 shadow-lg shadow-primary/20',
  secondary:
    'bg-slate-900 text-white hover:-translate-y-0.5 dark:bg-white/10 dark:text-white dark:hover:bg-white/15',
  ghost:
    'bg-transparent text-slate-900 hover:bg-slate-900/5 dark:text-white dark:hover:bg-white/5',
};

const classes =
  'inline-flex items-center justify-center gap-2 px-5 py-3 font-semibold transition-all duration-300';

export const Button = ({ children, icon: Icon, variant = 'primary', className, type = 'button', onClick }: ButtonProps) => (
  <button type={type} onClick={onClick} className={cn(classes, variants[variant], className)}>
    {Icon ? <Icon className="h-5 w-5" /> : null}
    {children}
  </button>
);

export const ButtonLink = ({ children, icon: Icon, variant = 'primary', className, to }: LinkProps) => (
  <Link to={to} className={cn(classes, variants[variant], className)}>
    {Icon ? <Icon className="h-5 w-5" /> : null}
    {children}
  </Link>
);
