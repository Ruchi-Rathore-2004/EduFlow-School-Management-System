import React, { useEffect, useState } from 'react';
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import {
    Box, Button, Collapse, Paper, Table, TableBody, TableHead, Typography,
    Container, Chip, useTheme
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { getUserDetails } from '../../redux/userRelated/userHandle';
import { calculateOverallAttendancePercentage, calculateSubjectAttendancePercentage, groupAttendanceBySubject } from '../../components/attendanceCalculator';
import CustomBarChart from '../../components/CustomBarChart';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DescriptionIcon from '@mui/icons-material/Description';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';
import { StyledTableCell, StyledTableRow } from '../../components/styles';
import { exportToPDF, exportToExcel } from '../../utils/exportUtils';
import PageHeader from '../../components/ui/PageHeader';
import EmptyState from '../../components/ui/EmptyState';
import LoadingState from '../../components/ui/LoadingState';

const ViewStdAttendance = () => {
    const theme = useTheme();
    const dispatch = useDispatch();
    const [openStates, setOpenStates] = useState({});

    const handleOpen = (subId) => {
        setOpenStates((prevState) => ({
            ...prevState,
            [subId]: !prevState[subId],
        }));
    };

    const { userDetails, currentUser, loading, error } = useSelector((state) => state.user);

    useEffect(() => {
        if (currentUser?._id) {
            dispatch(getUserDetails(currentUser._id, "Student"));
        }
    }, [dispatch, currentUser?._id]);

    if (error) { console.log(error); }

    const [subjectAttendance, setSubjectAttendance] = useState([]);

    useEffect(() => {
        if (userDetails) {
            setSubjectAttendance(Array.isArray(userDetails.attendance) ? userDetails.attendance : []);
        }
    }, [userDetails]);

    const attendanceBySubject = groupAttendanceBySubject(subjectAttendance);
    const overallAttendancePercentage = calculateOverallAttendancePercentage(subjectAttendance);

    const subjectData = Object.entries(attendanceBySubject).map(([subName, { present, sessions }]) => ({
        subject: subName,
        attendancePercentage: calculateSubjectAttendancePercentage(present, sessions),
        totalClasses: sessions,
        attendedClasses: present
    }));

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
        <Container maxWidth="xl" disableGutters sx={{ pb: 4 }}>
            <PageHeader
                title="My Attendance Analytics"
                subtitle="Track your subject-wise presence and inspect individual session logs."
                icon={<FactCheckOutlinedIcon />}
                accentColor="#10b981"
                badge={
                    subjectAttendance.length > 0 && (
                        <Chip
                            label={`Overall: ${overallAttendancePercentage.toFixed(1)}%`}
                            size="small"
                            color={overallAttendancePercentage >= 75 ? "success" : "warning"}
                        />
                    )
                }
                actions={
                    subjectAttendance.length > 0 && (
                        <>
                            <Button
                                size="small"
                                variant="outlined"
                                startIcon={<PictureAsPdfIcon fontSize="small" color="error" />}
                                onClick={handleExportPDF}
                            >
                                PDF Report
                            </Button>
                            <Button
                                size="small"
                                variant="outlined"
                                startIcon={<DescriptionIcon fontSize="small" color="success" />}
                                onClick={handleExportExcel}
                            >
                                Excel Sheet
                            </Button>
                        </>
                    )
                }
            />

            {loading ? (
                <LoadingState message="Loading attendance records..." />
            ) : subjectAttendance.length > 0 ? (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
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
                            Subject Attendance Percentage
                        </Typography>
                        <CustomBarChart chartData={subjectData} dataKey="attendancePercentage" />
                    </Paper>

                    <Paper
                        elevation={0}
                        sx={{
                            borderRadius: '16px',
                            border: `1px solid ${theme.palette.divider}`,
                            backgroundColor: 'background.paper',
                            overflowX: 'auto',
                        }}
                    >
                        <Table>
                            <TableHead>
                                <StyledTableRow>
                                    <StyledTableCell>Subject</StyledTableCell>
                                    <StyledTableCell>Present</StyledTableCell>
                                    <StyledTableCell>Total Sessions</StyledTableCell>
                                    <StyledTableCell>Attendance %</StyledTableCell>
                                    <StyledTableCell align="center">Details</StyledTableCell>
                                </StyledTableRow>
                            </TableHead>
                            {Object.entries(attendanceBySubject).map(([subName, { present, allData, subId, sessions }], index) => {
                                const subjectAttendancePercentage = calculateSubjectAttendancePercentage(present, sessions);
                                return (
                                    <TableBody key={index}>
                                        <StyledTableRow>
                                            <StyledTableCell sx={{ fontWeight: 600 }}>{subName}</StyledTableCell>
                                            <StyledTableCell>{present}</StyledTableCell>
                                            <StyledTableCell>{sessions}</StyledTableCell>
                                            <StyledTableCell>
                                                <Chip
                                                    label={`${subjectAttendancePercentage}%`}
                                                    size="small"
                                                    color={Number(subjectAttendancePercentage) >= 75 ? 'success' : 'warning'}
                                                    variant="outlined"
                                                />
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
                                                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                                                            Subject Session Logs
                                                        </Typography>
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
                <EmptyState
                    icon={<FactCheckOutlinedIcon fontSize="large" />}
                    title="No Attendance Records Found"
                    description="Your subject attendance logs will appear here once recorded by your class faculty."
                />
            )}
        </Container>
    );
};

export default ViewStdAttendance;
