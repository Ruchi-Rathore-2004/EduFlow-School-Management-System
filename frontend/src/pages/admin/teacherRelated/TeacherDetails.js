import React, { useEffect } from 'react';
import { getTeacherDetails } from '../../../redux/teacherRelated/teacherHandle';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Box, Paper, Grid, Typography, Avatar, Chip, Divider, useTheme, alpha } from '@mui/material';
import SupervisorAccountOutlinedIcon from '@mui/icons-material/SupervisorAccountOutlined';
import ClassOutlinedIcon from '@mui/icons-material/ClassOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import EventNoteOutlinedIcon from '@mui/icons-material/EventNoteOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import PageHeader from '../../../components/ui/PageHeader';
import LoadingState from '../../../components/ui/LoadingState';

const TeacherDetails = () => {
    const theme = useTheme();
    const navigate = useNavigate();
    const params = useParams();
    const dispatch = useDispatch();
    const { loading, teacherDetails, error } = useSelector((state) => state.teacher);

    const teacherID = params.id;

    useEffect(() => {
        dispatch(getTeacherDetails(teacherID));
    }, [dispatch, teacherID]);

    if (error) {
        console.log(error);
    }

    const isSubjectNamePresent = teacherDetails?.teachSubject?.subName;

    const handleAddSubject = () => {
        navigate(`/Admin/teachers/choosesubject/${teacherDetails?.teachSclass?._id}/${teacherDetails?._id}`);
    };

    const initial = teacherDetails?.name ? String(teacherDetails.name).charAt(0).toUpperCase() : 'T';

    return (
        <Box sx={{ pb: 4 }}>
            <PageHeader
                showBack
                backTo="/Admin/teachers"
                title="Teacher Profile"
                subtitle="Faculty assignment, subject allocation, and contact information."
                icon={<SupervisorAccountOutlinedIcon />}
                actions={
                    !isSubjectNamePresent && !loading && (
                        <Button variant="contained" onClick={handleAddSubject}>
                            Assign Subject
                        </Button>
                    )
                }
            />

            {loading ? (
                <LoadingState message="Loading teacher profile..." />
            ) : (
                <Paper
                    elevation={0}
                    sx={{
                        maxWidth: 820,
                        mx: 'auto',
                        p: { xs: 3, sm: 4 },
                        borderRadius: '20px',
                        border: `1px solid ${theme.palette.divider}`,
                        backgroundColor: 'background.paper',
                    }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5, mb: 3.5, flexWrap: 'wrap' }}>
                        <Avatar
                            sx={{
                                width: 72,
                                height: 72,
                                borderRadius: '16px',
                                background: 'linear-gradient(135deg, #3b82f6 0%, #4f46e5 100%)',
                                fontSize: '1.75rem',
                                fontWeight: 700,
                            }}
                        >
                            {initial}
                        </Avatar>
                        <Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, flexWrap: 'wrap' }}>
                                <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                    {teacherDetails?.name || 'Teacher'}
                                </Typography>
                                <Chip label="Faculty" size="small" color="primary" variant="outlined" />
                            </Box>
                            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                                Assigned to {teacherDetails?.teachSclass?.sclassName || 'N/A'}
                            </Typography>
                        </Box>
                    </Box>

                    <Divider sx={{ mb: 3 }} />

                    <Grid container spacing={2.5}>
                        {[
                            {
                                label: 'Class Assigned',
                                value: teacherDetails?.teachSclass?.sclassName || 'N/A',
                                icon: <ClassOutlinedIcon />,
                                color: '#4f46e5',
                            },
                            {
                                label: 'Email',
                                value: teacherDetails?.email || 'N/A',
                                icon: <EmailOutlinedIcon />,
                                color: '#3b82f6',
                            },
                            {
                                label: 'Subject Taught',
                                value: isSubjectNamePresent || 'Not Assigned',
                                icon: <MenuBookOutlinedIcon />,
                                color: '#10b981',
                            },
                            {
                                label: 'Planned Sessions',
                                value: teacherDetails?.teachSubject?.sessions ?? 'N/A',
                                icon: <EventNoteOutlinedIcon />,
                                color: '#6366f1',
                            },
                        ].map((item) => (
                            <Grid item xs={12} sm={6} key={item.label}>
                                <Paper
                                    elevation={0}
                                    sx={{
                                        p: 2.25,
                                        borderRadius: '14px',
                                        border: `1px solid ${theme.palette.divider}`,
                                        backgroundColor: alpha(item.color, 0.04),
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 2,
                                    }}
                                >
                                    <Box
                                        sx={{
                                            width: 40,
                                            height: 40,
                                            borderRadius: '10px',
                                            backgroundColor: alpha(item.color, 0.12),
                                            color: item.color,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                        }}
                                    >
                                        {item.icon}
                                    </Box>
                                    <Box sx={{ minWidth: 0 }}>
                                        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, textTransform: 'uppercase' }}>
                                            {item.label}
                                        </Typography>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary' }} noWrap>
                                            {item.value}
                                        </Typography>
                                    </Box>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Paper>
            )}
        </Box>
    );
};

export default TeacherDetails;
