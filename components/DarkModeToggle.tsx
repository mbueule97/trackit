
'use client';
import { useEffect, useState } from 'react';

export default function DarkModeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  return (
    <button
      onClick={() => setDark((d) => !d)}
      className="rounded-md border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm"
      aria-label="Alternar modo oscuro"
    >
      {dark ? 'Modo claro' : 'Modo oscuro'}
    </button>
  );
}
