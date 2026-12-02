import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserDetails } from '../../redux/userRelated/userHandle';
import { useNavigate, useParams } from 'react-router-dom';
import {
    Box, Button, Collapse, Table, TableBody, TableHead, Typography,
    Paper, Grid, Avatar, Chip, Divider, useTheme, alpha
} from '@mui/material';
import {
    KeyboardArrowDown, KeyboardArrowUp, PersonOutline,
    FactCheckOutlined, GradingOutlined, ClassOutlined, BadgeOutlined, SchoolOutlined
} from '@mui/icons-material';
import { calculateOverallAttendancePercentage, calculateSubjectAttendancePercentage, groupAttendanceBySubject } from '../../components/attendanceCalculator';
import CustomPieChart from '../../components/CustomPieChart';
import { StyledTableCell, StyledTableRow } from '../../components/styles';
import PageHeader from '../../components/ui/PageHeader';
import EmptyState from '../../components/ui/EmptyState';
import LoadingState from '../../components/ui/LoadingState';

const TeacherViewStudent = () => {
    const theme = useTheme();
    const navigate = useNavigate();
    const params = useParams();
    const dispatch = useDispatch();
    const { currentUser, userDetails, response, loading, error } = useSelector((state) => state.user);

    const address = "Student";
    const studentID = params.id;
    const teachSubject = currentUser?.teachSubject?.subName;
    const teachSubjectID = currentUser?.teachSubject?._id;

    useEffect(() => {
        dispatch(getUserDetails(studentID, address));
    }, [dispatch, studentID]);

    if (response) { console.log(response); }
    else if (error) { console.log(error); }

    const [sclassName, setSclassName] = useState('');
    const [studentSchool, setStudentSchool] = useState('');
    const [subjectMarks, setSubjectMarks] = useState([]);
    const [subjectAttendance, setSubjectAttendance] = useState([]);
    const [openStates, setOpenStates] = useState({});

    const handleOpen = (subId) => {
        setOpenStates((prevState) => ({
            ...prevState,
            [subId]: !prevState[subId],
        }));
    };

    useEffect(() => {
        if (userDetails) {
            setSclassName(userDetails.sclassName || '');
            setStudentSchool(userDetails.school || '');
            setSubjectMarks(Array.isArray(userDetails.examResult) ? userDetails.examResult : []);
            setSubjectAttendance(Array.isArray(userDetails.attendance) ? userDetails.attendance : []);
        }
    }, [userDetails]);

    const overallAttendancePercentage = calculateOverallAttendancePercentage(subjectAttendance);
    const overallAbsentPercentage = Math.max(0, 100 - overallAttendancePercentage);

    const chartData = [
        { name: 'Present', value: Number(overallAttendancePercentage.toFixed(1)) },
        { name: 'Absent', value: Number(overallAbsentPercentage.toFixed(1)) }
    ];

    const initial = userDetails?.name ? String(userDetails.name).charAt(0).toUpperCase() : 'S';

    const subjectMarksForTeacher = subjectMarks.filter((r) => r.subName?.subName === teachSubject);
    const attendanceEntriesForTeacher = Object.entries(groupAttendanceBySubject(subjectAttendance)).filter(
        ([subName]) => subName === teachSubject
    );

    return (
        <Box sx={{ pb: 4 }}>
            <PageHeader
                showBack
                backTo="/Teacher/class"
                title={userDetails?.name || "Student Assessment"}
                subtitle={`Roll No: ${userDetails?.rollNum || 'N/A'} • Class: ${sclassName?.sclassName || 'N/A'} • Subject: ${teachSubject || 'N/A'}`}
                icon={<PersonOutline />}
                actions={
                    teachSubjectID && (
                        <>
                            <Button
                                variant="outlined"
                                startIcon={<FactCheckOutlined fontSize="small" />}
                                onClick={() => navigate(`/Teacher/class/student/attendance/${studentID}/${teachSubjectID}`)}
                            >
                                Add Attendance
                            </Button>
                            <Button
                                variant="contained"
                                startIcon={<GradingOutlined fontSize="small" />}
                                onClick={() => navigate(`/Teacher/class/student/marks/${studentID}/${teachSubjectID}`)}
                            >
                                Add Marks
                            </Button>
                        </>
                    )
                }
            />

            {loading ? (
                <LoadingState message="Loading student assessment..." />
            ) : (
                <Grid container spacing={3}>
                    {/* Profile Card */}
                    <Grid item xs={12} md={7}>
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
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2.5 }}>
                                <Avatar
                                    sx={{
                                        width: 56,
                                        height: 56,
                                        borderRadius: '14px',
                                        background: 'linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)',
                                        fontWeight: 700,
                                        fontSize: '1.3rem',
                                    }}
                                >
                                    {initial}
                                </Avatar>
                                <Box>
                                    <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                        {userDetails?.name || 'Student'}
                                    </Typography>
                                    <Chip label={`Roll #${userDetails?.rollNum || 'N/A'}`} size="small" color="primary" variant="outlined" sx={{ mt: 0.5 }} />
                                </Box>
                            </Box>
                            <Divider sx={{ my: 2 }} />
                            <Grid container spacing={2}>
                                {[
                                    { label: 'Roll Number', val: userDetails?.rollNum || 'N/A', icon: <BadgeOutlined fontSize="small" /> },
                                    { label: 'Class', val: sclassName?.sclassName || 'N/A', icon: <ClassOutlined fontSize="small" /> },
                                    { label: 'School', val: studentSchool?.schoolName || 'N/A', icon: <SchoolOutlined fontSize="small" /> },
                                    { label: 'Overall Attendance', val: `${overallAttendancePercentage.toFixed(1)}%`, icon: <FactCheckOutlined fontSize="small" /> },
                                ].map((f) => (
                                    <Grid item xs={12} sm={6} key={f.label}>
                                        <Box
                                            sx={{
                                                p: 1.75,
                                                borderRadius: '12px',
                                                backgroundColor: alpha(theme.palette.primary.main, 0.04),
                                                border: `1px solid ${theme.palette.divider}`,
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 1.5,
                                            }}
                                        >
                                            <Box sx={{ color: 'primary.main', display: 'flex' }}>{f.icon}</Box>
                                            <Box>
                                                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>{f.label}</Typography>
                                                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary' }}>{f.val}</Typography>
                                            </Box>
                                        </Box>
                                    </Grid>
                                ))}
                            </Grid>
                        </Paper>
                    </Grid>

                    {/* Attendance Chart */}
                    <Grid item xs={12} md={5}>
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
                                justifyContent: 'center',
                            }}
                        >
                            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, textAlign: 'center' }}>
                                Overall Attendance
                            </Typography>
                            {subjectAttendance.length > 0 ? (
                                <CustomPieChart data={chartData} height={220} />
                            ) : (
                                <EmptyState compact icon={<FactCheckOutlined />} title="No Attendance Yet" description="Attendance breakdown will appear once sessions are recorded." />
                            )}
                        </Paper>
                    </Grid>

                    {/* Subject Attendance Table */}
                    <Grid item xs={12}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 3,
                                borderRadius: '16px',
                                border: `1px solid ${theme.palette.divider}`,
                                backgroundColor: 'background.paper',
                            }}
                        >
                            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                                Attendance in {teachSubject || 'Your Subject'}
                            </Typography>
                            {attendanceEntriesForTeacher.length === 0 ? (
                                <EmptyState compact icon={<FactCheckOutlined />} title="No Subject Attendance Recorded" description="Use Add Attendance above to record the first session." />
                            ) : (
                                <Paper elevation={0} sx={{ borderRadius: '12px', border: `1px solid ${theme.palette.divider}`, overflow: 'hidden' }}>
                                    <Table>
                                        <TableHead>
                                            <StyledTableRow>
                                                <StyledTableCell>Subject</StyledTableCell>
                                                <StyledTableCell>Present</StyledTableCell>
                                                <StyledTableCell>Total Sessions</StyledTableCell>
                                                <StyledTableCell>Percentage</StyledTableCell>
                                                <StyledTableCell align="center">Details</StyledTableCell>
                                            </StyledTableRow>
                                        </TableHead>
                                        {attendanceEntriesForTeacher.map(([subName, { present, allData, subId, sessions }], index) => {
                                            const pct = calculateSubjectAttendancePercentage(present, sessions);
                                            return (
                                                <TableBody key={index}>
                                                    <StyledTableRow>
                                                        <StyledTableCell sx={{ fontWeight: 600 }}>{subName}</StyledTableCell>
                                                        <StyledTableCell>{present}</StyledTableCell>
                                                        <StyledTableCell>{sessions}</StyledTableCell>
                                                        <StyledTableCell>
                                                            <Chip label={`${pct}%`} size="small" color={Number(pct) >= 75 ? 'success' : 'warning'} variant="outlined" />
                                                        </StyledTableCell>
                                                        <StyledTableCell align="center">
                                                            <Button size="small" variant="outlined" onClick={() => handleOpen(subId)}>
                                                                {openStates[subId] ? <KeyboardArrowUp fontSize="small" /> : <KeyboardArrowDown fontSize="small" />} Logs
                                                            </Button>
                                                        </StyledTableCell>
                                                    </StyledTableRow>
                                                    <StyledTableRow>
                                                        <StyledTableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={5}>
                                                            <Collapse in={openStates[subId]} timeout="auto" unmountOnExit>
                                                                <Box sx={{ m: 2 }}>
                                                                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Session Logs</Typography>
                                                                    <Table size="small">
                                                                        <TableHead>
                                                                            <StyledTableRow>
                                                                                <StyledTableCell>Date</StyledTableCell>
                                                                                <StyledTableCell align="right">Status</StyledTableCell>
                                                                            </StyledTableRow>
                                                                        </TableHead>
                                                                        <TableBody>
                                                                            {allData.map((data, idx) => {
                                                                                const date = new Date(data.date);
                                                                                const dateString = date.toString() !== "Invalid Date" ? date.toISOString().substring(0, 10) : "Invalid Date";
                                                                                return (
                                                                                    <StyledTableRow key={idx}>
                                                                                        <StyledTableCell>{dateString}</StyledTableCell>
                                                                                        <StyledTableCell align="right">
                                                                                            <Chip label={data.status} size="small" color={data.status === 'Present' ? 'success' : 'error'} />
                                                                                        </StyledTableCell>
                                                                                    </StyledTableRow>
                                                                                );
                                                                            })}
                                                                        </TableBody>
                                                                    </Table>
                                                                </Box>
                                                            </Collapse>
                                                        </StyledTableCell>
                                                    </StyledTableRow>
                                                </TableBody>
                                            );
                                        })}
                                    </Table>
                                </Paper>
                            )}
                        </Paper>
                    </Grid>

                    {/* Subject Marks */}
                    <Grid item xs={12}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 3,
                                borderRadius: '16px',
                                border: `1px solid ${theme.palette.divider}`,
                                backgroundColor: 'background.paper',
                            }}
                        >
                            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                                Exam Marks in {teachSubject || 'Your Subject'}
                            </Typography>
                            {subjectMarksForTeacher.length === 0 ? (
                                <EmptyState compact icon={<GradingOutlined />} title="No Exam Marks Recorded" description="Use Add Marks above to grade this student." />
                            ) : (
                                <Paper elevation={0} sx={{ borderRadius: '12px', border: `1px solid ${theme.palette.divider}`, overflow: 'hidden' }}>
                                    <Table>
                                        <TableHead>
                                            <StyledTableRow>
                                                <StyledTableCell>Subject</StyledTableCell>
                                                <StyledTableCell>Marks Obtained</StyledTableCell>
                                            </StyledTableRow>
                                        </TableHead>
                                        <TableBody>
                                            {subjectMarksForTeacher.map((result, index) => (
                                                <StyledTableRow key={index}>
                                                    <StyledTableCell sx={{ fontWeight: 600 }}>{result.subName?.subName}</StyledTableCell>
                                                    <StyledTableCell>
                                                        <Chip label={`${result.marksObtained} / 100`} size="small" color="primary" variant="outlined" />
                                                    </StyledTableCell>
                                                </StyledTableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </Paper>
                            )}
                        </Paper>
                    </Grid>
                </Grid>
            )}
        </Box>
    );
};

export default TeacherViewStudent;
