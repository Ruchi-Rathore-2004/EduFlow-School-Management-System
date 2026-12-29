import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserDetails } from '../../../redux/userRelated/userHandle';
import { useNavigate, useParams } from 'react-router-dom';
import { getSubjectList } from '../../../redux/sclassRelated/sclassHandle';
import {
    Alert, Box, Button, Collapse, IconButton, Table, TableBody, TableHead, Typography,
    Tab, Paper, Grid, Chip, ToggleButtonGroup, ToggleButton, Avatar, Divider, Stack, Tooltip, useTheme, alpha
} from '@mui/material';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import {
    KeyboardArrowUp, KeyboardArrowDown, DeleteOutline as DeleteIcon,
    PersonOutline, BadgeOutlined, ClassOutlined, SchoolOutlined,
    TableChartOutlined, InsertChartOutlined, FactCheckOutlined, GradingOutlined, Add
} from '@mui/icons-material';
import { removeStuff, updateStudentFields } from '../../../redux/studentRelated/studentHandle';
import { deleteUser } from '../../../redux/userRelated/userHandle';
import { calculateOverallAttendancePercentage, calculateSubjectAttendancePercentage, groupAttendanceBySubject } from '../../../components/attendanceCalculator';
import CustomBarChart from '../../../components/CustomBarChart';
import CustomPieChart from '../../../components/CustomPieChart';
import { StyledTableCell, StyledTableRow } from '../../../components/styles';
import Popup from '../../../components/Popup';
import PageHeader from '../../../components/ui/PageHeader';
import EmptyState from '../../../components/ui/EmptyState';
import LoadingState from '../../../components/ui/LoadingState';

const ViewStudent = () => {
    const theme = useTheme();
    const navigate = useNavigate();
    const params = useParams();
    const dispatch = useDispatch();
    const { userDetails, response, loading, error } = useSelector((state) => state.user);

    const studentID = params.id;
    const address = "Student";

    useEffect(() => {
        dispatch(getUserDetails(studentID, address));
    }, [dispatch, studentID]);

    useEffect(() => {
        if (userDetails && userDetails.sclassName && userDetails.sclassName._id !== undefined) {
            dispatch(getSubjectList(userDetails.sclassName._id, "ClassSubjects"));
        }
    }, [dispatch, userDetails]);

    if (response) { console.log(response); }
    else if (error) { console.log(error); }

    const [sclassName, setSclassName] = useState('');
    const [studentSchool, setStudentSchool] = useState('');
    const [subjectMarks, setSubjectMarks] = useState([]);
    const [subjectAttendance, setSubjectAttendance] = useState([]);

    const [openStates, setOpenStates] = useState({});
    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");
    const [value, setValue] = useState('1');
    const [selectedSection, setSelectedSection] = useState('table');

    const handleOpen = (subId) => {
        setOpenStates((prevState) => ({
            ...prevState,
            [subId]: !prevState[subId],
        }));
    };

    const handleChange = (event, newValue) => setValue(newValue);
    const handleSectionChange = (event, newSection) => {
        if (newSection !== null) setSelectedSection(newSection);
    };

    useEffect(() => {
        if (userDetails) {
            setSclassName(userDetails.sclassName || '');
            setStudentSchool(userDetails.school || '');
            setSubjectMarks(Array.isArray(userDetails.examResult) ? userDetails.examResult : []);
            setSubjectAttendance(Array.isArray(userDetails.attendance) ? userDetails.attendance : []);
        }
    }, [userDetails]);

    const deleteHandler = async () => {
        const deleted = await dispatch(deleteUser(studentID, "Student"));
        if (deleted) {
            navigate("/Admin/students");
        } else {
            setMessage("Student could not be deleted. Please try again.");
            setShowPopup(true);
        }
    };

    const removeHandler = (id, deladdress) => {
        dispatch(removeStuff(id, deladdress)).then(() => {
            dispatch(getUserDetails(studentID, address));
        });
    };

    const removeSubAttendance = (subId) => {
        dispatch(updateStudentFields(studentID, { subId }, "RemoveStudentSubAtten")).then(() => {
            dispatch(getUserDetails(studentID, address));
        });
    };

    const overallAttendancePercentage = calculateOverallAttendancePercentage(subjectAttendance);
    const overallAbsentPercentage = Math.max(0, 100 - overallAttendancePercentage);

    const chartData = [
        { name: 'Present', value: Number(overallAttendancePercentage.toFixed(1)) },
        { name: 'Absent', value: Number(overallAbsentPercentage.toFixed(1)) }
    ];

    const subjectData = Object.entries(groupAttendanceBySubject(subjectAttendance)).map(([subName, { present, sessions }]) => ({
        subject: subName,
        attendancePercentage: calculateSubjectAttendancePercentage(present, sessions),
        totalClasses: sessions,
        attendedClasses: present
    }));

    const initial = userDetails?.name ? String(userDetails.name).charAt(0).toUpperCase() : 'S';

    return (
        <Box sx={{ pb: 4 }}>
            <PageHeader
                showBack
                backTo="/Admin/students"
                title={userDetails?.name || "Student Profile"}
                subtitle={`Roll No: ${userDetails?.rollNum || 'N/A'} • Class: ${sclassName?.sclassName || 'N/A'}`}
                icon={<PersonOutline />}
                actions={
                    <>
                        <Button
                            variant="outlined"
                            startIcon={<FactCheckOutlined fontSize="small" />}
                            onClick={() => navigate("/Admin/students/student/attendance/" + studentID)}
                        >
                            Take Attendance
                        </Button>
                        <Button
                            variant="contained"
                            startIcon={<GradingOutlined fontSize="small" />}
                            onClick={() => navigate("/Admin/students/student/marks/" + studentID)}
                        >
                            Provide Marks
                        </Button>
                    </>
                }
            />

            {loading ? (
                <LoadingState message="Loading student profile..." />
            ) : error || response ? (
                <Alert severity="error" sx={{ m: 3 }}>{typeof error === 'string' ? error : typeof response === 'string' ? response : 'Student details could not be loaded.'}</Alert>
            ) : (
                <Paper
                    elevation={0}
                    sx={{
                        borderRadius: '16px',
                        border: `1px solid ${theme.palette.divider}`,
                        backgroundColor: 'background.paper',
                        overflow: 'hidden',
                    }}
                >
                    <TabContext value={value}>
                        <Box sx={{ borderBottom: `1px solid ${theme.palette.divider}`, px: 2 }}>
                            <TabList onChange={handleChange} variant="scrollable" scrollButtons="auto">
                                <Tab label="Profile Overview" value="1" />
                                <Tab label="Attendance" value="2" />
                                <Tab label="Exam Marks" value="3" />
                            </TabList>
                        </Box>

                        <TabPanel value="1" sx={{ p: { xs: 2, sm: 3.5 } }}>
                            <Grid container spacing={3} alignItems="stretch">
                                <Grid item xs={12} md={7}>
                                    <Paper
                                        elevation={0}
                                        sx={{
                                            p: 3,
                                            height: '100%',
                                            borderRadius: '16px',
                                            border: `1px solid ${theme.palette.divider}`,
                                        }}
                                    >
                                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5, flexWrap: 'wrap', gap: 2 }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                                <Avatar
                                                    sx={{
                                                        width: 60,
                                                        height: 60,
                                                        borderRadius: '14px',
                                                        background: 'linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)',
                                                        fontWeight: 700,
                                                        fontSize: '1.4rem',
                                                    }}
                                                >
                                                    {initial}
                                                </Avatar>
                                                <Box>
                                                    <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                                        {userDetails?.name || 'Student'}
                                                    </Typography>
                                                    <Chip
                                                        label={`Roll #${userDetails?.rollNum || 'N/A'}`}
                                                        size="small"
                                                        color="primary"
                                                        variant="outlined"
                                                        sx={{ mt: 0.5 }}
                                                    />
                                                </Box>
                                            </Box>
                                            <Button
                                                size="small"
                                                color="error"
                                                variant="outlined"
                                                startIcon={<DeleteIcon fontSize="small" />}
                                                onClick={deleteHandler}
                                            >
                                                Delete
                                            </Button>
                                        </Box>

                                        <Divider sx={{ my: 2 }} />

                                        <Grid container spacing={2}>
                                            {[
                                                { label: 'Roll Number', val: userDetails?.rollNum || 'N/A', icon: <BadgeOutlined fontSize="small" /> },
                                                { label: 'Class', val: sclassName?.sclassName || 'N/A', icon: <ClassOutlined fontSize="small" /> },
                                                { label: 'Institution', val: studentSchool?.schoolName || 'N/A', icon: <SchoolOutlined fontSize="small" /> },
                                                { label: 'Attendance Rate', val: `${overallAttendancePercentage.toFixed(1)}%`, icon: <FactCheckOutlined fontSize="small" /> },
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

                                <Grid item xs={12} md={5}>
                                    <Paper
                                        elevation={0}
                                        sx={{
                                            p: 3,
                                            height: '100%',
                                            borderRadius: '16px',
                                            border: `1px solid ${theme.palette.divider}`,
                                            display: 'flex',
                                            flexDirection: 'column',
                                            justifyContent: 'center',
                                        }}
                                    >
                                        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, textAlign: 'center' }}>
                                            Overall Attendance Breakdown
                                        </Typography>
                                        {subjectAttendance.length > 0 ? (
                                            <CustomPieChart data={chartData} height={220} />
                                        ) : (
                                            <EmptyState compact icon={<FactCheckOutlined />} title="No Attendance Yet" description="Attendance breakdown will appear once sessions are recorded." />
                                        )}
                                    </Paper>
                                </Grid>
                            </Grid>
                        </TabPanel>

                        <TabPanel value="2" sx={{ p: { xs: 2, sm: 3.5 } }}>
                            {subjectAttendance.length === 0 ? (
                                <EmptyState
                                    compact
                                    icon={<FactCheckOutlined />}
                                    title="No Attendance Records"
                                    description="Mark attendance for this student to track subject-wise presence."
                                    action={
                                        <Button variant="contained" startIcon={<Add />} onClick={() => navigate("/Admin/students/student/attendance/" + studentID)}>
                                            Add Attendance
                                        </Button>
                                    }
                                />
                            ) : (
                                <Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5, flexWrap: 'wrap', gap: 1.5 }}>
                                        <Stack direction="row" spacing={1.5} alignItems="center">
                                            <Chip
                                                label={`Overall Attendance: ${overallAttendancePercentage.toFixed(1)}%`}
                                                color={overallAttendancePercentage >= 75 ? 'success' : 'warning'}
                                            />
                                            <ToggleButtonGroup value={selectedSection} exclusive onChange={handleSectionChange} size="small" color="primary">
                                                <ToggleButton value="table"><TableChartOutlined fontSize="small" sx={{ mr: 0.5 }} /> Table</ToggleButton>
                                                <ToggleButton value="chart"><InsertChartOutlined fontSize="small" sx={{ mr: 0.5 }} /> Chart</ToggleButton>
                                            </ToggleButtonGroup>
                                        </Stack>

                                        <Stack direction="row" spacing={1}>
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                color="error"
                                                startIcon={<DeleteIcon fontSize="small" />}
                                                onClick={() => removeHandler(studentID, "RemoveStudentAtten")}
                                            >
                                                Clear All
                                            </Button>
                                            <Button
                                                size="small"
                                                variant="contained"
                                                startIcon={<Add fontSize="small" />}
                                                onClick={() => navigate("/Admin/students/student/attendance/" + studentID)}
                                            >
                                                Add Attendance
                                            </Button>
                                        </Stack>
                                    </Box>

                                    {selectedSection === 'table' ? (
                                        <Paper elevation={0} sx={{ borderRadius: '14px', border: `1px solid ${theme.palette.divider}`, overflow: 'hidden' }}>
                                            <Table>
                                                <TableHead>
                                                    <StyledTableRow>
                                                        <StyledTableCell>Subject</StyledTableCell>
                                                        <StyledTableCell>Present</StyledTableCell>
                                                        <StyledTableCell>Total Sessions</StyledTableCell>
                                                        <StyledTableCell>Percentage</StyledTableCell>
                                                        <StyledTableCell align="center">Actions</StyledTableCell>
                                                    </StyledTableRow>
                                                </TableHead>
                                                {Object.entries(groupAttendanceBySubject(subjectAttendance)).map(([subName, { present, allData, subId, sessions }], index) => {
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
                                                                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, flexWrap: 'wrap' }}>
                                                                        <Button size="small" variant="outlined" onClick={() => handleOpen(subId)}>
                                                                            {openStates[subId] ? <KeyboardArrowUp fontSize="small" /> : <KeyboardArrowDown fontSize="small" />} Logs
                                                                        </Button>
                                                                        <Button
                                                                            size="small"
                                                                            variant="contained"
                                                                            onClick={() => navigate(`/Admin/subject/student/attendance/${studentID}/${subId}`)}
                                                                        >
                                                                            Update
                                                                        </Button>
                                                                        <Tooltip title="Clear subject attendance">
                                                                            <IconButton size="small" color="error" onClick={() => removeSubAttendance(subId)}>
                                                                                <DeleteIcon fontSize="small" />
                                                                            </IconButton>
                                                                        </Tooltip>
                                                                    </Box>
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
                                    ) : (
                                        <CustomBarChart chartData={subjectData} dataKey="attendancePercentage" />
                                    )}
                                </Box>
                            )}
                        </TabPanel>

                        <TabPanel value="3" sx={{ p: { xs: 2, sm: 3.5 } }}>
                            {subjectMarks.length === 0 ? (
                                <EmptyState
                                    compact
                                    icon={<GradingOutlined />}
                                    title="No Exam Marks Recorded"
                                    description="Enter subject exam marks for this student."
                                    action={
                                        <Button variant="contained" startIcon={<Add />} onClick={() => navigate("/Admin/students/student/marks/" + studentID)}>
                                            Add Marks
                                        </Button>
                                    }
                                />
                            ) : (
                                <Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5, flexWrap: 'wrap', gap: 1.5 }}>
                                        <ToggleButtonGroup value={selectedSection} exclusive onChange={handleSectionChange} size="small" color="primary">
                                            <ToggleButton value="table"><TableChartOutlined fontSize="small" sx={{ mr: 0.5 }} /> Table</ToggleButton>
                                            <ToggleButton value="chart"><InsertChartOutlined fontSize="small" sx={{ mr: 0.5 }} /> Chart</ToggleButton>
                                        </ToggleButtonGroup>

                                        <Button
                                            size="small"
                                            variant="contained"
                                            startIcon={<Add fontSize="small" />}
                                            onClick={() => navigate("/Admin/students/student/marks/" + studentID)}
                                        >
                                            Add Marks
                                        </Button>
                                    </Box>

                                    {selectedSection === 'table' ? (
                                        <Paper elevation={0} sx={{ borderRadius: '14px', border: `1px solid ${theme.palette.divider}`, overflow: 'hidden' }}>
                                            <Table>
                                                <TableHead>
                                                    <StyledTableRow>
                                                        <StyledTableCell>Subject</StyledTableCell>
                                                        <StyledTableCell>Marks Obtained</StyledTableCell>
                                                    </StyledTableRow>
                                                </TableHead>
                                                <TableBody>
                                                    {subjectMarks.map((result, index) => {
                                                        if (!result.subName) return null;
                                                        return (
                                                            <StyledTableRow key={index}>
                                                                <StyledTableCell sx={{ fontWeight: 600 }}>{result.subName.subName}</StyledTableCell>
                                                                <StyledTableCell>
                                                                    <Chip label={`${result.marksObtained} / 100`} size="small" color="primary" variant="outlined" />
                                                                </StyledTableCell>
                                                            </StyledTableRow>
                                                        );
                                                    })}
                                                </TableBody>
                                            </Table>
                                        </Paper>
                                    ) : (
                                        <CustomBarChart chartData={subjectMarks} dataKey="marksObtained" />
                                    )}
                                </Box>
                            )}
                        </TabPanel>
                    </TabContext>
                </Paper>
            )}
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Box>
    );
};

export default ViewStudent;
