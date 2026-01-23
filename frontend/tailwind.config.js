/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6C63FF", // Vibrant Purple
        secondary: "#FFD93D", // Playful Yellow
        accent: "#FF6B6B", // Soft Red
        background: "#F0F4F8", // Soft Cloud Blue
        surface: "#FFFFFF",
        success: "#4ADE80",
        warning: "#FBBF24",
        error: "#F87171",
      },
      fontFamily: {
        sans: ["Nunito", "sans-serif"],
        heading: ["Fredericka the Great", "cursive"],
        body: ["Nunito", "sans-serif"],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      keyframes: {
        bigcubemotion: {
          '0%, 5%': { transform: 'rotate(0turn)' },
          '40%, 100%': { transform: 'rotate(0.5turn)' },
        },
        littlecubemotion: {
          '0%, 5%': { transform: 'rotate(0turn)' },
          '40%': { transform: 'rotate(0.5turn)' },
          '66%': { transform: 'rotate(0.5turn) scale(2.07)' },
          '97%, 100%': { transform: 'rotate(0.5turn) scale(2)' },
        },
        secretcubemotion: {
          '0%, 5%, 40%': { transform: 'scale(0)' },
          '67%': { transform: 'scale(1.13)' },
          '95%, 100%': { transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      animation: {
        bigcubemotion: 'bigcubemotion 2s ease-in-out infinite',
        littlecubemotion: 'littlecubemotion 2s ease-in-out infinite',
        secretcubemotion: 'secretcubemotion 2s cubic infinite',
        float: 'float 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
