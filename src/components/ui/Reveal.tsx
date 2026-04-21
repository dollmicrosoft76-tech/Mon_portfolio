import type { PropsWithChildren } from 'react';
import { useIntersectionReveal } from '../../hooks/useIntersectionReveal';
import { cn } from '../../utils/cn';

interface RevealProps extends PropsWithChildren {
  className?: string;
}

export const Reveal = ({ children, className }: RevealProps) => {
  const { ref, isVisible } = useIntersectionReveal<HTMLDivElement>();

  return (
    <div ref={ref} className={cn('reveal', isVisible && 'reveal-visible', className)}>
      {children}
    </div>
  );
};
