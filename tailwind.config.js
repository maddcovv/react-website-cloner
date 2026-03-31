/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Design tokens extracted during Phase 1 recon are added here.
      // The clone-website skill will populate these from getComputedStyle() values.
      colors: {
        // Example — skill will replace with extracted values:
        // brand: {
        //   primary: 'var(--color-brand-primary)',
        //   secondary: 'var(--color-brand-secondary)',
        // },
      },
      fontFamily: {
        // Example:
        // sans: ['Inter', 'system-ui', 'sans-serif'],
        // display: ['Cal Sans', 'sans-serif'],
      },
      fontSize: {
        // Add extracted font sizes here
      },
      spacing: {
        // Add extracted spacing values here
      },
      borderRadius: {
        // Add extracted border radius values here
      },
      boxShadow: {
        // Add extracted box shadow values here
      },
      transitionTimingFunction: {
        // Add extracted easing values here
      },
    },
  },
  plugins: [],
}
