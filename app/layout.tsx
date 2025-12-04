
import './globals.css';
import Sidebar from '@/components/Sidebar';

export const metadata = {
  title: 'Trackit',
  description: 'Dashboard minimalista para tickets',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen text-slate-900 dark:text-slate-100">
        <div className="flex">
          <Sidebar />
          <main className="flex-1 min-h-screen">{children}</main>
        </div>
      </body>
    </html>
  );
}
