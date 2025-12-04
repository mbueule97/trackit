
import Topbar from '@/components/Topbar';
import KpiCards from '@/components/KpiCards';
import TicketsTable from '@/components/TicketsTable';

const mock = [
  { id: '1', title: 'Error de login', status: 'Open',        createdAt: '2025-12-01', assignee: 'Ana' },
  { id: '2', title: 'Página lenta',   status: 'In Progress', createdAt: '2025-11-30', assignee: 'Carlos' },
  { id: '3', title: 'Bug en checkout',status: 'Closed',      createdAt: '2025-11-28', assignee: 'Miguel' },
] as const;

export default function Home() {
  return (
    <>
      <Topbar />
      <div className="p-6 space-y-6">
        <KpiCards open={5} progress={2} closed={12} />
        <section className="space-y-3">
          <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">Tickets Recientes</h3>
          <TicketsTable data={mock as any} />
        </section>
      </div>
    </>
  );
}
