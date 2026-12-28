import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Grid, Box, Button, Typography, Paper, Chip, Stack } from '@mui/material';
import {
    ArrowForward,
    CheckCircleOutline,
    AdminPanelSettingsOutlined,
    CoPresentOutlined,
    SchoolOutlined,
    AutoAwesomeOutlined,
    BarChartOutlined,
    CalendarMonthOutlined,
    NotificationsActiveOutlined,
    BoltOutlined,
} from '@mui/icons-material';
import EduFlowLogo from '../components/EduFlowLogo';

const Homepage = () => {
    return (
        <Box
            sx={{
                backgroundColor: '#0b1120',
                minHeight: '100vh',
                color: '#f8fafc',
                position: 'relative',
                overflowX: 'hidden',
            }}
        >
            {/* Subtle Ambient Radial Glow */}
            <Box
                sx={{
                    position: 'absolute',
                    top: -180,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '900px',
                    height: '520px',
                    background: 'radial-gradient(ellipse at center, rgba(99, 102, 241, 0.18) 0%, rgba(59, 130, 246, 0.06) 45%, transparent 75%)',
                    pointerEvents: 'none',
                    zIndex: 0,
                }}
            />

            {/* Top Navigation */}
            <Box sx={{ position: 'relative', zIndex: 1, borderBottom: '1px solid rgba(148, 163, 184, 0.12)' }}>
                <Container maxWidth="lg">
                    <Box
                        sx={{
                            py: 2.25,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 2,
                        }}
                    >
                        <EduFlowLogo size="medium" color="light" />
                        <Box sx={{ display: 'flex', gap: { xs: 1, sm: 1.5 }, alignItems: 'center' }}>
                            <Button
                                component={Link}
                                to="/chooseasguest"
                                variant="text"
                                startIcon={<BoltOutlined sx={{ fontSize: 18 }} />}
                                sx={{
                                    color: '#cbd5e1',
                                    fontWeight: 600,
                                    display: { xs: 'none', sm: 'inline-flex' },
                                    '&:hover': { color: '#ffffff', backgroundColor: 'rgba(255,255,255,0.06)' },
                                }}
                            >
                                Guest Demo
                            </Button>
                            <Button
                                component={Link}
                                to="/choose"
                                variant="contained"
                                sx={{
                                    backgroundColor: '#4f46e5',
                                    borderRadius: '10px',
                                    fontWeight: 600,
                                    px: { xs: 2, sm: 3 },
                                    py: 1,
                                    '&:hover': { backgroundColor: '#4338ca' },
                                }}
                            >
                                Sign In
                            </Button>
                            <Button
                                component={Link}
                                to="/StudentSignup"
                                variant="outlined"
                                sx={{ borderRadius: '10px', fontWeight: 600, px: { xs: 1.25, sm: 2 }, py: 1 }}
                            >
                                Sign Up
                            </Button>
                        </Box>
                    </Box>
                </Container>
            </Box>

            {/* Hero Section */}
            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, pt: { xs: 6, md: 9 }, pb: { xs: 8, md: 12 } }}>
                <Grid container spacing={{ xs: 5, md: 6 }} alignItems="center">
                    <Grid item xs={12} md={6}>
                        <Stack spacing={3}>
                            <Box>
                                <Chip
                                    icon={<AutoAwesomeOutlined sx={{ color: '#a5b4fc !important', fontSize: 16 }} />}
                                    label="EduFlow — Smart School Operating System"
                                    sx={{
                                        backgroundColor: 'rgba(99, 102, 241, 0.14)',
                                        color: '#c7d2fe',
                                        border: '1px solid rgba(129, 140, 248, 0.28)',
                                        fontWeight: 600,
                                        fontSize: '0.8rem',
                                        px: 0.5,
                                    }}
                                />
                            </Box>

                            <Typography
                                variant="h1"
                                sx={{
                                    fontSize: { xs: '2.35rem', sm: '3.25rem', md: '3.75rem' },
                                    fontWeight: 800,
                                    lineHeight: 1.08,
                                    letterSpacing: '-0.035em',
                                    color: '#ffffff',
                                }}
                            >
                                Modern academic operations,{' '}
                                <Box
                                    component="span"
                                    sx={{
                                        background: 'linear-gradient(135deg, #a5b4fc 0%, #60a5fa 100%)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                    }}
                                >
                                    built for clarity.
                                </Box>
                            </Typography>

                            <Typography variant="body1" sx={{ color: '#94a3b8', fontSize: '1.05rem', maxWidth: 520, lineHeight: 1.7 }}>
                                Unify administrators, faculty, and students in a structured workspace. Manage classes, track daily attendance, publish exam marks, and coordinate schedules effortlessly.
                            </Typography>

                            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1.75, pt: 0.5 }}>
                                <Button
                                    component={Link}
                                    to="/choose"
                                    variant="contained"
                                    size="large"
                                    endIcon={<ArrowForward />}
                                    sx={{
                                        backgroundColor: '#4f46e5',
                                        py: 1.5,
                                        px: 3.5,
                                        fontSize: '0.95rem',
                                        fontWeight: 600,
                                        borderRadius: '11px',
                                        boxShadow: '0 8px 24px -4px rgba(79, 70, 229, 0.45)',
                                        '&:hover': { backgroundColor: '#4338ca' },
                                    }}
                                >
                                    Access Portal
                                </Button>
                                <Button
                                    component={Link}
                                    to="/chooseasguest"
                                    variant="outlined"
                                    size="large"
                                    startIcon={<BoltOutlined />}
                                    sx={{
                                        borderColor: 'rgba(148, 163, 184, 0.25)',
                                        color: '#e2e8f0',
                                        py: 1.5,
                                        px: 3,
                                        fontSize: '0.95rem',
                                        fontWeight: 600,
                                        borderRadius: '11px',
                                        '&:hover': {
                                            borderColor: '#818cf8',
                                            backgroundColor: 'rgba(99, 102, 241, 0.08)',
                                        },
                                    }}
                                >
                                    Launch Guest Demo
                                </Button>
                            </Box>

                            {process.env.NODE_ENV !== 'production' && (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Typography variant="body2" sx={{ color: '#64748b' }}>
                                    Setting up a new school?
                                </Typography>
                                <Typography
                                    component={Link}
                                    to="/Adminregister"
                                    variant="body2"
                                    sx={{
                                        color: '#a5b4fc',
                                        fontWeight: 600,
                                        '&:hover': { textDecoration: 'underline' },
                                    }}
                                >
                                    Create an Administrator account
                                </Typography>
                            </Box>
                            )}

                            <Box sx={{ display: 'flex', gap: 3, pt: 1, flexWrap: 'wrap' }}>
                                {[
                                    'Role-Based Portals',
                                    'Attendance & Gradebooks',
                                    'Timetable & AI Assistant',
                                ].map((item) => (
                                    <Box key={item} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                                        <CheckCircleOutline sx={{ color: '#10b981', fontSize: 18 }} />
                                        <Typography variant="body2" sx={{ color: '#cbd5e1', fontWeight: 500, fontSize: '0.85rem' }}>
                                            {item}
                                        </Typography>
                                    </Box>
                                ))}
                            </Box>
                        </Stack>
                    </Grid>

                    {/* Product Preview Card */}
                    <Grid item xs={12} md={6}>
                        <Paper
                            elevation={0}
                            sx={{
                                backgroundColor: '#111827',
                                border: '1px solid rgba(148, 163, 184, 0.16)',
                                borderRadius: '20px',
                                p: { xs: 2.5, sm: 3.5 },
                                boxShadow: '0 24px 48px -12px rgba(0, 0, 0, 0.55)',
                            }}
                        >
                            {/* Window Chrome */}
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, pb: 2, borderBottom: '1px solid rgba(148, 163, 184, 0.12)' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#475569' }} />
                                    <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#475569' }} />
                                    <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#475569' }} />
                                </Box>
                                <Chip
                                    label="Unified SaaS Workspace"
                                    size="small"
                                    sx={{
                                        height: 22,
                                        fontSize: '0.7rem',
                                        backgroundColor: 'rgba(99, 102, 241, 0.14)',
                                        color: '#a5b4fc',
                                    }}
                                />
                            </Box>

                            <Grid container spacing={2}>
                                {[
                                    {
                                        title: 'Admin Control',
                                        desc: 'Classes, subjects, faculty & institutional notices',
                                        icon: <AdminPanelSettingsOutlined sx={{ color: '#818cf8' }} />,
                                        bg: 'rgba(99, 102, 241, 0.12)',
                                    },
                                    {
                                        title: 'Faculty Workspace',
                                        desc: 'Attendance tracking, exam grading & class roster',
                                        icon: <CoPresentOutlined sx={{ color: '#60a5fa' }} />,
                                        bg: 'rgba(59, 130, 246, 0.12)',
                                    },
                                    {
                                        title: 'Student Portal',
                                        desc: 'Live performance charts, attendance & timetable',
                                        icon: <SchoolOutlined sx={{ color: '#34d399' }} />,
                                        bg: 'rgba(16, 185, 129, 0.12)',
                                    },
                                    {
                                        title: 'Analytics & Reports',
                                        desc: 'PDF/Excel exports, notices & AI copilot',
                                        icon: <BarChartOutlined sx={{ color: '#c084fc' }} />,
                                        bg: 'rgba(192, 132, 252, 0.12)',
                                    },
                                ].map((card) => (
                                    <Grid item xs={12} sm={6} key={card.title}>
                                        <Paper
                                            elevation={0}
                                            sx={{
                                                p: 2.25,
                                                height: '100%',
                                                backgroundColor: '#0b1120',
                                                border: '1px solid rgba(148, 163, 184, 0.12)',
                                                borderRadius: '14px',
                                                transition: 'border-color 0.2s ease',
                                                '&:hover': {
                                                    borderColor: 'rgba(129, 140, 248, 0.45)',
                                                },
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    width: 40,
                                                    height: 40,
                                                    borderRadius: '10px',
                                                    backgroundColor: card.bg,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    mb: 1.5,
                                                }}
                                            >
                                                {card.icon}
                                            </Box>
                                            <Typography variant="subtitle2" sx={{ color: '#ffffff', fontWeight: 700, mb: 0.5 }}>
                                                {card.title}
                                            </Typography>
                                            <Typography variant="caption" sx={{ color: '#94a3b8', lineHeight: 1.5, display: 'block' }}>
                                                {card.desc}
                                            </Typography>
                                        </Paper>
                                    </Grid>
                                ))}
                            </Grid>

                            <Paper
                                elevation={0}
                                sx={{
                                    mt: 2,
                                    p: 2,
                                    backgroundColor: 'rgba(99, 102, 241, 0.08)',
                                    border: '1px solid rgba(99, 102, 241, 0.22)',
                                    borderRadius: '14px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: 2,
                                    flexWrap: 'wrap',
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                    <CalendarMonthOutlined sx={{ color: '#818cf8' }} />
                                    <Box>
                                        <Typography variant="subtitle2" sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.85rem' }}>
                                            Timetable & Live Notifications
                                        </Typography>
                                        <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                                            Synchronized weekly routines and instant campus alerts
                                        </Typography>
                                    </Box>
                                </Box>
                                <NotificationsActiveOutlined sx={{ color: '#60a5fa', fontSize: 20 }} />
                            </Paper>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default Homepage;
