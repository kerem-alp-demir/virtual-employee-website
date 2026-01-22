import React from 'react';
import { Box, Typography, Button, Container, Grid } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SmartToyIcon from '@mui/icons-material/SmartToy';

const Hero = () => {
    return (
        <Box
            sx={{
                py: 12,
                position: 'relative',
                overflow: 'hidden',
                background: 'radial-gradient(circle at 50% 50%, rgba(124, 50, 203, 0.2) 0%, rgba(25, 0, 48, 0) 70%)',
            }}
        >
            <Container maxWidth="lg">
                <Grid container spacing={4} alignItems="center">
                    <Grid item xs={12} md={7}>
                        <Typography variant="h1" gutterBottom sx={{ webkitBackgroundClip: 'text', webkitTextFillColor: 'transparent' }}>
                            Your First True <br />
                            Virtual Employee
                        </Typography>
                        <Typography variant="h5" color="text.secondary" paragraph sx={{ mb: 4, maxWidth: '600px' }}>
                            Meet the AI agent that attends meetings, takes notes, prototypes software,
                            and analyzes your business—fully automated, 24/7.
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 2 }}>
                            <Button variant="contained" color="primary" endIcon={<ArrowForwardIcon />}>
                                Get Started
                            </Button>
                            <Button variant="outlined" color="secondary">
                                View Demo
                            </Button>
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default Hero;
