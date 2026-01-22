import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#bc5eff', // A lighter purple to pop against the dark background
        },
        secondary: {
            main: '#00e5ff', // Cyan for futuristic accents
        },
        background: {
            default: '#190030', // Brand color
            paper: '#250046',   // Slightly lighter tone for cards
        },
        text: {
            primary: '#ffffff',
            secondary: '#b39ddb',
        },
    },
    typography: {
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontSize: '3.5rem',
            fontWeight: 700,
            letterSpacing: '0.02em',
        },
        h2: {
            fontSize: '2.5rem',
            fontWeight: 600,
        },
        h3: {
            fontSize: '2rem',
            fontWeight: 500,
        },
        body1: {
            fontSize: '1.1rem',
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    textTransform: 'none',
                    fontSize: '1rem',
                    padding: '10px 24px',
                },
                containedPrimary: {
                    background: 'linear-gradient(45deg, #7c32cb 30%, #bc5eff 90%)',
                    boxShadow: '0 3px 5px 2px rgba(124, 50, 203, .3)',
                }
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none', // Remove default overlay in dark mode to keep our custom color
                },
            },
        },
    },
});

export default theme;
