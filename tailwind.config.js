/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        fg: 'var(--fg)',
        mut: 'var(--mut)',
        pri: 'var(--pri)',
        acc: 'var(--acc)',
        card: 'var(--card)',
        line: 'var(--bd)',
      },
    },
  },
  plugins: [],
}