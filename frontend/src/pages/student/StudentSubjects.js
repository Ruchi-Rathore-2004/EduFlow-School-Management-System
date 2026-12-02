import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getSubjectList } from '../../redux/sclassRelated/sclassHandle';
import { Container, Paper, Typography, Box, Button, Grid, Chip, useTheme, alpha } from '@mui/material';
import { getUserDetails } from '../../redux/userRelated/userHandle';
import CustomBarChart from '../../components/CustomBarChart';
import TableTemplate from '../../components/TableTemplate';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DescriptionIcon from '@mui/icons-material/Description';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import GradingOutlinedIcon from '@mui/icons-material/GradingOutlined';
import { exportToPDF, exportToExcel } from '../../utils/exportUtils';
import PageHeader from '../../components/ui/PageHeader';
import EmptyState from '../../components/ui/EmptyState';
import LoadingState from '../../components/ui/LoadingState';

const StudentSubjects = () => {
    const theme = useTheme();
    const dispatch = useDispatch();
    const { subjectsList } = useSelector((state) => state.sclass);
    const { userDetails, currentUser, loading, error } = useSelector((state) => state.user);

    useEffect(() => {
        if (currentUser?._id) {
            dispatch(getUserDetails(currentUser._id, "Student"));
        }
    }, [dispatch, currentUser?._id]);

    if (error) { console.log(error); }

    const [subjectMarks, setSubjectMarks] = useState([]);

    useEffect(() => {
        if (userDetails) {
            setSubjectMarks(Array.isArray(userDetails.examResult) ? userDetails.examResult : []);
        }
    }, [userDetails]);

    useEffect(() => {
        if (currentUser?.sclassName?._id) {
            dispatch(getSubjectList(currentUser.sclassName._id, "ClassSubjects"));
        }
    }, [dispatch, currentUser?.sclassName?._id]);

    const columns = [
        { id: 'subject', label: 'Subject Name', minWidth: 180 },
        { id: 'marks', label: 'Marks Obtained', minWidth: 120 },
    ];

    const rows = Array.isArray(subjectMarks) ? subjectMarks.map((result, idx) => ({
        subject: result.subName?.subName || 'Subject',
        marks: result.marksObtained,
        id: result._id || idx,
    })) : [];

    const handleExportPDF = () => {
        exportToPDF('Exam_Results', columns, rows, 'Student_Exam_Results.pdf');
    };

    const handleExportExcel = () => {
        const exportData = rows.map(r => ({ Subject: r.subject, Marks: r.marks }));
        exportToExcel(exportData, 'Student_Exam_Results.xlsx');
    };

    return (
        <Container maxWidth="xl" disableGutters sx={{ pb: 4 }}>
            <PageHeader
                title="Subjects & Academic Marks"
                subtitle={`Class ${currentUser?.sclassName?.sclassName || ''} curriculum, exam scores, and performance analytics.`}
                icon={<MenuBookOutlinedIcon />}
                actions={
                    rows.length > 0 && (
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
                <LoadingState message="Loading subjects & grades..." />
            ) : rows.length > 0 ? (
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
                            Performance Score Distribution
                        </Typography>
                        <CustomBarChart chartData={subjectMarks} dataKey="marksObtained" />
                    </Paper>

                    <TableTemplate showActions={false} columns={columns} rows={rows} title="Student Academic Results" />
                </Box>
            ) : (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <EmptyState
                        compact
                        icon={<GradingOutlinedIcon />}
                        title="No Exam Marks Published Yet"
                        description="Your faculty has not posted exam scores yet. Your enrolled class subjects are listed below."
                    />

                    {Array.isArray(subjectsList) && subjectsList.length > 0 && (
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
                                Enrolled Curriculum Subjects
                            </Typography>
                            <Grid container spacing={2}>
                                {subjectsList.map((sub, idx) => (
                                    <Grid item xs={12} sm={6} md={4} key={sub._id || idx}>
                                        <Paper
                                            elevation={0}
                                            sx={{
                                                p: 2,
                                                borderRadius: '12px',
                                                border: `1px solid ${theme.palette.divider}`,
                                                backgroundColor: alpha(theme.palette.primary.main, 0.04),
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center',
                                            }}
                                        >
                                            <Box>
                                                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                                    {sub.subName}
                                                </Typography>
                                                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                                    Code: {sub.subCode}
                                                </Typography>
                                            </Box>
                                            <Chip label={`${sub.sessions || 0} sessions`} size="small" variant="outlined" />
                                        </Paper>
                                    </Grid>
                                ))}
                            </Grid>
                        </Paper>
                    )}
                </Box>
            )}
        </Container>
    );
};

export default StudentSubjects;
