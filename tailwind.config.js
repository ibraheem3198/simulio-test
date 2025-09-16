// tailwind.config.js
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#F3EFFF',
          100: '#EAE2FF',   // fond du "chip" de la mensualité
          200: '#D9C7FF',
          300: '#C2A7FF',
          400: '#A983FF',
          500: '#8B5CF6',
          600: '#7C3AED',   // violet principal (sliders, CTA)
          700: '#6D28D9',   // hover CTA
          800: '#5B21B6',
          900: '#4C1D95',
        },
        neutral: {
          50:  '#F7F7F8',   // fond page
          100: '#F2F3F5',
          200: '#E5E7EB',   // séparateurs
          700: '#374151',
          900: '#111827',   // titres
        },
      },
      boxShadow: {
        card: '0 8px 32px rgba(17,24,39,0.06)', // ombre douce comme la maquette
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
}
