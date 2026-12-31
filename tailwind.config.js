/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // All colors are CSS variables so the accessibility menu can switch them via classes on <html>.
        bg: 'var(--c-bg)',
        ink: 'var(--c-ink)',
        heading: 'var(--c-heading)',
        dark: 'var(--c-dark)',
        'dark-ink': 'var(--c-dark-ink)',
        light: 'var(--c-light)',
        accent: 'var(--c-accent)',
        'accent-ink': 'var(--c-accent-ink)',
        line: 'var(--c-line)',
        muted: 'var(--c-muted)',
        link: 'var(--c-link)',
      },
      fontFamily: {
        sans: ['Assistant', 'system-ui', 'sans-serif'],
        display: ['"Frank Ruhl Libre"', 'serif'],
      },
    },
  },
  plugins: [],
}
