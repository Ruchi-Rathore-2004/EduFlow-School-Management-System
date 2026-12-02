import React, { useEffect, useMemo, useState } from 'react';
import { apiFetch } from '../../api';
import {
    Container,
    Grid,
    Paper,
    Box,
    Typography,
    Chip,
    Button,
    Stack,
    useTheme,
    alpha,
} from '@mui/material';
import {
    GroupsOutlined,
    MenuBookOutlined,
    FactCheckOutlined,
    GradingOutlined,
    AnnouncementOutlined,
    ArrowForward,
    CalendarMonthOutlined,
    AccessTimeOutlined,
    BarChartOutlined,
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    Legend,
} from 'recharts';
import { getClassStudents, getSubjectDetails } from '../../redux/sclassRelated/sclassHandle';
import SeeNotice from '../../components/SeeNotice';
import StatCard from '../../components/ui/StatCard';
import EmptyState from '../../components/ui/EmptyState';

const TeacherHomePage = () => {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';
    const dispatch = useDispatch();

    const { currentUser } = useSelector((state) => state.user);
    const { subjectDetails, sclassStudents } = useSelector((state) => state.sclass);

    const [timetable, setTimetable] = useState([]);

    const classID = currentUser?.teachSclass?._id;
    const subjectID = currentUser?.teachSubject?._id;

    useEffect(() => {
        if (subjectID) {
            dispatch(getSubjectDetails(subjectID, "Subject"));
        }
        if (classID) {
            dispatch(getClassStudents(classID));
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
    }, [dispatch, subjectID, classID]);

    const students = useMemo(() => (Array.isArray(sclassStudents) ? sclassStudents : []), [sclassStudents]);
    const numberOfStudents = students.length;
    const numberOfSessions = subjectDetails?.sessions || 0;

    // Real metrics computed from sclassStudents for this teacher's subject
    const { subjectAttendanceRate, averageMarks, performanceChartData } = useMemo(() => {
        let present = 0;
        let total = 0;
        let marksSum = 0;
        let marksCount = 0;
        const chartRows = [];

        students.forEach((student) => {
            const subAtt = (student.attendance || []).filter(
                (a) => (a.subName?._id || a.subName) === subjectID
            );
            subAtt.forEach((a) => {
                total += 1;
                if (a.status === 'Present') present += 1;
            });

            const subExam = (student.examResult || []).find(
                (er) => (er.subName?._id || er.subName) === subjectID
            );
            if (subExam && typeof subExam.marksObtained === 'number') {
                marksSum += subExam.marksObtained;
                marksCount += 1;
                chartRows.push({
                    student: student.name.split(' ')[0],
                    marks: subExam.marksObtained,
                });
            }
        });

        return {
            subjectAttendanceRate: total > 0 ? (present / total) * 100 : 0,
            averageMarks: marksCount > 0 ? marksSum / marksCount : 0,
            performanceChartData: chartRows.slice(0, 10),
        };
    }, [students, subjectID]);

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
                            label={`Class: ${currentUser?.teachSclass?.sclassName || 'Unassigned'}`}
                            size="small"
                            sx={{
                                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                                color: '#c7d2fe',
                                fontWeight: 700,
                                border: '1px solid rgba(129, 140, 248, 0.35)',
                            }}
                        />
                        <Chip
                            label={`Subject: ${currentUser?.teachSubject?.subName || 'Unassigned'}`}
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
                        Welcome, {currentUser?.name || 'Faculty Member'}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#94a3b8', mt: 0.75 }}>
                        Manage class attendance, enter student marks, and stay updated with your teaching schedule.
                    </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1.25, flexWrap: 'wrap' }}>
                    <Button
                        component={Link}
                        to="/Teacher/class"
                        variant="contained"
                        endIcon={<ArrowForward />}
                        sx={{ backgroundColor: '#4f46e5', '&:hover': { backgroundColor: '#4338ca' } }}
                    >
                        Class Roster
                    </Button>
                    <Button
                        component={Link}
                        to="/Teacher/timetable"
                        variant="outlined"
                        startIcon={<CalendarMonthOutlined />}
                        sx={{
                            borderColor: 'rgba(255, 255, 255, 0.22)',
                            color: '#f8fafc',
                            '&:hover': { borderColor: '#818cf8', backgroundColor: 'rgba(255, 255, 255, 0.06)' },
                        }}
                    >
                        Timetable
                    </Button>
                </Box>
            </Paper>

            {/* Stat Cards */}
            <Grid container spacing={2.5} sx={{ mb: 3.5 }}>
                <Grid item xs={12} sm={6} lg={3}>
                    <StatCard
                        title="Class Students"
                        value={numberOfStudents}
                        icon={<GroupsOutlined />}
                        accentColor="#4f46e5"
                        sublabel={`Enrolled in ${currentUser?.teachSclass?.sclassName || 'assigned class'}`}
                    />
                </Grid>
                <Grid item xs={12} sm={6} lg={3}>
                    <StatCard
                        title="Subject Sessions"
                        value={numberOfSessions}
                        icon={<MenuBookOutlined />}
                        accentColor="#3b82f6"
                        sublabel={currentUser?.teachSubject?.subName || 'Planned curriculum'}
                    />
                </Grid>
                <Grid item xs={12} sm={6} lg={3}>
                    <StatCard
                        title="Subject Attendance"
                        value={subjectAttendanceRate}
                        decimals={1}
                        suffix="%"
                        icon={<FactCheckOutlined />}
                        accentColor="#10b981"
                        sublabel="Average presence in your subject"
                    />
                </Grid>
                <Grid item xs={12} sm={6} lg={3}>
                    <StatCard
                        title="Average Score"
                        value={averageMarks}
                        decimals={1}
                        icon={<GradingOutlined />}
                        accentColor="#6366f1"
                        sublabel="Mean marks across graded students"
                    />
                </Grid>
            </Grid>

            {/* Charts & Upcoming Schedule Row */}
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
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5, flexWrap: 'wrap', gap: 1 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                                <BarChartOutlined sx={{ color: 'primary.main' }} />
                                <Box>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                        Student Performance ({currentUser?.teachSubject?.subName || 'Subject'})
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                        Exam scores recorded per student in your assigned class
                                    </Typography>
                                </Box>
                            </Box>
                            <Button component={Link} to="/Teacher/class" size="small" endIcon={<ArrowForward fontSize="small" />}>
                                Grade Students
                            </Button>
                        </Box>

                        {performanceChartData.length === 0 ? (
                            <EmptyState
                                compact
                                icon={<GradingOutlined />}
                                title="No Marks Recorded Yet"
                                description="Enter exam scores from the Class Roster to visualize student performance."
                            />
                        ) : (
                            <Box sx={{ width: '100%', height: 270 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={performanceChartData} margin={{ top: 8, right: 12, left: -12, bottom: 4 }}>
                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            vertical={false}
                                            stroke={isDark ? 'rgba(148,163,184,0.12)' : '#e2e8f0'}
                                        />
                                        <XAxis
                                            dataKey="student"
                                            tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                                            axisLine={{ stroke: theme.palette.divider }}
                                            tickLine={false}
                                        />
                                        <YAxis
                                            domain={[0, 100]}
                                            tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                                            axisLine={false}
                                            tickLine={false}
                                        />
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: theme.palette.background.paper,
                                                border: `1px solid ${theme.palette.divider}`,
                                                borderRadius: '10px',
                                                fontSize: '12px',
                                            }}
                                        />
                                        <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                                        <Bar dataKey="marks" name="Marks Obtained" fill="#4f46e5" radius={[6, 6, 0, 0]} maxBarSize={40} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </Box>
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
                                        {todayName} & upcoming sessions
                                    </Typography>
                                </Box>
                            </Box>
                            <Button component={Link} to="/Teacher/timetable" size="small" endIcon={<ArrowForward fontSize="small" />}>
                                Full View
                            </Button>
                        </Box>

                        {upcomingSessions.length === 0 ? (
                            <EmptyState
                                compact
                                icon={<CalendarMonthOutlined />}
                                title="No Timetable Entries"
                                description="Scheduled class periods will appear here once added by your administrator."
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

            {/* Notice Board */}
            <Paper
                elevation={0}
                sx={{
                    p: 3,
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
        </Container>
    );
};

export default TeacherHomePage;
