import React, { useState, useEffect } from 'react';
import {
    Box, Paper, Typography, Grid, Chip, Button, Dialog, DialogTitle,
    DialogContent, DialogActions, TextField, MenuItem, CircularProgress, Stack
} from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import RoomIcon from '@mui/icons-material/Room';
import { useSelector, useDispatch } from 'react-redux';
import { getAllSclasses, getSubjectList } from '../redux/sclassRelated/sclassHandle';
import { getAllTeachers } from '../redux/teacherRelated/teacherHandle';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const TimetableComponent = () => {
    const dispatch = useDispatch();
    const { currentUser, currentRole } = useSelector(state => state.user);
    const { sclassesList, subjectsList } = useSelector(state => state.sclass);
    const { teachersList } = useSelector(state => state.teacher);

    const [timetable, setTimetable] = useState([]);
    const [loading, setLoading] = useState(false);
    const [openDialog, setOpenDialog] = useState(false);

    const schoolId = currentUser?.school?._id || currentUser?.school || currentUser?._id;
    const classId = currentUser?.sclassName?._id || currentUser?.teachSclass?._id;

    // Form State
    const [selectedClass, setSelectedClass] = useState(classId || '');
    const [selectedSubject, setSelectedSubject] = useState('');
    const [selectedTeacher, setSelectedTeacher] = useState('');
    const [selectedDay, setSelectedDay] = useState('Monday');
    const [timeSlot, setTimeSlot] = useState('09:00 AM - 10:00 AM');
    const [room, setRoom] = useState('Room 101');

    useEffect(() => {
        if (schoolId) {
            dispatch(getAllSclasses(schoolId, "Sclass"));
            dispatch(getAllTeachers(schoolId));
        }
    }, [schoolId, dispatch]);

    useEffect(() => {
        if (selectedClass) {
            dispatch(getSubjectList(selectedClass, "ClassSubjects"));
        }
    }, [selectedClass, dispatch]);

    const fetchTimetable = async () => {
        setLoading(true);
        try {
            const baseUrl = process.env.REACT_APP_BASE_URL || 'http://localhost:5000';
            const endpoint = classId ? `/Timetable/Class/${classId}` : `/Timetable/School/${schoolId}`;
            const res = await fetch(`${baseUrl}${endpoint}`);
            if (res.ok) {
                const data = await res.json();
                if (Array.isArray(data)) {
                    setTimetable(data);
                } else {
                    setTimetable([]);
                }
            }
        } catch (err) {
            console.error("Fetch timetable error:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTimetable();
    }, [schoolId, classId]);

    const handleAdd = async () => {
        if (!selectedClass || !selectedSubject || !selectedDay || !timeSlot) return;

        try {
            const baseUrl = process.env.REACT_APP_BASE_URL || 'http://localhost:5000';
            const res = await fetch(`${baseUrl}/Timetable`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    sclass: selectedClass,
                    subject: selectedSubject,
                    teacher: selectedTeacher || undefined,
                    school: schoolId,
                    day: selectedDay,
                    timeSlot,
                    room,
                })
            });
            if (res.ok) {
                setOpenDialog(false);
                fetchTimetable();
            }
        } catch (err) {
            console.error("Add timetable error:", err);
        }
    };

    const handleDelete = async (id) => {
        try {
            const baseUrl = process.env.REACT_APP_BASE_URL || 'http://localhost:5000';
            await fetch(`${baseUrl}/Timetable/${id}`, { method: 'DELETE' });
            setTimetable(prev => prev.filter(t => t._id !== id));
        } catch (err) {
            console.error("Delete timetable error:", err);
        }
    };

    return (
        <Box sx={{ pb: 4 }}>
            {/* Header Banner */}
            <Paper
                elevation={0}
                sx={{
                    p: 3,
                    mb: 3,
                    borderRadius: '16px',
                    border: '1px solid #e2e8f0',
                    backgroundColor: 'background.paper',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box sx={{ width: 44, height: 44, borderRadius: '12px', background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(99, 102, 241, 0.05) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <CalendarMonthIcon sx={{ color: '#4f46e5' }} />
                    </Box>
                    <Box>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary' }}>
                            Academic Schedule & Timetable
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            View weekly class routines, subject periods, and room allocations.
                        </Typography>
                    </Box>
                </Box>

                {currentRole === 'Admin' && (
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => setOpenDialog(true)}
                        sx={{ background: 'linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)' }}
                    >
                        Add Class Schedule
                    </Button>
                )}
            </Paper>

            {loading ? (
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', py: 8, gap: 2 }}>
                    <CircularProgress size={32} />
                    <Typography variant="body1" sx={{ color: 'text.secondary', fontWeight: 600 }}>Loading Timetable...</Typography>
                </Box>
            ) : (
                <Grid container spacing={3}>
                    {days.map((day) => {
                        const dayItems = timetable.filter(item => item.day === day);
                        return (
                            <Grid item xs={12} md={6} lg={4} key={day}>
                                <Paper
                                    elevation={0}
                                    sx={{
                                        p: 2.5,
                                        height: '100%',
                                        borderRadius: '16px',
                                        border: '1px solid #e2e8f0',
                                        backgroundColor: 'background.paper',
                                    }}
                                >
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2, pb: 1, borderBottom: '2px solid #6366f1' }}>
                                        <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'text.primary' }}>
                                            {day}
                                        </Typography>
                                        <Chip label={`${dayItems.length} Sessions`} size="small" sx={{ fontSize: '0.7rem', fontWeight: 700 }} />
                                    </Box>

                                    {dayItems.length === 0 ? (
                                        <Typography variant="body2" sx={{ color: 'text.secondary', fontStyle: 'italic', py: 2, textAlign: 'center' }}>
                                            No sessions scheduled
                                        </Typography>
                                    ) : (
                                        <Stack spacing={1.5}>
                                            {dayItems.map((item) => (
                                                <Paper
                                                    key={item._id}
                                                    elevation={0}
                                                    sx={{
                                                        p: 1.8,
                                                        borderRadius: '12px',
                                                        backgroundColor: 'rgba(99, 102, 241, 0.05)',
                                                        border: '1px solid rgba(99, 102, 241, 0.15)',
                                                        position: 'relative',
                                                    }}
                                                >
                                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                        <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#4f46e5' }}>
                                                            {item.subject?.subName || 'Subject'}
                                                        </Typography>
                                                        {currentRole === 'Admin' && (
                                                            <Button
                                                                size="small"
                                                                onClick={() => handleDelete(item._id)}
                                                                sx={{ minWidth: 0, p: 0.3, color: '#ef4444' }}
                                                            >
                                                                <DeleteIcon fontSize="small" />
                                                            </Button>
                                                        )}
                                                    </Box>

                                                    <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.5 }}>
                                                        Class: {item.sclass?.sclassName || 'N/A'} • Teacher: {item.teacher?.name || 'Assigned Staff'}
                                                    </Typography>

                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 1, pt: 1, borderTop: '1px dashed #cbd5e1' }}>
                                                        <Chip
                                                            icon={<AccessTimeIcon sx={{ fontSize: '14px !important' }} />}
                                                            label={item.timeSlot}
                                                            size="small"
                                                            sx={{ fontSize: '0.7rem', height: 22 }}
                                                        />
                                                        <Chip
                                                            icon={<RoomIcon sx={{ fontSize: '14px !important' }} />}
                                                            label={item.room}
                                                            size="small"
                                                            variant="outlined"
                                                            sx={{ fontSize: '0.7rem', height: 22 }}
                                                        />
                                                    </Box>
                                                </Paper>
                                            ))}
                                        </Stack>
                                    )}
                                </Paper>
                            </Grid>
                        );
                    })}
                </Grid>
            )}

            {/* Add Schedule Dialog for Admin */}
            <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="xs" fullWidth>
                <DialogTitle sx={{ fontWeight: 800 }}>Add Class Schedule</DialogTitle>
                <DialogContent>
                    <Stack spacing={2} sx={{ mt: 1 }}>
                        <TextField
                            select
                            label="Select Class"
                            fullWidth
                            size="small"
                            value={selectedClass}
                            onChange={(e) => setSelectedClass(e.target.value)}
                        >
                            {Array.isArray(sclassesList) && sclassesList.map((sc) => (
                                <MenuItem key={sc._id} value={sc._id}>{sc.sclassName}</MenuItem>
                            ))}
                        </TextField>

                        <TextField
                            select
                            label="Select Subject"
                            fullWidth
                            size="small"
                            value={selectedSubject}
                            onChange={(e) => setSelectedSubject(e.target.value)}
                        >
                            {Array.isArray(subjectsList) && subjectsList.map((sub) => (
                                <MenuItem key={sub._id} value={sub._id}>{sub.subName}</MenuItem>
                            ))}
                        </TextField>

                        <TextField
                            select
                            label="Select Teacher (Optional)"
                            fullWidth
                            size="small"
                            value={selectedTeacher}
                            onChange={(e) => setSelectedTeacher(e.target.value)}
                        >
                            <MenuItem value="">None</MenuItem>
                            {Array.isArray(teachersList) && teachersList.map((t) => (
                                <MenuItem key={t._id} value={t._id}>{t.name}</MenuItem>
                            ))}
                        </TextField>

                        <TextField
                            select
                            label="Day"
                            fullWidth
                            size="small"
                            value={selectedDay}
                            onChange={(e) => setSelectedDay(e.target.value)}
                        >
                            {days.map((d) => (
                                <MenuItem key={d} value={d}>{d}</MenuItem>
                            ))}
                        </TextField>

                        <TextField
                            label="Time Slot"
                            placeholder="e.g. 09:00 AM - 10:00 AM"
                            fullWidth
                            size="small"
                            value={timeSlot}
                            onChange={(e) => setTimeSlot(e.target.value)}
                        />

                        <TextField
                            label="Room / Lab"
                            placeholder="e.g. Lab 101"
                            fullWidth
                            size="small"
                            value={room}
                            onChange={(e) => setRoom(e.target.value)}
                        />
                    </Stack>
                </DialogContent>
                <DialogActions sx={{ p: 2 }}>
                    <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
                    <Button variant="contained" onClick={handleAdd}>Add Schedule</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default TimetableComponent;
