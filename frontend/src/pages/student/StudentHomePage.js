import React, { useEffect, useState } from 'react';
import { Container, Grid, Paper, Typography, Box, Chip, Button } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { calculateOverallAttendancePercentage } from '../../components/attendanceCalculator';
import CustomPieChart from '../../components/CustomPieChart';
import { getUserDetails } from '../../redux/userRelated/userHandle';
import SeeNotice from '../../components/SeeNotice';
import CountUp from 'react-countup';
import { getSubjectList } from '../../redux/sclassRelated/sclassHandle';
import { MenuBook, AssignmentTurnedIn, PieChart, Announcement, ArrowForward } from '@mui/icons-material';
import { Link } from 'react-router-dom';

const StudentHomePage = () => {
    const dispatch = useDispatch();

    const { userDetails, currentUser, loading, response } = useSelector((state) => state.user);
    const { subjectsList } = useSelector((state) => state.sclass);

    const [subjectAttendance, setSubjectAttendance] = useState([]);

    const classID = currentUser?.sclassName?._id;

    useEffect(() => {
        if (currentUser?._id) {
            dispatch(getUserDetails(currentUser._id, "Student"));
        }
        if (classID) {
            dispatch(getSubjectList(classID, "ClassSubjects"));
        }
    }, [dispatch, currentUser?._id, classID]);

    const numberOfSubjects = subjectsList ? subjectsList.length : 0;

    useEffect(() => {
        if (userDetails) {
            setSubjectAttendance(userDetails.attendance || []);
        }
    }, [userDetails]);

    const overallAttendancePercentage = calculateOverallAttendancePercentage(subjectAttendance);
    const overallAbsentPercentage = 100 - overallAttendancePercentage;

    const chartData = [
        { name: 'Present', value: overallAttendancePercentage },
        { name: 'Absent', value: overallAbsentPercentage }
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
                            Welcome back, {currentUser?.name || 'Student'} 🎓
                        </Typography>
                        <Chip
                            label={`Roll No: ${currentUser?.rollNum || 'N/A'}`}
                            sx={{
                                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                                color: '#818cf8',
                                fontWeight: 700,
                                border: '1px solid rgba(99, 102, 241, 0.3)',
                            }}
                        />
                        <Chip
                            label={`Class: ${currentUser?.sclassName?.sclassName || 'N/A'}`}
                            sx={{
                                backgroundColor: 'rgba(56, 189, 248, 0.2)',
                                color: '#38bdf8',
                                fontWeight: 700,
                                border: '1px solid rgba(56, 189, 248, 0.3)',
                            }}
                        />
                    </Box>
                    <Typography variant="body2" sx={{ color: '#94a3b8' }}>
                        Track your academic progress, attendance percentage, and class announcements in real time.
                    </Typography>
                </Box>

                <Button
                    component={Link}
                    to="/Student/subjects"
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
                    View My Subjects
                </Button>
            </Paper>

            {/* Stat Cards & Attendance Gauge */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6} md={4}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            height: '100%',
                            borderRadius: '16px',
                            border: '1px solid #e2e8f0',
                            backgroundColor: '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                        }}
                    >
                        <Box>
                            <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                Enrolled Subjects
                            </Typography>
                            <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a', mt: 0.5 }}>
                                <CountUp start={0} end={numberOfSubjects} duration={2} />
                            </Typography>
                        </Box>
                        <Box
                            sx={{
                                width: 56,
                                height: 56,
                                borderRadius: '14px',
                                background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(99, 102, 241, 0.05) 100%)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <MenuBook sx={{ fontSize: 30, color: '#4f46e5' }} />
                        </Box>
                    </Paper>
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            height: '100%',
                            borderRadius: '16px',
                            border: '1px solid #e2e8f0',
                            backgroundColor: '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                        }}
                    >
                        <Box>
                            <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                Assignments Completed
                            </Typography>
                            <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a', mt: 0.5 }}>
                                <CountUp start={0} end={15} duration={2} />
                            </Typography>
                        </Box>
                        <Box
                            sx={{
                                width: 56,
                                height: 56,
                                borderRadius: '14px',
                                background: 'linear-gradient(135deg, rgba(2, 132, 199, 0.1) 0%, rgba(56, 189, 248, 0.05) 100%)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <AssignmentTurnedIn sx={{ fontSize: 30, color: '#0284c7' }} />
                        </Box>
                    </Paper>
                </Grid>

                <Grid item xs={12} sm={12} md={4}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            height: '100%',
                            borderRadius: '16px',
                            border: '1px solid #e2e8f0',
                            backgroundColor: '#ffffff',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            minHeight: 200,
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                            <PieChart sx={{ color: '#10b981', fontSize: 20 }} />
                            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0f172a' }}>
                                Overall Attendance Rate
                            </Typography>
                        </Box>

                        {response ? (
                            <Typography variant="body2" sx={{ color: '#94a3b8' }}>No Attendance Records Found</Typography>
                        ) : loading ? (
                            <Typography variant="body2" sx={{ color: '#94a3b8' }}>Calculating Attendance...</Typography>
                        ) : subjectAttendance && Array.isArray(subjectAttendance) && subjectAttendance.length > 0 ? (
                            <Box sx={{ width: '100%', height: 160 }}>
                                <CustomPieChart data={chartData} />
                            </Box>
                        ) : (
                            <Typography variant="body2" sx={{ color: '#94a3b8' }}>No Attendance Records Found</Typography>
                        )}
                    </Paper>
                </Grid>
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

export default StudentHomePage;