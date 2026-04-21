interface ProgressBarProps {
  label: string;
  value: number;
  helper: string;
}

export const ProgressBar = ({ label, value, helper }: ProgressBarProps) => (
  <div className="space-y-3">
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="font-semibold text-slate-950 dark:text-white">{label}</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">{helper}</p>
      </div>
      <span className="text-sm font-semibold text-primary">{value}%</span>
    </div>
    <div className="h-1.5 overflow-hidden bg-slate-200 dark:bg-white/10">
      <div
        className="h-full bg-gradient-to-r from-primary to-primary-soft transition-all duration-700"
        style={{ width: `${value}%` }}
      />
    </div>
  </div>
);
