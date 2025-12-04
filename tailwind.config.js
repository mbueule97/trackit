
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#2563EB', hover: '#1E40AF' },
        state: { open: '#10B981', progress: '#F59E0B', closed: '#64748B' },
      },
      boxShadow: { card: '0 1px 3px rgba(15, 23, 42, 0.08)' },
      borderRadius: { xl: '0.75rem' },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
