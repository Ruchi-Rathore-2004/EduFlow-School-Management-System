import React, { useEffect, useState } from 'react';
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import { Box, Button, Collapse, Paper, Table, TableBody, TableHead, Typography, Container, CircularProgress, Chip, Stack } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { getUserDetails } from '../../redux/userRelated/userHandle';
import { calculateOverallAttendancePercentage, calculateSubjectAttendancePercentage, groupAttendanceBySubject } from '../../components/attendanceCalculator';
import CustomBarChart from '../../components/CustomBarChart';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DescriptionIcon from '@mui/icons-material/Description';
import { StyledTableCell, StyledTableRow } from '../../components/styles';
import { exportToPDF, exportToExcel } from '../../utils/exportUtils';

const ViewStdAttendance = () => {
    const dispatch = useDispatch();
    const [openStates, setOpenStates] = useState({});

    const handleOpen = (subId) => {
        setOpenStates((prevState) => ({
            ...prevState,
            [subId]: !prevState[subId],
        }));
    };

    const { userDetails, currentUser, loading, response, error } = useSelector((state) => state.user);

    useEffect(() => {
        if (currentUser?._id) {
            dispatch(getUserDetails(currentUser._id, "Student"));
        }
    }, [dispatch, currentUser?._id]);

    if (error) { console.log(error); }

    const [subjectAttendance, setSubjectAttendance] = useState([]);

    useEffect(() => {
        if (userDetails) {
            setSubjectAttendance(userDetails.attendance || []);
        }
    }, [userDetails]);

    const attendanceBySubject = groupAttendanceBySubject(subjectAttendance);
    const overallAttendancePercentage = calculateOverallAttendancePercentage(subjectAttendance);

    const subjectData = Object.entries(attendanceBySubject).map(([subName, { present, sessions }]) => {
        const subjectAttendancePercentage = calculateSubjectAttendancePercentage(present, sessions);
        return {
            subject: subName,
            attendancePercentage: subjectAttendancePercentage,
            totalClasses: sessions,
            attendedClasses: present
        };
    });

    const columns = [
        { id: 'subject', label: 'Subject' },
        { id: 'present', label: 'Present' },
        { id: 'sessions', label: 'Total Sessions' },
        { id: 'percentage', label: 'Attendance %' },
    ];

    const exportRows = Object.entries(attendanceBySubject).map(([subName, { present, sessions }]) => ({
        subject: subName,
        present,
        sessions,
        percentage: `${calculateSubjectAttendancePercentage(present, sessions)}%`,
    }));

    const handleExportPDF = () => {
        exportToPDF('Attendance_Report', columns, exportRows, 'My_Attendance_Report.pdf');
    };

    const handleExportExcel = () => {
        exportToExcel(exportRows, 'My_Attendance_Report.xlsx');
    };

    return (
        <Container maxWidth="xl" sx={{ pb: 4 }}>
            {loading ? (
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', py: 8, gap: 2 }}>
                    <CircularProgress size={32} />
                    <Typography variant="body1" sx={{ color: 'text.secondary', fontWeight: 600 }}>Loading Attendance Records...</Typography>
                </Box>
            ) : subjectAttendance && Array.isArray(subjectAttendance) && subjectAttendance.length > 0 ? (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <Paper elevation={0} sx={{ p: 3, borderRadius: '16px', border: '1px solid #e2e8f0', backgroundColor: 'background.paper', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                        <Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <Typography variant="h6" sx={{ fontWeight: 800 }}>My Attendance Analytics</Typography>
                                <Chip
                                    label={`Overall: ${overallAttendancePercentage.toFixed(2)}%`}
                                    color={overallAttendancePercentage >= 75 ? "success" : "warning"}
                                    sx={{ fontWeight: 700 }}
                                />
                            </Box>
                            <Typography variant="caption" sx={{ color: 'text.secondary' }}>Track your subject-wise presence and class attendance logs.</Typography>
                        </Box>

                        <Stack direction="row" spacing={1}>
                            <Button size="small" variant="outlined" startIcon={<PictureAsPdfIcon fontSize="small" color="error" />} onClick={handleExportPDF}>Export PDF</Button>
                            <Button size="small" variant="outlined" startIcon={<DescriptionIcon fontSize="small" color="success" />} onClick={handleExportExcel}>Export Excel</Button>
                        </Stack>
                    </Paper>

                    <Paper elevation={0} sx={{ p: 3, borderRadius: '16px', border: '1px solid #e2e8f0', backgroundColor: 'background.paper' }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 2 }}>Subject Attendance Percentage Bar Chart</Typography>
                        <CustomBarChart chartData={subjectData} dataKey="attendancePercentage" />
                    </Paper>

                    <Paper elevation={0} sx={{ borderRadius: '16px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
                        <Table>
                            <TableHead>
                                <StyledTableRow>
                                    <StyledTableCell>Subject</StyledTableCell>
                                    <StyledTableCell>Present</StyledTableCell>
                                    <StyledTableCell>Total Sessions</StyledTableCell>
                                    <StyledTableCell>Attendance Percentage</StyledTableCell>
                                    <StyledTableCell align="center">Details</StyledTableCell>
                                </StyledTableRow>
                            </TableHead>
                            {Object.entries(attendanceBySubject).map(([subName, { present, allData, subId, sessions }], index) => {
                                const subjectAttendancePercentage = calculateSubjectAttendancePercentage(present, sessions);
                                return (
                                    <TableBody key={index}>
                                        <StyledTableRow>
                                            <StyledTableCell>{subName}</StyledTableCell>
                                            <StyledTableCell>{present}</StyledTableCell>
                                            <StyledTableCell>{sessions}</StyledTableCell>
                                            <StyledTableCell>{subjectAttendancePercentage}%</StyledTableCell>
                                            <StyledTableCell align="center">
                                                <Button size="small" variant="outlined" onClick={() => handleOpen(subId)}>
                                                    {openStates[subId] ? <KeyboardArrowUp /> : <KeyboardArrowDown />} Details
                                                </Button>
                                            </StyledTableCell>
                                        </StyledTableRow>
                                        <StyledTableRow>
                                            <StyledTableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={5}>
                                                <Collapse in={openStates[subId]} timeout="auto" unmountOnExit>
                                                    <Box sx={{ margin: 2 }}>
                                                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Subject Session Logs</Typography>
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
                </Box>
            ) : (
                <Paper elevation={0} sx={{ p: 6, textAlign: 'center', borderRadius: '16px', border: '1px border-dashed #cbd5e1', backgroundColor: 'background.paper' }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>No Attendance Records Found</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>Attendance will appear here once recorded by your class faculty.</Typography>
                </Paper>
            )}
        </Container>
    );
};

export default ViewStdAttendance;