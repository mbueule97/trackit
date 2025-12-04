
type KpiProps = { open: number; progress: number; closed: number };

export default function KpiCards({ open, progress, closed }: KpiProps) {
  const card =
    'rounded-xl bg-white dark:bg-[#111827] shadow-card border border-slate-200 dark:border-slate-800 p-4';
  const label = 'text-sm text-slate-500 dark:text-slate-400';
  const value = 'text-3xl font-semibold mt-2';

  return (
    <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className={card}>
        <p className={label}>Open Tickets</p>
        <p className={`${value} text-state-open`}>{open}</p>
      </div>
      <div className={card}>
        <p className={label}>In Progress</p>
        <p className={`${value} text-state-progress`}>{progress}</p>
      </div>
      <div className={card}>
        <p className={label}>Closed Tickets</p>
        <p className={`${value} text-state-closed`}>{closed}</p>
      </div>
    </section>
  );
}
