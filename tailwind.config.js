/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        "custom-blue": "#243c5a",
      },
      screens: {
        xss: "315px",
        xs: "380px",
        sm: "480px",
        tablet: "640px",
        md: "768px",
        laptop: "1024px",
        desktop: "1280px",
        "max-xs": { max: "379px" },
        "max-sm": { max: "479px" },
        "max-tablet": { max: "639px" },
        "max-md": { max: "767px" },
        "max-laptop": { max: "1023px" },
      },
    },
  },
  plugins: [],
};
