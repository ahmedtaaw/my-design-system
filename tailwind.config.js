/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      // YOUR BRAND COLORS GO HERE
      colors: {
        // Primary color (main brand color)
        primary: {
          DEFAULT: '#3B82F6',  // Replace with your primary color
          light: '#60A5FA',    // Lighter version
          dark: '#2563EB',     // Darker version
        },
        // Secondary color (accent color)
        secondary: {
          DEFAULT: '#8B5CF6',  // Replace with your secondary color
          light: '#A78BFA',    // Lighter version
          dark: '#7C3AED',     // Darker version
        },
        // Neutral colors (grays for backgrounds, borders, text)
        neutral: {
          50: '#F9FAFB',   // Lightest (backgrounds)
          100: '#F3F4F6',
          200: '#E5E7EB',  // Light borders
          300: '#D1D5DB',
          400: '#9CA3AF',
          500: '#6B7280',  // Medium gray
          600: '#4B5563',
          700: '#374151',  // Dark text
          800: '#1F2937',
          900: '#111827',  // Darkest (main text)
        },
        // Status colors (optional)
        success: '#10B981',  // Green for success messages
        error: '#EF4444',    // Red for errors
        warning: '#F59E0B',  // Yellow for warnings
      },
      
      // YOUR SPACING SCALE
      spacing: {
        '0': '0px',
        '1': '4px',    // Extra small
        '2': '8px',    // Small
        '3': '12px',   // Small-medium
        '4': '16px',   // Medium (default)
        '5': '20px',
        '6': '24px',   // Large
        '8': '32px',   // Extra large
        '10': '40px',
        '12': '48px',  // XXL
        '16': '64px',  // XXXL
        '20': '80px',
        '24': '96px',
      },
      
      // YOUR FONTS
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],  // Replace 'Inter' with your font
        heading: ['Poppins', 'sans-serif'],  // Optional: different font for headings
      },
      
      // YOUR FONT SIZES
      fontSize: {
        'xs': '12px',    // Small text (captions)
        'sm': '14px',    // Small text
        'base': '16px',  // Body text (default)
        'lg': '18px',    // Slightly larger
        'xl': '20px',    // Large
        '2xl': '24px',   // Headings
        '3xl': '30px',   // Headings
        '4xl': '36px',   // Large headings
        '5xl': '48px',   // Hero text
      },
      
      // YOUR BORDER RADIUS (rounded corners)
      borderRadius: {
        'none': '0px',
        'sm': '4px',     // Subtle rounded
        'DEFAULT': '8px',  // Default rounded
        'md': '8px',
        'lg': '12px',    // More rounded
        'xl': '16px',    // Very rounded
        'full': '9999px',  // Fully rounded (pills, circles)
      },
      
      // SHADOWS (optional)
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'DEFAULT': '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
}