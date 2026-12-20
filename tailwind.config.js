/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,astro,tsx,jsx,md}', 'content/tours/*.md'],
  theme: {
    extend: {
      colors: {
        brandPrimary: '#FA055F',
        brandHover: '#C8044C',
        brandActive: '#960339'
      }
    },
    plugins: []
  }
}
