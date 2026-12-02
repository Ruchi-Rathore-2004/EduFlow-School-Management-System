import React, { useEffect, useMemo, useState } from 'react';
import { apiFetch } from '../../api';
import {
    Container,
    Grid,
    Paper,
    Box,
    Typography,
    Button,
    Chip,
    Stack,
    Divider,
    useTheme,
    alpha,
} from '@mui/material';
import {
    PeopleOutlined,
    ClassOutlined,
    SupervisorAccountOutlined,
    FactCheckOutlined,
    Add,
    AnnouncementOutlined,
    CalendarMonthOutlined,
    ReportProblemOutlined,
    NotificationsActiveOutlined,
    ArrowForward,
    BarChartOutlined,
    PieChartOutlined,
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
import { getAllSclasses } from '../../redux/sclassRelated/sclassHandle';
import { getAllStudents } from '../../redux/studentRelated/studentHandle';
import { getAllTeachers } from '../../redux/teacherRelated/teacherHandle';
import { getAllComplains } from '../../redux/complainRelated/complainHandle';
import SeeNotice from '../../components/SeeNotice';
import CustomPieChart from '../../components/CustomPieChart';
import StatCard from '../../components/ui/StatCard';
import EmptyState from '../../components/ui/EmptyState';

const AdminHomePage = () => {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';
    const dispatch = useDispatch();

    const { studentsList } = useSelector((state) => state.student);
    const { sclassesList } = useSelector((state) => state.sclass);
    const { teachersList } = useSelector((state) => state.teacher);
    const { complainsList } = useSelector((state) => state.complain);
    const { currentUser } = useSelector((state) => state.user);

    const [recentNotifications, setRecentNotifications] = useState([]);
    const adminID = currentUser?._id;

    useEffect(() => {
        if (adminID) {
            dispatch(getAllStudents(adminID));
            dispatch(getAllSclasses(adminID, "Sclass"));
            dispatch(getAllTeachers(adminID));
            dispatch(getAllComplains(adminID, "Complain"));

            const fetchRecentNotifications = async () => {
                try {
                    const res = await apiFetch(`${process.env.REACT_APP_BASE_URL}/Notifications/${adminID}?role=Admin`);
                    if (res.ok) {
                        const data = await res.json();
                        if (Array.isArray(data)) setRecentNotifications(data.slice(0, 4));
                    }
                } catch (err) {
                    console.error("Failed to fetch notifications:", err);
                }
            };
            fetchRecentNotifications();
        }
    }, [adminID, dispatch]);

    const students = useMemo(() => (Array.isArray(studentsList) ? studentsList : []), [studentsList]);
    const sclasses = useMemo(() => (Array.isArray(sclassesList) ? sclassesList : []), [sclassesList]);
    const teachers = useMemo(() => (Array.isArray(teachersList) ? teachersList : []), [teachersList]);
    const complains = useMemo(() => (Array.isArray(complainsList) ? complainsList : []), [complainsList]);

    // Compute real institutional attendance & class performance metrics
    const { overallAttendanceRate, totalAttRecords, classChartData } = useMemo(() => {
        let presentTotal = 0;
        let recordTotal = 0;

        const classStats = sclasses.map((sc) => {
            const classStudents = students.filter(
                (st) => (st.sclassName?._id || st.sclassName) === sc._id
            );
            let marksSum = 0;
            let marksCount = 0;

            classStudents.forEach((st) => {
                if (Array.isArray(st.examResult)) {
                    st.examResult.forEach((er) => {
                        if (typeof er.marksObtained === 'number') {
                            marksSum += er.marksObtained;
                            marksCount += 1;
                        }
                    });
                }
            });

            return {
                name: sc.sclassName,
                students: classStudents.length,
                avgMarks: marksCount > 0 ? Math.round(marksSum / marksCount) : 0,
            };
        });

        students.forEach((st) => {
            if (Array.isArray(st.attendance)) {
                st.attendance.forEach((att) => {
                    recordTotal += 1;
                    if (att.status === 'Present') presentTotal += 1;
                });
            }
        });

        const rate = recordTotal > 0 ? (presentTotal / recordTotal) * 100 : 0;

        return {
            overallAttendanceRate: rate,
            totalAttRecords: recordTotal,
            classChartData: classStats,
        };
    }, [students, sclasses]);

    const attendancePieData = useMemo(() => {
        if (totalAttRecords === 0) return [];
        const presentPct = Number(overallAttendanceRate.toFixed(1));
        const absentPct = Number((100 - presentPct).toFixed(1));
        return [
            { name: 'Present', value: presentPct },
            { name: 'Absent', value: absentPct },
        ];
    }, [overallAttendanceRate, totalAttRecords]);

    return (
        <Container maxWidth="xl" disableGutters sx={{ pb: 4 }}>
            {/* Hero / Overview Banner */}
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
                    flexDirection: { xs: 'column', lg: 'row' },
                    alignItems: { xs: 'flex-start', lg: 'center' },
                    justifyContent: 'space-between',
                    gap: 3,
                }}
            >
                <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1, flexWrap: 'wrap' }}>
                        <Chip
                            label={currentUser?.schoolName || "EduFlow Academy"}
                            size="small"
                            sx={{
                                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                                color: '#c7d2fe',
                                fontWeight: 700,
                                fontSize: '0.75rem',
                                border: '1px solid rgba(129, 140, 248, 0.35)',
                            }}
                        />
                        <Chip
                            label="Admin Overview"
                            size="small"
                            sx={{
                                backgroundColor: 'rgba(59, 130, 246, 0.16)',
                                color: '#93c5fd',
                                fontWeight: 600,
                                fontSize: '0.72rem',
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
                        Welcome back, {currentUser?.name || 'Administrator'}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#94a3b8', mt: 0.75, maxWidth: 600 }}>
                        Monitor enrollment, attendance trends, academic performance, and school communications from one control center.
                    </Typography>
                </Box>

                {/* Quick Actions */}
                <Box sx={{ display: 'flex', gap: 1.25, flexWrap: 'wrap' }}>
                    <Button
                        component={Link}
                        to="/Admin/addclass"
                        variant="contained"
                        startIcon={<Add />}
                        size="small"
                        sx={{
                            backgroundColor: '#4f46e5',
                            '&:hover': { backgroundColor: '#4338ca' },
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
                            borderColor: 'rgba(255, 255, 255, 0.22)',
                            color: '#f8fafc',
                            '&:hover': { borderColor: '#818cf8', backgroundColor: 'rgba(255, 255, 255, 0.06)' },
                        }}
                    >
                        Add Student
                    </Button>
                    <Button
                        component={Link}
                        to="/Admin/teachers/chooseclass"
                        variant="outlined"
                        startIcon={<Add />}
                        size="small"
                        sx={{
                            borderColor: 'rgba(255, 255, 255, 0.22)',
                            color: '#f8fafc',
                            '&:hover': { borderColor: '#818cf8', backgroundColor: 'rgba(255, 255, 255, 0.06)' },
                        }}
                    >
                        Add Teacher
                    </Button>
                    <Button
                        component={Link}
                        to="/Admin/timetable"
                        variant="outlined"
                        startIcon={<CalendarMonthOutlined />}
                        size="small"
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

            {/* Overview KPI Cards */}
            <Grid container spacing={2.5} sx={{ mb: 3.5 }}>
                <Grid item xs={12} sm={6} lg={3}>
                    <StatCard
                        title="Total Students"
                        value={students.length}
                        icon={<PeopleOutlined />}
                        accentColor="#4f46e5"
                        sublabel="Active enrolled learners"
                    />
                </Grid>
                <Grid item xs={12} sm={6} lg={3}>
                    <StatCard
                        title="Total Teachers"
                        value={teachers.length}
                        icon={<SupervisorAccountOutlined />}
                        accentColor="#3b82f6"
                        sublabel="Assigned faculty members"
                    />
                </Grid>
                <Grid item xs={12} sm={6} lg={3}>
                    <StatCard
                        title="Total Classes"
                        value={sclasses.length}
                        icon={<ClassOutlined />}
                        accentColor="#6366f1"
                        sublabel="Academic grades & divisions"
                    />
                </Grid>
                <Grid item xs={12} sm={6} lg={3}>
                    <StatCard
                        title="Overall Attendance"
                        value={overallAttendanceRate}
                        decimals={1}
                        suffix="%"
                        icon={<FactCheckOutlined />}
                        accentColor="#10b981"
                        sublabel={
                            totalAttRecords > 0
                                ? `Across ${totalAttRecords} logged sessions`
                                : 'No attendance records yet'
                        }
                    />
                </Grid>
            </Grid>

            {/* Analytics Charts Row */}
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
                                        Class Enrollment & Academic Performance
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                        Student headcount and average exam score by class
                                    </Typography>
                                </Box>
                            </Box>
                            <Button component={Link} to="/Admin/classes" size="small" endIcon={<ArrowForward fontSize="small" />}>
                                Manage Classes
                            </Button>
                        </Box>

                        {classChartData.length === 0 ? (
                            <EmptyState
                                compact
                                icon={<ClassOutlined />}
                                title="No Classes Configured"
                                description="Add classes and students to visualize enrollment and academic performance."
                            />
                        ) : (
                            <Box sx={{ width: '100%', height: 280 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={classChartData} margin={{ top: 8, right: 12, left: -12, bottom: 4 }}>
                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            vertical={false}
                                            stroke={isDark ? 'rgba(148,163,184,0.12)' : '#e2e8f0'}
                                        />
                                        <XAxis
                                            dataKey="name"
                                            tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                                            axisLine={{ stroke: theme.palette.divider }}
                                            tickLine={false}
                                        />
                                        <YAxis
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
                                        <Bar dataKey="students" name="Enrolled Students" fill="#4f46e5" radius={[6, 6, 0, 0]} maxBarSize={36} />
                                        <Bar dataKey="avgMarks" name="Avg Marks (%)" fill="#3b82f6" radius={[6, 6, 0, 0]} maxBarSize={36} />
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
                            display: 'flex',
                            flexDirection: 'column',
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 2 }}>
                            <PieChartOutlined sx={{ color: '#10b981' }} />
                            <Box>
                                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                    Attendance Distribution
                                </Typography>
                                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                    Present vs. absent ratio across all recorded sessions
                                </Typography>
                            </Box>
                        </Box>

                        {attendancePieData.length === 0 ? (
                            <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <EmptyState
                                    compact
                                    icon={<FactCheckOutlined />}
                                    title="No Attendance Recorded"
                                    description="Attendance breakdown will appear once faculty begin marking daily sessions."
                                />
                            </Box>
                        ) : (
                            <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <CustomPieChart data={attendancePieData} height={250} />
                            </Box>
                        )}
                    </Paper>
                </Grid>
            </Grid>

            {/* Bottom Row: Notice Board + Recent Activity & Notifications */}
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
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5, flexWrap: 'wrap', gap: 1 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                                <AnnouncementOutlined sx={{ color: 'primary.main' }} />
                                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                    Institutional Notice Board
                                </Typography>
                            </Box>
                            <Button
                                component={Link}
                                to="/Admin/addnotice"
                                variant="outlined"
                                size="small"
                                startIcon={<Add fontSize="small" />}
                            >
                                Post Notice
                            </Button>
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
                                <NotificationsActiveOutlined sx={{ color: '#3b82f6' }} />
                                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                    Recent Activity & Complaints
                                </Typography>
                            </Box>
                            <Button component={Link} to="/Admin/complains" size="small" endIcon={<ArrowForward fontSize="small" />}>
                                View All
                            </Button>
                        </Box>

                        <Stack spacing={1.5}>
                            {recentNotifications.map((notif) => (
                                <Box
                                    key={notif._id}
                                    sx={{
                                        p: 1.75,
                                        borderRadius: '12px',
                                        border: `1px solid ${theme.palette.divider}`,
                                        backgroundColor: alpha(theme.palette.primary.main, 0.03),
                                    }}
                                >
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1 }}>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.84rem' }}>
                                            {notif.title}
                                        </Typography>
                                        <Chip
                                            label={notif.recipientRole || 'All'}
                                            size="small"
                                            sx={{ height: 20, fontSize: '0.68rem' }}
                                        />
                                    </Box>
                                    <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.4 }}>
                                        {notif.message}
                                    </Typography>
                                </Box>
                            ))}

                            {recentNotifications.length > 0 && complains.length > 0 && <Divider />}

                            {complains.slice(0, 3).map((comp) => (
                                <Box
                                    key={comp._id}
                                    sx={{
                                        p: 1.75,
                                        borderRadius: '12px',
                                        border: `1px solid ${theme.palette.divider}`,
                                        display: 'flex',
                                        alignItems: 'flex-start',
                                        gap: 1.25,
                                    }}
                                >
                                    <ReportProblemOutlined fontSize="small" sx={{ color: '#f59e0b', mt: 0.25 }} />
                                    <Box sx={{ minWidth: 0 }}>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 600, fontSize: '0.84rem', color: 'text.primary' }}>
                                            {comp.user?.name || 'Member Feedback'}
                                        </Typography>
                                        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }} noWrap>
                                            {comp.complaint}
                                        </Typography>
                                    </Box>
                                </Box>
                            ))}

                            {recentNotifications.length === 0 && complains.length === 0 && (
                                <EmptyState
                                    compact
                                    icon={<NotificationsActiveOutlined />}
                                    title="No Recent Activity"
                                    description="Broadcast notifications or incoming student feedback will show up here."
                                />
                            )}
                        </Stack>
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
};

export default AdminHomePage;
