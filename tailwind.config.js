/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        kiro: {
          bg: '#000000',
          sidebar: '#0A0A0E',
          card: '#121218',
          hover: '#1B1B24',
          border: '#22222E',
          purple: '#9147FF',
          secondary: '#C59EFF',
          text: '#FAFAFA',
          muted: '#8A8A9E',
          danger: '#EF4444',
          warning: '#F59E0B',
          success: '#10B981',
          blue: '#3B82F6',
          cyan: '#06B6D4'
        }
      },
      fontFamily: {
        sans: ['AWS Diatype', 'Inter', 'system-ui', 'sans-serif']
      }
    },
  },
  plugins: [],
}
