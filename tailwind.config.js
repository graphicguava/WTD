/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        white: 'var(--color-white)',
        'grey-50': 'var(--color-grey-50)',
        'grey-100': 'var(--color-grey-100)',
        'grey-400': 'var(--color-grey-400)',
        'grey-900': 'var(--color-grey-900)',
        green: 'var(--color-green)',
        'green-light': 'var(--color-green-light)',
        red: 'var(--color-red)',
        'red-light': 'var(--color-red-light)',
        'sky-white': 'var(--sky-white)',
        'sky-lighter': 'var(--sky-lighter)',
        accent: 'var(--accent)',
        'accent-foreground': 'var(--accent-foreground)',
        border: 'var(--border)',
        foreground: 'var(--text)',
        muted: 'var(--muted)',
        'muted-foreground': 'var(--muted-foreground)',
        surface: 'var(--surface)',
        'surface-muted': 'var(--surface-muted)',
        background: 'var(--background)',
        primary: 'var(--primary)',
        'primary-foreground': 'var(--primary-foreground)',
        secondary: 'var(--secondary)',
        'secondary-foreground': 'var(--secondary-foreground)',
        destructive: 'var(--destructive)',
        'destructive-foreground': 'var(--destructive-foreground)',
        card: 'var(--card)',
        'card-foreground': 'var(--card-foreground)',
        popover: 'var(--popover)',
        'popover-foreground': 'var(--popover-foreground)',
        input: 'var(--input)',
        ring: 'var(--ring)',
      },
      spacing: {
        1: 'var(--space-1)',
        2: 'var(--space-2)',
        3: 'var(--space-3)',
        4: 'var(--space-4)',
        5: 'var(--space-5)',
        6: 'var(--space-6)',
        8: 'var(--space-8)',
        10: 'var(--space-10)',
        12: 'var(--space-12)',
      },
      borderRadius: {
        none: '0',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        full: 'var(--radius-full)',
        DEFAULT: 'var(--radius-sm)',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
      },
      fontSize: {
        display: [
          'var(--type-display-size)',
          {
            lineHeight: 'var(--type-display-line-height)',
            fontWeight: 'var(--type-display-weight)',
            letterSpacing: 'var(--type-display-letter-spacing)',
          },
        ],
        title: [
          'var(--type-title-size)',
          {
            lineHeight: 'var(--type-title-line-height)',
            fontWeight: 'var(--type-title-weight)',
            letterSpacing: 'var(--type-title-letter-spacing)',
          },
        ],
        'body-md': [
          'var(--type-body-md-size)',
          {
            lineHeight: 'var(--type-body-md-line-height)',
            fontWeight: 'var(--type-body-md-weight)',
            letterSpacing: 'var(--type-body-md-letter-spacing)',
          },
        ],
        'body-sm': [
          'var(--type-body-sm-size)',
          {
            lineHeight: 'var(--type-body-sm-line-height)',
            fontWeight: 'var(--type-body-sm-weight)',
            letterSpacing: 'var(--type-body-sm-letter-spacing)',
          },
        ],
        'label-md': [
          'var(--type-label-md-size)',
          {
            lineHeight: 'var(--type-label-md-line-height)',
            fontWeight: 'var(--type-label-md-weight)',
            letterSpacing: 'var(--type-label-md-letter-spacing)',
          },
        ],
        'label-sm': [
          'var(--type-label-sm-size)',
          {
            lineHeight: 'var(--type-label-sm-line-height)',
            fontWeight: 'var(--type-label-sm-weight)',
            letterSpacing: 'var(--type-label-sm-letter-spacing)',
          },
        ],
        mono: [
          'var(--type-mono-size)',
          {
            lineHeight: 'var(--type-mono-line-height)',
            fontWeight: 'var(--type-mono-weight)',
            letterSpacing: 'var(--type-mono-letter-spacing)',
          },
        ],
      },
    },
  },
  plugins: [],
}
