import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Grid, Box, Button, Typography, Paper, Chip } from '@mui/material';
import { ArrowForward, CheckCircle, Shield, School, Groups, AutoAwesome } from '@mui/icons-material';
import EduFlowLogo from '../components/EduFlowLogo';

const Homepage = () => {
    return (
        <Box sx={{ backgroundColor: '#0f172a', minHeight: '100vh', color: '#ffffff', overflow: 'hidden' }}>
            {/* Top Navigation */}
            <Container maxWidth="lg">
                <Box
                    sx={{
                        py: 3,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                >
                    <EduFlowLogo size="medium" color="light" />
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                        <Button
                            component={Link}
                            to="/chooseasguest"
                            variant="text"
                            sx={{ color: '#94a3b8', '&:hover': { color: '#ffffff' } }}
                        >
                            Guest Demo
                        </Button>
                        <Button
                            component={Link}
                            to="/choose"
                            variant="contained"
                            sx={{
                                background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                                borderRadius: '10px',
                                fontWeight: 700,
                                px: 3,
                                py: 1,
                            }}
                        >
                            Sign In
                        </Button>
                    </Box>
                </Box>
            </Container>

            {/* Hero Section */}
            <Container maxWidth="lg" sx={{ pt: { xs: 6, md: 10 }, pb: { xs: 8, md: 12 } }}>
                <Grid container spacing={6} alignItems="center">
                    <Grid item xs={12} md={6}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                            <Box>
                                <Chip
                                    icon={<AutoAwesome sx={{ color: '#818cf8 !important', fontSize: 16 }} />}
                                    label="EduFlow v2.0 — Next-Gen School SaaS"
                                    sx={{
                                        backgroundColor: 'rgba(99, 102, 241, 0.15)',
                                        color: '#818cf8',
                                        border: '1px solid rgba(99, 102, 241, 0.3)',
                                        fontWeight: 600,
                                        fontSize: '0.825rem',
                                        py: 0.5,
                                    }}
                                />
                            </Box>
                            <Typography
                                variant="h1"
                                sx={{
                                    fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem' },
                                    fontWeight: 800,
                                    lineHeight: 1.1,
                                    letterSpacing: '-0.03em',
                                }}
                            >
                                Smart School <br />
                                Management, <br />
                                <span style={{ background: 'linear-gradient(135deg, #818cf8 0%, #c084fc 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                    Streamlined.
                                </span>
                            </Typography>

                            <Typography variant="body1" sx={{ color: '#94a3b8', fontSize: '1.1rem', maxWidth: 520, lineHeight: 1.7 }}>
                                Seamlessly connect Administrators, Teachers, and Students in one unified modern workspace. Track attendance, manage classes, publish exam results, and elevate institutional productivity.
                            </Typography>

                            {/* Action Buttons */}
                            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, mt: 1 }}>
                                <Button
                                    component={Link}
                                    to="/choose"
                                    variant="contained"
                                    size="large"
                                    endIcon={<ArrowForward />}
                                    sx={{
                                        background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                                        py: 1.8,
                                        px: 4,
                                        fontSize: '1rem',
                                        fontWeight: 700,
                                        borderRadius: '12px',
                                        boxShadow: '0 10px 25px -5px rgba(99, 102, 241, 0.4)',
                                    }}
                                >
                                    Access Portal
                                </Button>
                                <Button
                                    component={Link}
                                    to="/Adminregister"
                                    variant="outlined"
                                    size="large"
                                    sx={{
                                        borderColor: 'rgba(255, 255, 255, 0.2)',
                                        color: '#ffffff',
                                        py: 1.8,
                                        px: 4,
                                        fontSize: '1rem',
                                        fontWeight: 600,
                                        borderRadius: '12px',
                                        '&:hover': {
                                            borderColor: '#818cf8',
                                            backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                        },
                                    }}
                                >
                                    Register School Admin
                                </Button>
                            </Box>

                            {/* Key Highlights */}
                            <Box sx={{ display: 'flex', gap: 3, mt: 2, flexWrap: 'wrap' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <CheckCircle sx={{ color: '#10b981', fontSize: 18 }} />
                                    <Typography variant="body2" sx={{ color: '#cbd5e1', fontWeight: 500 }}>Multi-Role Dashboards</Typography>
                                </Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <CheckCircle sx={{ color: '#10b981', fontSize: 18 }} />
                                    <Typography variant="body2" sx={{ color: '#cbd5e1', fontWeight: 500 }}>Real-time Attendance</Typography>
                                </Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <CheckCircle sx={{ color: '#10b981', fontSize: 18 }} />
                                    <Typography variant="body2" sx={{ color: '#cbd5e1', fontWeight: 500 }}>Exam Analytics</Typography>
                                </Box>
                            </Box>
                        </Box>
                    </Grid>

                    {/* Visual Card Showcase */}
                    <Grid item xs={12} md={6}>
                        <Box sx={{ position: 'relative' }}>
                            {/* Decorative background glow */}
                            <Box
                                sx={{
                                    position: 'absolute',
                                    top: '-10%',
                                    right: '-10%',
                                    width: '120%',
                                    height: '120%',
                                    background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, rgba(15,23,42,0) 70%)',
                                    zIndex: 0,
                                }}
                            />

                            <Paper
                                elevation={0}
                                sx={{
                                    position: 'relative',
                                    zIndex: 1,
                                    backgroundColor: '#1e293b',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    borderRadius: '24px',
                                    p: 4,
                                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                        <Box sx={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#ef4444' }} />
                                        <Box sx={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#f59e0b' }} />
                                        <Box sx={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#10b981' }} />
                                    </Box>
                                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600 }}>EduFlow Control Center</Typography>
                                </Box>

                                {/* Feature Cards Grid */}
                                <Grid container spacing={2}>
                                    <Grid item xs={6}>
                                        <Paper sx={{ p: 2.5, backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px' }}>
                                            <Shield sx={{ color: '#818cf8', mb: 1 }} />
                                            <Typography variant="subtitle2" sx={{ color: '#ffffff', fontWeight: 700 }}>Admin Portal</Typography>
                                            <Typography variant="caption" sx={{ color: '#94a3b8' }}>Full school oversight & user management</Typography>
                                        </Paper>
                                    </Grid>

                                    <Grid item xs={6}>
                                        <Paper sx={{ p: 2.5, backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px' }}>
                                            <School sx={{ color: '#38bdf8', mb: 1 }} />
                                            <Typography variant="subtitle2" sx={{ color: '#ffffff', fontWeight: 700 }}>Teacher Portal</Typography>
                                            <Typography variant="caption" sx={{ color: '#94a3b8' }}>Class attendance & grade submission</Typography>
                                        </Paper>
                                    </Grid>

                                    <Grid item xs={12}>
                                        <Paper sx={{ p: 2.5, backgroundColor: '#0f172a', border: '1px solid rgba(99,102,241,0.2)', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: 2 }}>
                                            <Groups sx={{ color: '#c084fc', fontSize: 32 }} />
                                            <Box>
                                                <Typography variant="subtitle2" sx={{ color: '#ffffff', fontWeight: 700 }}>Student Portal & Performance</Typography>
                                                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Personalized student dashboards & attendance progress charts</Typography>
                                            </Box>
                                        </Paper>
                                    </Grid>
                                </Grid>
                            </Paper>
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default Homepage;
