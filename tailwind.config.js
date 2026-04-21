export default {
    darkMode: 'class',
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            colors: {
                primary: '#0066ff',
                'primary-soft': '#b3c5ff',
                ink: '#060b14',
                'ink-soft': '#101826',
                paper: '#f5f8ff',
                mist: '#d7e4ff',
            },
            boxShadow: {
                ambient: '0 24px 80px rgba(0, 102, 255, 0.12)',
                soft: '0 16px 40px rgba(6, 11, 20, 0.08)',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Manrope', 'sans-serif'],
            },
            backgroundImage: {
                'hero-grid': 'radial-gradient(circle at top left, rgba(0,102,255,0.12), transparent 35%), radial-gradient(circle at bottom right, rgba(0,102,255,0.15), transparent 30%)',
            },
            animation: {
                float: 'float 8s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
            },
        },
    },
    plugins: [],
};
