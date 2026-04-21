import { XMarkIcon } from '@heroicons/react/24/outline';
import { useEffect, useState } from 'react';

interface ZoomableImageProps {
  src: string;
  alt: string;
  aspectClassName: string;
  imageClassName?: string;
  wrapperClassName?: string;
}

export const ZoomableImage = ({
  src,
  alt,
  aspectClassName,
  imageClassName = '',
  wrapperClassName = '',
}: ZoomableImageProps) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)} className={`group block w-full text-left ${wrapperClassName}`}>
        <div className={`relative overflow-hidden bg-slate-100 dark:bg-white/5 ${aspectClassName}`}>
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className={`h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02] ${imageClassName}`}
          />
          <span className="pointer-events-none absolute inset-x-4 bottom-4 inline-flex justify-center self-end bg-slate-950/70 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            Cliquer pour agrandir
          </span>
        </div>
      </button>

      {isOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/92 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Aperçu de ${alt}`}
          onClick={() => setIsOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
            aria-label="Fermer l'aperçu"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
          <div className="flex max-h-full w-full max-w-6xl items-center justify-center" onClick={(event) => event.stopPropagation()}>
            <img src={src} alt={alt} className="max-h-[88vh] w-auto max-w-full object-contain shadow-2xl" />
          </div>
        </div>
      ) : null}
    </>
  );
};
