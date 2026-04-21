import { cn } from '../../utils/cn';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export const SectionHeading = ({ eyebrow, title, description, align = 'left' }: SectionHeadingProps) => (
  <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center')}>
    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-primary">{eyebrow}</p>
    <h2 className="heading-lg">{title}</h2>
    {description ? <p className="text-muted mt-5 text-lg leading-8">{description}</p> : null}
  </div>
);
