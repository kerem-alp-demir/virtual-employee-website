import React from 'react';
import { AppBar, Toolbar, Typography, Container, Button } from '@mui/material';
import SmartToyIcon from '@mui/icons-material/SmartToy';

const Header = () => {
    return (
        <AppBar position="static" color="transparent" elevation={0} sx={{ pt: 1 }}>
            <Container maxWidth="lg">
                <Toolbar disableGutters>
                    <SmartToyIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1, color: 'secondary.main' }} />
                    <Typography
                        variant="h6"
                        noWrap
                        component="a"
                        href="/"
                        sx={{
                            mr: 2,
                            display: { xs: 'none', md: 'flex' },
                            fontFamily: 'monospace',
                            fontWeight: 700,
                            letterSpacing: '.1rem',
                            color: 'inherit',
                            textDecoration: 'none',
                            flexGrow: 1
                        }}
                    >
                        CEM AI
                    </Typography>

                    {/* Mobile view simplified */}
                    <Typography
                        variant="h5"
                        noWrap
                        component="a"
                        href=""
                        sx={{
                            mr: 2,
                            display: { xs: 'flex', md: 'none' },
                            flexGrow: 1,
                            fontFamily: 'monospace',
                            fontWeight: 700,
                            letterSpacing: '.1rem',
                            color: 'inherit',
                            textDecoration: 'none',
                        }}
                    >
                        CEM AI
                    </Typography>


                    <Button color="inherit">Login</Button>
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default Header;
