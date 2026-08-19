import { Container, Grid, Paper, Box, Typography, Chip, Button } from '@mui/material';
import SeeNotice from '../../components/SeeNotice';
import CountUp from 'react-countup';
import { getClassStudents, getSubjectDetails } from '../../redux/sclassRelated/sclassHandle';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { Groups, MenuBook, AssignmentTurnedIn, AccessTime, Announcement, ArrowForward } from '@mui/icons-material';
import { Link } from 'react-router-dom';

const TeacherHomePage = () => {
    const dispatch = useDispatch();

    const { currentUser } = useSelector((state) => state.user);
    const { subjectDetails, sclassStudents } = useSelector((state) => state.sclass);

    const classID = currentUser?.teachSclass?._id;
    const subjectID = currentUser?.teachSubject?._id;

    useEffect(() => {
        if (subjectID) {
            dispatch(getSubjectDetails(subjectID, "Subject"));
        }
        if (classID) {
            dispatch(getClassStudents(classID));
        }
    }, [dispatch, subjectID, classID]);

    const numberOfStudents = sclassStudents ? sclassStudents.length : 0;
    const numberOfSessions = subjectDetails ? subjectDetails.sessions : 0;

    const statCards = [
        {
            title: "Class Students",
            count: numberOfStudents,
            icon: <Groups sx={{ fontSize: 28, color: '#4f46e5' }} />,
            bg: 'linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(99, 102, 241, 0.05) 100%)',
            borderColor: '#6366f1',
        },
        {
            title: "Total Lessons",
            count: numberOfSessions || 0,
            icon: <MenuBook sx={{ fontSize: 28, color: '#0284c7' }} />,
            bg: 'linear-gradient(135deg, rgba(2, 132, 199, 0.1) 0%, rgba(56, 189, 248, 0.05) 100%)',
            borderColor: '#38bdf8',
        },
        {
            title: "Tests Taken",
            count: 24,
            icon: <AssignmentTurnedIn sx={{ fontSize: 28, color: '#059669' }} />,
            bg: 'linear-gradient(135deg, rgba(5, 150, 105, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%)',
            borderColor: '#10b981',
        },
        {
            title: "Total Hours",
            count: 30,
            icon: <AccessTime sx={{ fontSize: 28, color: '#d97706' }} />,
            bg: 'linear-gradient(135deg, rgba(217, 119, 6, 0.1) 0%, rgba(245, 158, 11, 0.05) 100%)',
            borderColor: '#f59e0b',
            suffix: ' hrs',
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
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1, flexWrap: 'wrap' }}>
                        <Typography variant="h4" sx={{ fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em' }}>
                            Welcome, Professor {currentUser?.name || 'Faculty'} 👨‍🏫
                        </Typography>
                        <Chip
                            label={`Class: ${currentUser?.teachSclass?.sclassName || 'Unassigned'}`}
                            sx={{
                                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                                color: '#818cf8',
                                fontWeight: 700,
                                border: '1px solid rgba(99, 102, 241, 0.3)',
                            }}
                        />
                        <Chip
                            label={`Subject: ${currentUser?.teachSubject?.subName || 'Unassigned'}`}
                            sx={{
                                backgroundColor: 'rgba(56, 189, 248, 0.2)',
                                color: '#38bdf8',
                                fontWeight: 700,
                                border: '1px solid rgba(56, 189, 248, 0.3)',
                            }}
                        />
                    </Box>
                    <Typography variant="body2" sx={{ color: '#94a3b8' }}>
                        Manage class attendance, enter exam scores, and view student progress.
                    </Typography>
                </Box>

                <Button
                    component={Link}
                    to="/Teacher/class"
                    variant="contained"
                    endIcon={<ArrowForward />}
                    sx={{
                        background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                        fontWeight: 700,
                        borderRadius: '10px',
                        py: 1.2,
                        px: 3,
                        boxShadow: '0 4px 14px rgba(99, 102, 241, 0.35)',
                    }}
                >
                    View Class Roster
                </Button>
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
                                    <CountUp start={0} end={card.count} duration={2} suffix={card.suffix || ''} />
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
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                            <Announcement sx={{ color: '#4f46e5' }} />
                            <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a' }}>
                                Institutional Notice Board
                            </Typography>
                        </Box>
                        <SeeNotice />
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
};

export default TeacherHomePage;