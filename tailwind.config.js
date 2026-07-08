/**
 * Real Guard Safe — Tailwind config.
 * Brand tokens are exposed as Tailwind colors so utilities like `bg-brand-navy`
 * and `text-brand-orange` work everywhere. Edit the hex values to retune.
 */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#003F72',     // primary — headings/structure
          orange: '#E67E22',   // accent — primary CTA + price highlight only
          green: '#16A34A',    // trust accent — warranty / "Made in Mumbai"
          ink: '#1B1B1B',      // body text
          night: '#0F172A',    // footer background
          mist: '#FAFAFB',     // alternating section bg
          line: '#E5E7EB'      // hairline borders
        }
      },
      fontFamily: {
        // Loaded in index.html via Google Fonts.
        display: ['Poppins', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      },
      letterSpacing: {
        tightest: '-0.025em'
      },
      maxWidth: {
        content: '1280px'
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,23,42,0.04)',
        cardHover: '0 18px 40px -20px rgba(0,63,114,0.25)'
      },
      keyframes: {
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' }
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        pulseRing: {
          '0%': { boxShadow: '0 0 0 0 rgba(22,163,74,0.5)' },
          '100%': { boxShadow: '0 0 0 18px rgba(22,163,74,0)' }
        },
        rise: {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' }
        }
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
        pulseRing: 'pulseRing 2.4s cubic-bezier(0.4,0,0.6,1) infinite',
        rise: 'rise 500ms ease-out both'
      }
    }
  },
  plugins: []
};
