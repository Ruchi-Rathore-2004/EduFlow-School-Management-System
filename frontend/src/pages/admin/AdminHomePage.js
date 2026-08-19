import { Container, Grid, Paper, Box, Typography, Button, Chip } from '@mui/material';
import SeeNotice from '../../components/SeeNotice';
import CountUp from 'react-countup';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { getAllSclasses } from '../../redux/sclassRelated/sclassHandle';
import { getAllStudents } from '../../redux/studentRelated/studentHandle';
import { getAllTeachers } from '../../redux/teacherRelated/teacherHandle';
import { People, Class, SupervisorAccount, AttachMoney, Add, Announcement } from '@mui/icons-material';
import { Link } from 'react-router-dom';

const AdminHomePage = () => {
    const dispatch = useDispatch();
    const { studentsList } = useSelector((state) => state.student);
    const { sclassesList } = useSelector((state) => state.sclass);
    const { teachersList } = useSelector((state) => state.teacher);
    const { currentUser } = useSelector(state => state.user);

    const adminID = currentUser?._id;

    useEffect(() => {
        if (adminID) {
            dispatch(getAllStudents(adminID));
            dispatch(getAllSclasses(adminID, "Sclass"));
            dispatch(getAllTeachers(adminID));
        }
    }, [adminID, dispatch]);

    const numberOfStudents = studentsList ? studentsList.length : 0;
    const numberOfClasses = sclassesList ? sclassesList.length : 0;
    const numberOfTeachers = teachersList ? teachersList.length : 0;

    const statCards = [
        {
            title: "Total Students",
            count: numberOfStudents,
            icon: <People sx={{ fontSize: 28, color: '#4f46e5' }} />,
            bg: 'linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(99, 102, 241, 0.05) 100%)',
            borderColor: '#6366f1',
            prefix: '',
        },
        {
            title: "Total Classes",
            count: numberOfClasses,
            icon: <Class sx={{ fontSize: 28, color: '#0284c7' }} />,
            bg: 'linear-gradient(135deg, rgba(2, 132, 199, 0.1) 0%, rgba(56, 189, 248, 0.05) 100%)',
            borderColor: '#38bdf8',
            prefix: '',
        },
        {
            title: "Total Teachers",
            count: numberOfTeachers,
            icon: <SupervisorAccount sx={{ fontSize: 28, color: '#059669' }} />,
            bg: 'linear-gradient(135deg, rgba(5, 150, 105, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%)',
            borderColor: '#10b981',
            prefix: '',
        },
        {
            title: "Fees Collection",
            count: 23000,
            icon: <AttachMoney sx={{ fontSize: 28, color: '#d97706' }} />,
            bg: 'linear-gradient(135deg, rgba(217, 119, 6, 0.1) 0%, rgba(245, 158, 11, 0.05) 100%)',
            borderColor: '#f59e0b',
            prefix: '$',
        },
    ];

    return (
        <Container maxWidth="xl" sx={{ mt: 1, mb: 4 }}>
            {/* Header Banner */}
            <Paper
                elevation={0}
                sx={{
                    p: { xs: 3, sm: 4 },
                    mb: 4,
                    borderRadius: '20px',
                    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
                    color: '#ffffff',
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    alignItems: { xs: 'flex-start', md: 'center' },
                    justifyContent: 'space-between',
                    gap: 3,
                }}
            >
                <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                        <Typography variant="h4" sx={{ fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em' }}>
                            Welcome back, {currentUser?.name || 'Administrator'} 👋
                        </Typography>
                        <Chip
                            label={currentUser?.schoolName || "EduFlow Academy"}
                            sx={{
                                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                                color: '#818cf8',
                                fontWeight: 700,
                                fontSize: '0.75rem',
                                border: '1px solid rgba(99, 102, 241, 0.3)',
                            }}
                        />
                    </Box>
                    <Typography variant="body2" sx={{ color: '#94a3b8' }}>
                        Here is a summary of your institution's performance and recent activities today.
                    </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                    <Button
                        component={Link}
                        to="/Admin/addclass"
                        variant="contained"
                        startIcon={<Add />}
                        size="small"
                        sx={{
                            background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                            fontWeight: 700,
                            borderRadius: '10px',
                            py: 1,
                            px: 2.5,
                        }}
                    >
                        Add Class
                    </Button>
                    <Button
                        component={Link}
                        to="/Admin/addstudents"
                        variant="outlined"
                        startIcon={<Add />}
                        size="small"
                        sx={{
                            borderColor: 'rgba(255, 255, 255, 0.2)',
                            color: '#ffffff',
                            fontWeight: 600,
                            borderRadius: '10px',
                            py: 1,
                            px: 2.5,
                            '&:hover': { borderColor: '#818cf8', backgroundColor: 'rgba(255, 255, 255, 0.05)' },
                        }}
                    >
                        Add Student
                    </Button>
                </Box>
            </Paper>

            {/* Stat Cards Grid */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                {statCards.map((card, idx) => (
                    <Grid item xs={12} sm={6} md={3} key={idx}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 3,
                                borderRadius: '16px',
                                border: '1px solid #e2e8f0',
                                backgroundColor: '#ffffff',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                transition: 'all 0.2s ease',
                                '&:hover': {
                                    boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.08)',
                                    borderColor: card.borderColor,
                                },
                            }}
                        >
                            <Box>
                                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    {card.title}
                                </Typography>
                                <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a', mt: 0.5 }}>
                                    <CountUp start={0} end={card.count} duration={2} prefix={card.prefix} separator="," />
                                </Typography>
                            </Box>
                            <Box
                                sx={{
                                    width: 52,
                                    height: 52,
                                    borderRadius: '14px',
                                    background: card.bg,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                {card.icon}
                            </Box>
                        </Paper>
                    </Grid>
                ))}
            </Grid>

            {/* Notice Board */}
            <Grid container spacing={3}>
                <Grid item xs={12}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            borderRadius: '16px',
                            border: '1px solid #e2e8f0',
                            backgroundColor: '#ffffff',
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <Announcement sx={{ color: '#4f46e5' }} />
                                <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a' }}>
                                    Institutional Notice Board
                                </Typography>
                            </Box>
                            <Button
                                component={Link}
                                to="/Admin/addnotice"
                                variant="outlined"
                                size="small"
                                startIcon={<Add />}
                                sx={{ borderRadius: '8px' }}
                            >
                                Post Notice
                            </Button>
                        </Box>
                        <SeeNotice />
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
};

export default AdminHomePage;