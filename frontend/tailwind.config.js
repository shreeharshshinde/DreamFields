/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#4F46E5", // Indigo 600
          light: "#818CF8",   // Indigo 400
          dark: "#3730A3",    // Indigo 800
        },
        secondary: {
          DEFAULT: "#0EA5E9", // Sky 500
          light: "#38BDF8",   // Sky 400
          dark: "#0369A1",    // Sky 700
        },
        accent: {
          DEFAULT: "#F43F5E", // Rose 500
          hover: "#E11D48",   // Rose 600
        },
        background: "#F8FAFC", // Slate 50
        surface: "#FFFFFF",
        text: {
          main: "#1E293B",    // Slate 800
          muted: "#64748B",   // Slate 500
          light: "#94A3B8",   // Slate 400
        }
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "'Nunito'", "sans-serif"],
        heading: ["'Outfit'", "'Fredericka the Great'", "sans-serif"],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        'lift': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'glow': '0 0 15px rgba(79, 70, 229, 0.5)',
      },
      backdropBlur: {
        'xs': '2px',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        }
      },
      animation: {
        fadeIn: 'fadeIn 0.5s ease-out forwards',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2s infinite',
      },
    },
  },
  plugins: [],
}
