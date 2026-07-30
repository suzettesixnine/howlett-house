/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ol: {
          charcoal:     '#1C1B1A',
          panel:        '#242320',
          paper:        '#EDE6D6',
          paperdk:      '#D8D0BD',
          slate:        '#3A3D42',
          ink:          '#EDE6D6',
          ink2:         '#9A978C',
          amber:        '#E8A33D',
          'amber-md':   '#C77E1F',
          'amber-lt':   '#3D2E14',
          'amber-dk':   '#F3C077',
          red:          '#C23B3B',
          'red-lt':     '#3B1414',
          'red-dk':     '#F0A5A5',
          command:      '#4E6C8C',
          'command-lt': '#16232E',
          'command-dk': '#AFC7DA',
          clay:         '#B9673F',
          'clay-lt':    '#3A2013',
          'clay-dk':    '#E3A87D',
          mgmt:         '#8B8680',
          'mgmt-lt':    '#2E2C28',
          'mgmt-dk':    '#C4BFB4',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Oswald', 'Arial Narrow', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
