import React, { useEffect, useMemo, useState } from 'react';
import { apiFetch } from '../../api';
import {
    Container,
    Grid,
    Paper,
    Typography,
    Box,
    Chip,
    Button,
    Stack,
    useTheme,
    alpha,
} from '@mui/material';
import {
    MenuBookOutlined,
    FactCheckOutlined,
    PieChartOutlined,
    AnnouncementOutlined,
    ArrowForward,
    GradingOutlined,
    AssessmentOutlined,
    CalendarMonthOutlined,
    AccessTimeOutlined,
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { calculateOverallAttendancePercentage } from '../../components/attendanceCalculator';
import CustomPieChart from '../../components/CustomPieChart';
import CustomBarChart from '../../components/CustomBarChart';
import { getUserDetails } from '../../redux/userRelated/userHandle';
import { getSubjectList } from '../../redux/sclassRelated/sclassHandle';
import SeeNotice from '../../components/SeeNotice';
import StatCard from '../../components/ui/StatCard';
import EmptyState from '../../components/ui/EmptyState';
import LoadingState from '../../components/ui/LoadingState';

const StudentHomePage = () => {
    const theme = useTheme();
    const dispatch = useDispatch();

    const { userDetails, currentUser, loading, response } = useSelector((state) => state.user);
    const { subjectsList } = useSelector((state) => state.sclass);

    const [subjectAttendance, setSubjectAttendance] = useState([]);
    const [subjectMarks, setSubjectMarks] = useState([]);
    const [timetable, setTimetable] = useState([]);

    const classID = currentUser?.sclassName?._id;

    useEffect(() => {
        if (currentUser?._id) {
            dispatch(getUserDetails(currentUser._id, "Student"));
        }
        if (classID) {
            dispatch(getSubjectList(classID, "ClassSubjects"));
            const fetchTimetable = async () => {
                try {
                    const res = await apiFetch(`${process.env.REACT_APP_BASE_URL}/Timetable/Class/${classID}`);
                    if (res.ok) {
                        const data = await res.json();
                        setTimetable(Array.isArray(data) ? data : []);
                    }
                } catch (err) {
                    console.error("Failed to fetch timetable:", err);
                }
            };
            fetchTimetable();
        }
    }, [dispatch, currentUser?._id, classID]);

    useEffect(() => {
        if (userDetails) {
            setSubjectAttendance(Array.isArray(userDetails.attendance) ? userDetails.attendance : []);
            setSubjectMarks(Array.isArray(userDetails.examResult) ? userDetails.examResult : []);
        }
    }, [userDetails]);

    const numberOfSubjects = Array.isArray(subjectsList) ? subjectsList.length : 0;
    const overallAttendancePercentage = calculateOverallAttendancePercentage(subjectAttendance);
    const overallAbsentPercentage = Math.max(0, 100 - overallAttendancePercentage);

    const averageMarks = useMemo(() => {
        const valid = subjectMarks.filter((m) => typeof m.marksObtained === 'number');
        if (valid.length === 0) return 0;
        return valid.reduce((acc, cur) => acc + cur.marksObtained, 0) / valid.length;
    }, [subjectMarks]);

    const chartData = [
        { name: 'Present', value: Number(overallAttendancePercentage.toFixed(1)) },
        { name: 'Absent', value: Number(overallAbsentPercentage.toFixed(1)) },
    ];

    const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    const upcomingSessions = useMemo(() => {
        const todayItems = timetable.filter((t) => t.day === todayName);
        return (todayItems.length > 0 ? todayItems : timetable).slice(0, 4);
    }, [timetable, todayName]);

    return (
        <Container maxWidth="xl" disableGutters sx={{ pb: 4 }}>
            {/* Header Banner */}
            <Paper
                elevation={0}
                sx={{
                    p: { xs: 3, sm: 4 },
                    mb: 3.5,
                    borderRadius: '20px',
                    background: 'linear-gradient(135deg, #0b1120 0%, #1e293b 100%)',
                    color: '#ffffff',
                    border: '1px solid rgba(148, 163, 184, 0.16)',
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    alignItems: { xs: 'flex-start', md: 'center' },
                    justifyContent: 'space-between',
                    gap: 3,
                }}
            >
                <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.25, flexWrap: 'wrap' }}>
                        <Chip
                            label={`Roll No: ${currentUser?.rollNum || 'N/A'}`}
                            size="small"
                            sx={{
                                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                                color: '#c7d2fe',
                                fontWeight: 700,
                                border: '1px solid rgba(129, 140, 248, 0.35)',
                            }}
                        />
                        <Chip
                            label={`Class: ${currentUser?.sclassName?.sclassName || 'N/A'}`}
                            size="small"
                            sx={{
                                backgroundColor: 'rgba(59, 130, 246, 0.18)',
                                color: '#93c5fd',
                                fontWeight: 700,
                                border: '1px solid rgba(96, 165, 250, 0.35)',
                            }}
                        />
                    </Box>
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 800,
                            color: '#ffffff',
                            letterSpacing: '-0.025em',
                            fontSize: { xs: '1.5rem', sm: '1.9rem' },
                        }}
                    >
                        Welcome back, {currentUser?.name || 'Student'}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#94a3b8', mt: 0.75 }}>
                        Track your academic performance, attendance percentage, timetable, and school notices.
                    </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1.25, flexWrap: 'wrap' }}>
                    <Button
                        component={Link}
                        to="/Student/subjects"
                        variant="contained"
                        endIcon={<ArrowForward />}
                        sx={{ backgroundColor: '#4f46e5', '&:hover': { backgroundColor: '#4338ca' } }}
                    >
                        Subjects & Marks
                    </Button>
                    <Button
                        component={Link}
                        to="/Student/attendance"
                        variant="outlined"
                        startIcon={<FactCheckOutlined />}
                        sx={{
                            borderColor: 'rgba(255, 255, 255, 0.22)',
                            color: '#f8fafc',
                            '&:hover': { borderColor: '#818cf8', backgroundColor: 'rgba(255, 255, 255, 0.06)' },
                        }}
                    >
                        Attendance
                    </Button>
                </Box>
            </Paper>

            {/* KPI Cards */}
            <Grid container spacing={2.5} sx={{ mb: 3.5 }}>
                <Grid item xs={12} sm={6} lg={3}>
                    <StatCard
                        title="Enrolled Subjects"
                        value={numberOfSubjects}
                        icon={<MenuBookOutlined />}
                        accentColor="#4f46e5"
                        sublabel={`Assigned to ${currentUser?.sclassName?.sclassName || 'your class'}`}
                    />
                </Grid>
                <Grid item xs={12} sm={6} lg={3}>
                    <StatCard
                        title="Attendance Rate"
                        value={overallAttendancePercentage}
                        decimals={1}
                        suffix="%"
                        icon={<FactCheckOutlined />}
                        accentColor="#10b981"
                        sublabel={overallAttendancePercentage >= 75 ? 'Good standing (≥ 75%)' : 'Target 75%+ attendance'}
                    />
                </Grid>
                <Grid item xs={12} sm={6} lg={3}>
                    <StatCard
                        title="Average Score"
                        value={averageMarks}
                        decimals={1}
                        icon={<GradingOutlined />}
                        accentColor="#3b82f6"
                        sublabel={subjectMarks.length > 0 ? 'Mean marks across results' : 'No exam scores posted yet'}
                    />
                </Grid>
                <Grid item xs={12} sm={6} lg={3}>
                    <StatCard
                        title="Evaluated Subjects"
                        value={subjectMarks.length}
                        suffix={numberOfSubjects > 0 ? ` / ${numberOfSubjects}` : ''}
                        icon={<AssessmentOutlined />}
                        accentColor="#6366f1"
                        sublabel="Subjects with published marks"
                    />
                </Grid>
            </Grid>

            {/* Charts Row */}
            <Grid container spacing={2.5} sx={{ mb: 3.5 }}>
                <Grid item xs={12} lg={7}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            height: '100%',
                            borderRadius: '16px',
                            border: `1px solid ${theme.palette.divider}`,
                            backgroundColor: 'background.paper',
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2, flexWrap: 'wrap', gap: 1 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                                <AssessmentOutlined sx={{ color: 'primary.main' }} />
                                <Box>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                        Academic Performance by Subject
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                        Recent exam marks across your enrolled subjects
                                    </Typography>
                                </Box>
                            </Box>
                            <Button component={Link} to="/Student/subjects" size="small" endIcon={<ArrowForward fontSize="small" />}>
                                Detailed Report
                            </Button>
                        </Box>

                        {loading ? (
                            <LoadingState message="Loading performance..." />
                        ) : subjectMarks.length === 0 ? (
                            <EmptyState
                                compact
                                icon={<GradingOutlined />}
                                title="No Exam Results Published"
                                description="Subject performance charts will appear here once your teachers publish marks."
                            />
                        ) : (
                            <CustomBarChart chartData={subjectMarks} dataKey="marksObtained" height={270} />
                        )}
                    </Paper>
                </Grid>

                <Grid item xs={12} lg={5}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            height: '100%',
                            borderRadius: '16px',
                            border: `1px solid ${theme.palette.divider}`,
                            backgroundColor: 'background.paper',
                            display: 'flex',
                            flexDirection: 'column',
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                                <PieChartOutlined sx={{ color: '#10b981' }} />
                                <Box>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                        Attendance Breakdown
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                        Overall present vs. absent ratio
                                    </Typography>
                                </Box>
                            </Box>
                            <Button component={Link} to="/Student/attendance" size="small" endIcon={<ArrowForward fontSize="small" />}>
                                Logs
                            </Button>
                        </Box>

                        {response || (!loading && subjectAttendance.length === 0) ? (
                            <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <EmptyState
                                    compact
                                    icon={<FactCheckOutlined />}
                                    title="No Attendance Records"
                                    description="Your attendance breakdown will appear once sessions are logged."
                                />
                            </Box>
                        ) : loading ? (
                            <LoadingState message="Calculating attendance..." />
                        ) : (
                            <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <CustomPieChart data={chartData} height={240} />
                            </Box>
                        )}
                    </Paper>
                </Grid>
            </Grid>

            {/* Notice Board & Class Timetable */}
            <Grid container spacing={2.5}>
                <Grid item xs={12} lg={7}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            height: '100%',
                            borderRadius: '16px',
                            border: `1px solid ${theme.palette.divider}`,
                            backgroundColor: 'background.paper',
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 2 }}>
                            <AnnouncementOutlined sx={{ color: 'primary.main' }} />
                            <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                Institutional Notice Board
                            </Typography>
                        </Box>
                        <SeeNotice />
                    </Paper>
                </Grid>

                <Grid item xs={12} lg={5}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            height: '100%',
                            borderRadius: '16px',
                            border: `1px solid ${theme.palette.divider}`,
                            backgroundColor: 'background.paper',
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                                <CalendarMonthOutlined sx={{ color: '#3b82f6' }} />
                                <Box>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                        Class Timetable
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                        {todayName} & upcoming periods
                                    </Typography>
                                </Box>
                            </Box>
                            <Button component={Link} to="/Student/timetable" size="small" endIcon={<ArrowForward fontSize="small" />}>
                                Full Week
                            </Button>
                        </Box>

                        {upcomingSessions.length === 0 ? (
                            <EmptyState
                                compact
                                icon={<CalendarMonthOutlined />}
                                title="No Timetable Scheduled"
                                description="Your weekly class schedule will appear here once configured."
                            />
                        ) : (
                            <Stack spacing={1.5}>
                                {upcomingSessions.map((item) => (
                                    <Box
                                        key={item._id}
                                        sx={{
                                            p: 1.75,
                                            borderRadius: '12px',
                                            border: `1px solid ${theme.palette.divider}`,
                                            backgroundColor: alpha(theme.palette.primary.main, 0.03),
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            gap: 1.5,
                                        }}
                                    >
                                        <Box>
                                            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'primary.main' }}>
                                                {item.subject?.subName || 'Subject'}
                                            </Typography>
                                            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.35 }}>
                                                <AccessTimeOutlined sx={{ fontSize: 13 }} />
                                                {item.day} • {item.timeSlot}
                                            </Typography>
                                        </Box>
                                        <Chip label={item.room || 'TBA'} size="small" variant="outlined" sx={{ fontSize: '0.72rem' }} />
                                    </Box>
                                ))}
                            </Stack>
                        )}
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
};

export default StudentHomePage;
