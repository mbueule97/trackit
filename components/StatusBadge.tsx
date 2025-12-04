
export default function StatusBadge({ status }: { status: 'Open' | 'In Progress' | 'Closed' }) {
  const map = {
    Open: 'bg-state-open/15 text-state-open',
    'In Progress': 'bg-state-progress/15 text-state-progress',
    Closed: 'bg-state-closed/15 text-state-closed',
  } as const;

  return (
    <span className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium ${map[status]}`}>
      {status}
    </span>
  );
}
