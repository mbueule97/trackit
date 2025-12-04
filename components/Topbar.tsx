import Link from 'next/link';
import DarkModeToggle from './DarkModeToggle'; // quítalo si no usarás modo oscuro

export default function Topbar() {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]">
      <div className="flex items-center gap-3">
        <h2 className="text-xl font-medium text-slate-900 dark:text-slate-100">Dashboard</h2>
        <div className="hidden md:block">
          <input
            type="search"
            placeholder="Buscar ticket..."
            className="w-64 rounded-md border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900
                       text-slate-900 dark:text-slate-100 placeholder-slate-400
                       focus:ring-2 focus:ring-brand focus:border-brand"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <DarkModeToggle />

        {/* Enlace corregido */}
        <Link
          href="/tickets/new"
          className="px-4 py-2 rounded-md bg-brand text-white hover:bg-brand/90 transition"
        >
          Crear Ticket
        </Link>
      </div>
    </header>
  );
}
