// tailwind.config.js
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx,vue,svelte}", // Adjust based on your framework
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        'industrial-blue': '#1F3A93',
        'steel-gray': '#4A4A4A',

        // Secondary Colors
        'machine-silver': '#B0BEC5',
        'energy-orange': '#F39C12',

        // Background & Neutrals
        'off-white': '#F5F7FA',
        'dark-charcoal': '#212121',

        // Optional Accent
        'industrial-green': '#2ECC71',

        // Custom brand palette for easy usage
        'ambica': {
          'primary': '#1F3A93',       // Industrial Blue
          'secondary': '#F39C12',     // Energy Orange
          'accent': '#2ECC71',        // Industrial Green
          'neutral': '#4A4A4A',       // Steel Gray
          'light': '#B0BEC5',         // Machine Silver
          'background': '#F5F7FA',    // Off-White
          'dark': '#212121',          // Dark Charcoal
        }
      },
      backgroundColor: {
        'header': '#1F3A93',          // Industrial Blue for headers
        'footer': '#212121',          // Dark Charcoal for footers
        'body': '#F5F7FA',            // Off-White for body background
      },
      textColor: {
        'heading': '#212121',         // Dark Charcoal for headings
        'body': '#4A4A4A',            // Steel Gray for body text
        'accent': '#F39C12',          // Energy Orange for highlights
      },
      borderColor: {
        'industrial': '#B0BEC5',      // Machine Silver for borders
      }
    },
  },
  plugins: [],
};