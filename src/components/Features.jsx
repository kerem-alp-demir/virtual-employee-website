import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent } from '@mui/material';
import MicIcon from '@mui/icons-material/Mic';
import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import EmailIcon from '@mui/icons-material/Email';
import InsightsIcon from '@mui/icons-material/Insights';
import GroupWorkIcon from '@mui/icons-material/GroupWork';

const featureList = [
    {
        title: "Meeting Assistant",
        description: "Attends meetings, takes detailed notes, and captures actionable items automatically.",
        icon: <MicIcon fontSize="large" color="secondary" />
    },
    {
        title: "Software Prototyping",
        description: "Generates functional software prototypes based on meeting discussions and requirements.",
        icon: <CodeIcon fontSize="large" color="secondary" />
    },
    {
        title: "SQL Memory",
        description: "Retains long-term context and history in a structured SQL database for precise recall.",
        icon: <StorageIcon fontSize="large" color="secondary" />
    },
    {
        title: "Smart Analytics",
        description: "Analyzes company data to provide suggestions for success and optimization.",
        icon: <InsightsIcon fontSize="large" color="secondary" />
    },
    {
        title: "Communication",
        description: "Manages email, reads customer messages, and handles reviews autonomously.",
        icon: <EmailIcon fontSize="large" color="secondary" />
    },
    {
        title: "Agent Orchestration",
        description: "Collaborates with and delegates tasks to other AI agents to scale productivity.",
        icon: <GroupWorkIcon fontSize="large" color="secondary" />
    }
];

const Features = () => {
    return (
        <Box sx={{ py: 10, bgcolor: 'background.paper' }}>
            <Container maxWidth="lg">
                <Typography variant="h2" align="center" gutterBottom sx={{ mb: 6 }}>
                    Capabilities
                </Typography>
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                        gap: 3
                    }}
                >
                    {featureList.map((feature, index) => (
                        <Card
                            key={index}
                            sx={{
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                textAlign: 'center',
                                p: 2,
                                bgcolor: '#ffffff', // White background
                                color: '#000000',   // Dark text
                                transition: 'transform 0.3s',
                                '&:hover': {
                                    transform: 'translateY(-5px)',
                                    boxShadow: '0 5px 15px rgba(255, 255, 255, 0.4)'
                                }
                            }}
                        >
                            <Box sx={{ mb: 1.5, p: 1, borderRadius: '50%', bgcolor: 'rgba(25, 0, 48, 0.1)' }}>
                                {React.cloneElement(feature.icon, { color: "primary", fontSize: "medium" })}
                            </Box>
                            <CardContent sx={{ p: 1, '&:last-child': { pb: 1 } }}>
                                <Typography variant="h6" component="div" gutterBottom sx={{ fontSize: '1rem', fontWeight: 'bold', color: '#000' }}>
                                    {feature.title}
                                </Typography>
                                <Typography variant="body2" sx={{ fontSize: '0.875rem', color: 'rgba(0,0,0,0.7)' }}>
                                    {feature.description}
                                </Typography>
                            </CardContent>
                        </Card>
                    ))}
                </Box>
            </Container>
        </Box>
    );
};

export default Features;
