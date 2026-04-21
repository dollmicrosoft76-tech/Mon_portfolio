declare const _default: {
    darkMode: "class";
    content: string[];
    theme: {
        extend: {
            colors: {
                primary: string;
                'primary-soft': string;
                ink: string;
                'ink-soft': string;
                paper: string;
                mist: string;
            };
            boxShadow: {
                ambient: string;
                soft: string;
            };
            fontFamily: {
                sans: [string, string];
                display: [string, string];
            };
            backgroundImage: {
                'hero-grid': string;
            };
            animation: {
                float: string;
            };
            keyframes: {
                float: {
                    '0%, 100%': {
                        transform: string;
                    };
                    '50%': {
                        transform: string;
                    };
                };
            };
        };
    };
    plugins: any[];
};
export default _default;
