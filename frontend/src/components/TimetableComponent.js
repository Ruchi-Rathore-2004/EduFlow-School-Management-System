import React, { useState, useEffect, useCallback } from 'react';
import {
    Box, Paper, Typography, Grid, Chip, Button, Dialog, DialogTitle,
    DialogContent, DialogActions, TextField, MenuItem, Stack, IconButton, Tooltip, alpha, useTheme, Alert
} from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import RoomOutlinedIcon from '@mui/icons-material/RoomOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import { useSelector, useDispatch } from 'react-redux';
import { getAllSclasses, getSubjectList } from '../redux/sclassRelated/sclassHandle';
import { getAllTeachers } from '../redux/teacherRelated/teacherHandle';
import { apiFetch } from '../api';
import PageHeader from './ui/PageHeader';
import LoadingState from './ui/LoadingState';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const TimetableComponent = () => {
    const theme = useTheme();
    const dispatch = useDispatch();
    const { currentUser, currentRole } = useSelector(state => state.user);
    const { sclassesList, subjectsList } = useSelector(state => state.sclass);
    const { teachersList } = useSelector(state => state.teacher);

    const [timetable, setTimetable] = useState([]);
    const [loading, setLoading] = useState(false);
    const [openDialog, setOpenDialog] = useState(false);
    const [activeDayFilter, setActiveDayFilter] = useState('All');
    const [formError, setFormError] = useState('');

    const schoolId = currentUser?.school?._id || currentUser?.school || currentUser?._id;
    const classId = currentUser?.sclassName?._id || currentUser?.teachSclass?._id;
    const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });

    // Form State
    const [selectedClass, setSelectedClass] = useState(classId || '');
    const [selectedSubject, setSelectedSubject] = useState('');
    const [selectedTeacher, setSelectedTeacher] = useState('');
    const [selectedDay, setSelectedDay] = useState('Monday');
    const [timeSlot, setTimeSlot] = useState('09:00 AM - 10:00 AM');
    const [room, setRoom] = useState('Room 101');

    useEffect(() => {
        if (schoolId && currentRole === 'Admin') {
            dispatch(getAllSclasses(schoolId, "Sclass"));
            dispatch(getAllTeachers(schoolId));
        }
    }, [schoolId, currentRole, dispatch]);

    useEffect(() => {
        if (selectedClass) {
            dispatch(getSubjectList(selectedClass, "ClassSubjects"));
        }
    }, [selectedClass, dispatch]);

    const fetchTimetable = useCallback(async () => {
        if (!schoolId && !classId) return;
        setLoading(true);
        try {
            const baseUrl = process.env.REACT_APP_BASE_URL;
            const endpoint = classId ? `/Timetable/Class/${classId}` : `/Timetable/School/${schoolId}`;
            const res = await apiFetch(`${baseUrl}${endpoint}`);
            if (res.ok) {
                const data = await res.json();
                setTimetable(Array.isArray(data) ? data : []);
            }
        } catch (err) {
            console.error("Fetch timetable error:", err);
        } finally {
            setLoading(false);
        }
    }, [schoolId, classId]);

    useEffect(() => {
        fetchTimetable();
    }, [fetchTimetable]);

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!selectedClass || !selectedSubject || !selectedDay || !timeSlot.trim()) {
            setFormError('Please select a class, subject, day, and time slot.');
            return;
        }
        setFormError('');

        try {
            const baseUrl = process.env.REACT_APP_BASE_URL;
            const res = await apiFetch(`${baseUrl}/Timetable`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    sclass: selectedClass,
                    subject: selectedSubject,
                    teacher: selectedTeacher || undefined,
                    school: schoolId,
                    day: selectedDay,
                    timeSlot: timeSlot.trim(),
                    room: room.trim() || 'TBA',
                })
            });
            if (res.ok) {
                setOpenDialog(false);
                setSelectedSubject('');
                fetchTimetable();
            } else {
                setFormError('Failed to save schedule entry.');
            }
        } catch (err) {
            setFormError('Network error while adding schedule.');
        }
    };

    const handleDelete = async (id) => {
        try {
            const baseUrl = process.env.REACT_APP_BASE_URL;
            await apiFetch(`${baseUrl}/Timetable/${id}`, { method: 'DELETE' });
            setTimetable(prev => prev.filter(t => t._id !== id));
        } catch (err) {
            console.error("Delete timetable error:", err);
        }
    };

    const visibleDays = activeDayFilter === 'All' ? days : [activeDayFilter];

    return (
        <Box sx={{ pb: 4 }}>
            <PageHeader
                title="Academic Timetable"
                subtitle="Weekly class schedule, subject periods, faculty assignments, and room allocations."
                icon={<CalendarMonthIcon />}
                actions={
                    currentRole === 'Admin' && (
                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                            onClick={() => setOpenDialog(true)}
                        >
                            Add Schedule
                        </Button>
                    )
                }
            />

            {/* Day Filter Chips */}
            <Stack direction="row" spacing={1} sx={{ mb: 3, overflowX: 'auto', pb: 0.5 }}>
                {['All', ...days].map((day) => {
                    const isActive = activeDayFilter === day;
                    return (
                        <Chip
                            key={day}
                            label={day === todayName ? `${day} (Today)` : day}
                            onClick={() => setActiveDayFilter(day)}
                            variant={isActive ? 'filled' : 'outlined'}
                            color={isActive ? 'primary' : 'default'}
                            sx={{
                                fontWeight: 600,
                                cursor: 'pointer',
                                borderColor: theme.palette.divider,
                            }}
                        />
                    );
                })}
            </Stack>

            {loading ? (
                <LoadingState message="Loading timetable..." />
            ) : (
                <Grid container spacing={2.5}>
                    {visibleDays.map((day) => {
                        const dayItems = timetable.filter(item => item.day === day);
                        const isToday = day === todayName;
                        return (
                            <Grid item xs={12} md={activeDayFilter === 'All' ? 6 : 12} lg={activeDayFilter === 'All' ? 4 : 12} key={day}>
                                <Paper
                                    elevation={0}
                                    sx={{
                                        p: 2.5,
                                        height: '100%',
                                        borderRadius: '16px',
                                        border: isToday
                                            ? `1.5px solid ${theme.palette.primary.main}`
                                            : `1px solid ${theme.palette.divider}`,
                                        backgroundColor: 'background.paper',
                                    }}
                                >
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            mb: 2,
                                            pb: 1.25,
                                            borderBottom: `1px solid ${theme.palette.divider}`,
                                        }}
                                    >
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                                {day}
                                            </Typography>
                                            {isToday && (
                                                <Chip
                                                    label="Today"
                                                    size="small"
                                                    color="primary"
                                                    sx={{ height: 20, fontSize: '0.68rem', fontWeight: 700 }}
                                                />
                                            )}
                                        </Box>
                                        <Chip
                                            label={`${dayItems.length} ${dayItems.length === 1 ? 'session' : 'sessions'}`}
                                            size="small"
                                            sx={{
                                                fontSize: '0.72rem',
                                                fontWeight: 600,
                                                backgroundColor: alpha(theme.palette.primary.main, 0.08),
                                                color: 'primary.main',
                                            }}
                                        />
                                    </Box>

                                    {dayItems.length === 0 ? (
                                        <Box sx={{ py: 4, textAlign: 'center' }}>
                                            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                                No sessions scheduled
                                            </Typography>
                                        </Box>
                                    ) : (
                                        <Stack spacing={1.5}>
                                            {dayItems.map((item) => (
                                                <Paper
                                                    key={item._id}
                                                    elevation={0}
                                                    sx={{
                                                        p: 1.75,
                                                        borderRadius: '12px',
                                                        backgroundColor: theme.palette.mode === 'dark'
                                                            ? 'rgba(99, 102, 241, 0.08)'
                                                            : '#f8fafc',
                                                        border: `1px solid ${theme.palette.divider}`,
                                                        transition: 'border-color 0.18s ease',
                                                        '&:hover': {
                                                            borderColor: alpha(theme.palette.primary.main, 0.45),
                                                        },
                                                    }}
                                                >
                                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1 }}>
                                                        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'primary.main' }}>
                                                            {item.subject?.subName || 'Subject'}
                                                        </Typography>
                                                        {currentRole === 'Admin' && (
                                                            <Tooltip title="Remove session">
                                                                <IconButton
                                                                    size="small"
                                                                    onClick={() => handleDelete(item._id)}
                                                                    sx={{ p: 0.4, color: 'error.main' }}
                                                                >
                                                                    <DeleteOutlineIcon fontSize="small" />
                                                                </IconButton>
                                                            </Tooltip>
                                                        )}
                                                    </Box>

                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: 0.5, color: 'text.secondary' }}>
                                                        <PersonOutlineIcon sx={{ fontSize: 14 }} />
                                                        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                                                            {item.sclass?.sclassName || 'Class'} • {item.teacher?.name || 'Assigned Staff'}
                                                        </Typography>
                                                    </Box>

                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1.25, flexWrap: 'wrap' }}>
                                                        <Chip
                                                            icon={<AccessTimeIcon sx={{ fontSize: '14px !important' }} />}
                                                            label={item.timeSlot}
                                                            size="small"
                                                            sx={{
                                                                fontSize: '0.7rem',
                                                                height: 24,
                                                                backgroundColor: 'background.paper',
                                                                border: `1px solid ${theme.palette.divider}`,
                                                            }}
                                                        />
                                                        <Chip
                                                            icon={<RoomOutlinedIcon sx={{ fontSize: '14px !important' }} />}
                                                            label={item.room}
                                                            size="small"
                                                            sx={{
                                                                fontSize: '0.7rem',
                                                                height: 24,
                                                                backgroundColor: 'background.paper',
                                                                border: `1px solid ${theme.palette.divider}`,
                                                            }}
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
                <DialogTitle sx={{ fontWeight: 700 }}>Add Class Schedule</DialogTitle>
                <form onSubmit={handleAdd}>
                    <DialogContent>
                        {formError && (
                            <Alert severity="error" sx={{ mb: 2, borderRadius: '10px' }}>
                                {formError}
                            </Alert>
                        )}
                        <Stack spacing={2} sx={{ mt: 0.5 }}>
                            <TextField
                                select
                                label="Select Class"
                                fullWidth
                                required
                                size="small"
                                value={selectedClass}
                                onChange={(e) => {
                                    setSelectedClass(e.target.value);
                                    setSelectedSubject('');
                                }}
                            >
                                {Array.isArray(sclassesList) && sclassesList.map((sc) => (
                                    <MenuItem key={sc._id} value={sc._id}>{sc.sclassName}</MenuItem>
                                ))}
                            </TextField>

                            <TextField
                                select
                                label="Select Subject"
                                fullWidth
                                required
                                size="small"
                                value={selectedSubject}
                                onChange={(e) => setSelectedSubject(e.target.value)}
                                disabled={!selectedClass}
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
                                required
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
                                required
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
                    <DialogActions sx={{ px: 3, pb: 2.5 }}>
                        <Button onClick={() => setOpenDialog(false)} color="inherit">Cancel</Button>
                        <Button type="submit" variant="contained">Add Schedule</Button>
                    </DialogActions>
                </form>
            </Dialog>
        </Box>
    );
};

export default TimetableComponent;
