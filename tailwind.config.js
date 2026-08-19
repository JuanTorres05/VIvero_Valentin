/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "hsl(84, 25%, 33%)", // Olive green
          light: "hsl(84, 20%, 42%)",
          dark: "hsl(84, 30%, 23%)",
        },
        sage: {
          DEFAULT: "hsl(94, 20%, 55%)", // Sage green
          light: "hsl(94, 25%, 90%)",
          ultra: "hsl(94, 30%, 96%)",
        },
        cream: {
          DEFAULT: "hsl(35, 35%, 96%)", // Warm Light Beige
          dark: "hsl(35, 20%, 90%)",
        },
        charcoal: {
          DEFAULT: "hsl(30, 15%, 15%)",
          light: "hsl(30, 10%, 45%)",
        },
        terracotta: {
          DEFAULT: "hsl(24, 45%, 55%)",
          hover: "hsl(24, 45%, 48%)",
          light: "hsl(24, 40%, 93%)",
        },
        alert: {
          red: "hsl(5, 60%, 55%)",
          redlight: "hsl(5, 70%, 96%)",
        }
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        sm: "0 4px 12px rgba(43, 37, 33, 0.04)",
        md: "0 12px 30px rgba(43, 37, 33, 0.06)",
        lg: "0 20px 50px rgba(43, 37, 33, 0.1)",
        glass: "0 8px 32px rgba(43, 37, 33, 0.08)",
      },
      borderRadius: {
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        sway: "sway 8s ease-in-out infinite alternate",
        fadeIn: "fadeIn 0.4s ease forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        sway: {
          "0%": { transform: "rotate(-5deg)" },
          "100%": { transform: "rotate(5deg)" },
        },
        fadeIn: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        }
      }
    },
  },
  plugins: [],
}
