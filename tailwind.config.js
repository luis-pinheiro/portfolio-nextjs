/** @type {import('tailwindcss').Config} */
module.exports = {
  important: true,
  content: ['./pages/**/*.js', './components/**/*.js'],
  darkMode: 'class',

  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      boxShadow: {
        drop: '0 2px 8px 0 rgba(0,0,0,0.14)',
        white: '0px 1px 7px 0px rgba(255,255,255,255.75)',
        glow: '0 0 20px rgba(129, 161, 193, 0.5)',
        'glow-lg': '0 0 30px rgba(129, 161, 193, 0.6)',
        // New design system shadows
        'glow-primary': '0 0 20px rgba(99, 102, 241, 0.4)',
        'glow-secondary': '0 0 20px rgba(6, 182, 212, 0.4)',
        'glow-accent': '0 0 20px rgba(217, 70, 239, 0.4)',
      },
      backgroundImage: {
        patternLight: "url('/patterns/double-bubble-outline.png')",
        patternDark: "url('/patterns/double-bubble-dark.png')",
        profitcreations: "url('/images/bg/header-2_4x.webp')",
        free1: "url('/images/bg/freeimg_580291freejpg850_4x.jpg')",
        check: "url('/icons/check.svg')",
        landscape: "url('/images/landscape/2.jpg')",
        pt: "url('/images/flags/PT.png')",
        nl: "url('/images/flags/NL.png')",
        en: "url('/images/flags/GB.png')",
        audio: "url('/images/svg-loaders/audio.svg')",
        rings: "url('/images/svg-loaders/rings.svg')",
        rings2: "url('/images/svg-loaders/rings2.svg')",
        grid: "url('/images/svg-loaders/grid.svg')",
        hearts: "url('/images/svg-loaders/hearts.svg')",
        oval: "url('/images/svg-loaders/oval.svg')",
        'three-dots': "url('/images/svg-loaders/three-dots.svg')",
        'spinning-circles': "url('/images/svg-loaders/spinning-circles.svg')",
        puff: "url('/images/svg-loaders/puff.svg')",
        circles: "url('/images/svg-loaders/circles.svg')",
        'tail-spin': "url('/images/svg-loaders/tail-spin.svg')",
        bars: "url('/images/svg-loaders/bars.svg')",
        'ball-triangle': "url('/images/svg-loaders/ball-triangle.svg')",
        // New design system gradients
        'gradient-primary': 'linear-gradient(135deg, #4f46e5, #6366f1)',
        'gradient-secondary': 'linear-gradient(135deg, #0891b2, #06b6d4)',
        'gradient-accent': 'linear-gradient(135deg, #c026d3, #d946ef)',
        'gradient-hero': 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 50%, #083344 100%)',
      },
      zIndex: {
        60: '60',
        70: '70',
        80: '80',
        90: '90',
      },
      width: {
        '300px': '300px',
        '275px': '275px',
      },
      colors: {
        // Legacy Nord palette (kept for backward compatibility)
        nord0: '#2E3440',
        nord1: '#3B4252',
        nord2: '#434C5E',
        nord3: '#4C566A',
        nord4: '#D8DEE9',
        nord5: '#E5E9F0',
        nord6: '#ECEFF4',
        nord7: '#8FBCBB',
        nord8: '#88C0D0',
        nord9: '#81A1C1',
        nord10: '#5E81AC',
        nord11: '#BF616A',
        nord12: '#D08770',
        nord13: '#EBCB8B',
        nord14: '#A3BE8C',
        nord15: '#B48EAD',

        // New Design System Colors
        primary: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },
        secondary: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
          950: '#083344',
        },
        accent: {
          50: '#fdf4ff',
          100: '#fae8ff',
          200: '#f5d0fe',
          300: '#f0abfc',
          400: '#e879f9',
          500: '#d946ef',
          600: '#c026d3',
          700: '#a21caf',
          800: '#86198f',
          900: '#701a75',
          950: '#4a044e',
        },
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
        },
        warning: {
          50: '#fffbeb',
          100: '#fef3c7',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        },
        error: {
          50: '#fef2f2',
          100: '#fee2e2',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
        },
        info: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        },
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(99, 102, 241, 0.4)' },
          '50%': { boxShadow: '0 0 40px rgba(99, 102, 241, 0.6)' },
        },
      },
      // 8-point grid spacing
      spacing: {
        '18': '4.5rem',   // 72px
        '22': '5.5rem',   // 88px
      },
      // Border radius system
      borderRadius: {
        'lg': '1rem',     // 16px
        'xl': '1.5rem',   // 24px
        '2xl': '2rem',    // 32px
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};
