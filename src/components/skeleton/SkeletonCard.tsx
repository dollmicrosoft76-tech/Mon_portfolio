export const SkeletonCard = () => (
  <div className="animate-pulse border border-slate-200/80 bg-white/80 p-6 dark:border-white/10 dark:bg-white/5">
    <div className="aspect-[16/10] bg-slate-200 dark:bg-white/10" />
    <div className="mt-6 h-4 w-24 bg-slate-200 dark:bg-white/10" />
    <div className="mt-4 h-8 w-3/4 bg-slate-200 dark:bg-white/10" />
    <div className="mt-4 space-y-3">
      <div className="h-3 bg-slate-200 dark:bg-white/10" />
      <div className="h-3 w-5/6 bg-slate-200 dark:bg-white/10" />
    </div>
  </div>
);
