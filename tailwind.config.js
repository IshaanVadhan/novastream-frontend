/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#9750ff",
        secondary: "#b17cff",
        tertiary: "#cba8ff",
        text: {
          1: "#eeeeee",
          2: "#bbbbbb",
          3: "#888888",
        },
        background: {
          1: "#222222",
          2: "#555555",
          3: "#888888",
        },
      },
    },
  },
  plugins: [],
};
