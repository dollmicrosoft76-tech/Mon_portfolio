import { PlayCircleIcon } from '@heroicons/react/24/solid';
import type { MediaItem } from '../../types/portfolio';

interface MediaFrameProps {
  item: MediaItem;
}

export const MediaFrame = ({ item }: MediaFrameProps) => {
  if (item.type === 'video') {
    return (
      <div className="surface-card overflow-hidden border border-slate-200/80 p-4 dark:border-white/10">
        <div className="relative aspect-video overflow-hidden">
          <iframe
            src={item.src}
            title={item.title}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
          <div className="pointer-events-none absolute left-5 top-5 inline-flex items-center gap-2 bg-slate-950/70 px-3 py-1 text-sm text-white">
            <PlayCircleIcon className="h-5 w-5 text-primary-soft" />
            Vidéo
          </div>
        </div>
        <div className="px-2 pb-2 pt-4">
          <p className="font-semibold text-slate-950 dark:text-white">{item.title}</p>
          <p className="text-muted mt-2 text-sm">{item.description}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="surface-card overflow-hidden border border-slate-200/80 p-4 dark:border-white/10">
      <img src={item.src} alt={item.title} className="aspect-video w-full object-cover" />
      <div className="px-2 pb-2 pt-4">
        <p className="font-semibold text-slate-950 dark:text-white">{item.title}</p>
        <p className="text-muted mt-2 text-sm">{item.description}</p>
      </div>
    </div>
  );
};
