
import StatusBadge from './StatusBadge';

type Ticket = {
  id: string;
  title: string;
  status: 'Open' | 'In Progress' | 'Closed';
  createdAt: string;
  assignee: string;
};

export default function TicketsTable({ data }: { data: Ticket[] }) {
  return (
    <div className="rounded-xl bg-white dark:bg-[#111827] shadow-card border border-slate-200 dark:border-slate-800 overflow-hidden">
      <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
        <thead className="bg-slate-50 dark:bg-slate-900">
          <tr>
            {['Título', 'Estado', 'Creado', 'Asignado'].map((h) => (
              <th
                key={h}
                className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
          {data.map((t) => (
            <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-900">
              <td className="px-4 py-3 text-slate-900 dark:text-slate-100">{t.title}</td>
              <td className="px-4 py-3">
                <StatusBadge status={t.status} />
              </td>
              <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{t.createdAt}</td>
              <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{t.assignee}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
