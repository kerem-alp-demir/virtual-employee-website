import React from 'react';
import { ThemeProvider, CssBaseline, Box, Typography, Container, Link } from '@mui/material';
import theme from './theme';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Architecture from './components/Architecture';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Header />

        <Hero />
        <Features />
        <Architecture />

        {/* Footer */}
        <Box component="footer" sx={{ py: 3, px: 2, mt: 'auto', bgcolor: 'background.paper', textAlign: 'center' }}>
          <Container maxWidth="sm">
            <Typography variant="body2" color="text.secondary">
              © {new Date().getFullYear()} Virtual Employee AI. All rights reserved.
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              <Link color="inherit" href="#">Privacy</Link> | <Link color="inherit" href="#">Terms</Link>
            </Typography>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
