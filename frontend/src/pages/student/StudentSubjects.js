import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getSubjectList } from '../../redux/sclassRelated/sclassHandle';
import { Container, Paper, Typography, Box, Button, CircularProgress } from '@mui/material';
import { getUserDetails } from '../../redux/userRelated/userHandle';
import CustomBarChart from '../../components/CustomBarChart';
import TableTemplate from '../../components/TableTemplate';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DescriptionIcon from '@mui/icons-material/Description';
import { exportToPDF, exportToExcel } from '../../utils/exportUtils';

const StudentSubjects = () => {
    const dispatch = useDispatch();
    const { subjectsList, sclassDetails } = useSelector((state) => state.sclass);
    const { userDetails, currentUser, loading, response, error } = useSelector((state) => state.user);

    useEffect(() => {
        if (currentUser?._id) {
            dispatch(getUserDetails(currentUser._id, "Student"));
        }
    }, [dispatch, currentUser?._id]);

    if (error) { console.log(error); }

    const [subjectMarks, setSubjectMarks] = useState([]);

    useEffect(() => {
        if (userDetails) {
            setSubjectMarks(userDetails.examResult || []);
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

    const rows = Array.isArray(subjectMarks) ? subjectMarks.map((result) => ({
        subject: result.subName?.subName || 'Subject',
        marks: result.marksObtained,
        id: result._id || Math.random(),
    })) : [];

    const EmptyButtonHaver = () => null;

    const handleExportPDF = () => {
        exportToPDF('Exam_Results', columns, rows, 'Student_Exam_Results.pdf');
    };

    const handleExportExcel = () => {
        const exportData = rows.map(r => ({ Subject: r.subject, Marks: r.marks }));
        exportToExcel(exportData, 'Student_Exam_Results.xlsx');
    };

    return (
        <Container maxWidth="xl" sx={{ pb: 4 }}>
            {loading ? (
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', py: 8, gap: 2 }}>
                    <CircularProgress size={32} />
                    <Typography variant="body1" sx={{ color: 'text.secondary', fontWeight: 600 }}>Loading Performance & Grades...</Typography>
                </Box>
            ) : rows.length > 0 ? (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <Paper elevation={0} sx={{ p: 3, borderRadius: '16px', border: '1px solid #e2e8f0', backgroundColor: 'background.paper', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box>
                            <Typography variant="h6" sx={{ fontWeight: 800 }}>Student Academic Performance</Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary' }}>View subject grades, chart analytics, and export reports.</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            <Button size="small" variant="outlined" startIcon={<PictureAsPdfIcon fontSize="small" color="error" />} onClick={handleExportPDF}>PDF Report</Button>
                            <Button size="small" variant="outlined" startIcon={<DescriptionIcon fontSize="small" color="success" />} onClick={handleExportExcel}>Excel Sheet</Button>
                        </Box>
                    </Paper>

                    <Paper elevation={0} sx={{ p: 3, borderRadius: '16px', border: '1px solid #e2e8f0', backgroundColor: 'background.paper' }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 2 }}>Performance Score Bar Chart</Typography>
                        <CustomBarChart chartData={subjectMarks} dataKey="marksObtained" />
                    </Paper>

                    <TableTemplate buttonHaver={EmptyButtonHaver} columns={columns} rows={rows} title="Student Academic Results" />
                </Box>
            ) : (
                <Paper elevation={0} sx={{ p: 4, borderRadius: '16px', border: '1px solid #e2e8f0', textAlign: 'center', backgroundColor: 'background.paper' }}>
                    <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>Class Curriculum & Enrolled Subjects</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                        No exam marks have been posted yet by your faculty.
                    </Typography>
                    {Array.isArray(subjectsList) && subjectsList.map((sub, idx) => (
                        <Paper key={idx} elevation={0} sx={{ p: 1.5, my: 1, backgroundColor: 'rgba(99, 102, 241, 0.05)', borderRadius: '10px' }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{sub.subName} ({sub.subCode})</Typography>
                        </Paper>
                    ))}
                </Paper>
            )}
        </Container>
    );
};

export default StudentSubjects;