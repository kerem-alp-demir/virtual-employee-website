import React from 'react';
import { Box, Container, Typography, Grid, Paper } from '@mui/material';

const Architecture = () => {
    return (
        <Box sx={{ py: 10 }}>
            <Container maxWidth="lg">
                <Grid container spacing={6} alignItems="center">
                    <Grid item xs={12} md={6}>
                        <Typography variant="h2" gutterBottom>
                            Built for Enterprise Integration
                        </Typography>
                        <Typography variant="body1" paragraph color="text.secondary">
                            Our virtual employee isn't just a chatbot. It connects directly to your existing infrastructure.
                        </Typography>
                        <Box component="ul" sx={{ pl: 2, color: 'text.secondary' }}>
                            <Typography component="li" paragraph>
                                <strong>Custom System Support:</strong> APIs to interface with your proprietary tools.
                            </Typography>
                            <Typography component="li" paragraph>
                                <strong>Secure SQL Memory:</strong> Structured data retention for auditability and complex context.
                            </Typography>
                            <Typography component="li" paragraph>
                                <strong>Cross-Platform Presense:</strong> Active on Email, Calendar, Slack, and Zoom.
                            </Typography>
                        </Box>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Paper
                            sx={{
                                p: 4,
                                bgcolor: '#2a0050',
                                border: '1px solid rgba(188, 94, 255, 0.3)',
                                position: 'relative'
                            }}
                        >
                            <Box sx={{ fontFamily: 'monospace', color: '#00e5ff' }}>
                                <div>{`{`}</div>
                                <div style={{ paddingLeft: '20px' }}>{`"employee_id": "VE-9000",`}</div>
                                <div style={{ paddingLeft: '20px' }}>{`"status": "active",`}</div>
                                <div style={{ paddingLeft: '20px' }}>{`"capabilities": [`}</div>
                                <div style={{ paddingLeft: '40px' }}>{`"meeting_attendance",`}</div>
                                <div style={{ paddingLeft: '40px' }}>{`"data_analysis",`}</div>
                                <div style={{ paddingLeft: '40px' }}>{`"system_orchestration"`}</div>
                                <div style={{ paddingLeft: '20px' }}>{`],`}</div>
                                <div style={{ paddingLeft: '20px' }}>{`"memory": "sql_integration_v2"`}</div>
                                <div>{`}`}</div>
                            </Box>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default Architecture;
