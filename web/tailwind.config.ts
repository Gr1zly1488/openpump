import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        push: {
          black: '#000000',
          green: '#A3FF12',
        },
      },
    },
  },
  plugins: [],
}
export default config
