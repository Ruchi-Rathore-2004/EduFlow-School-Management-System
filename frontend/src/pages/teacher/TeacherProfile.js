import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
    Box, Paper, Typography, Avatar, Divider, Chip, Grid, Button, TextField, Stack, Alert, useTheme, alpha
} from '@mui/material';
import { PersonOutline, EmailOutlined, SchoolOutlined, ClassOutlined, MenuBookOutlined, EditOutlined, SaveOutlined, Close } from '@mui/icons-material';
import { updateUser } from '../../redux/userRelated/userHandle';

const TeacherProfile = () => {
    const theme = useTheme();
    const dispatch = useDispatch();
    const { currentUser } = useSelector((state) => state.user);

    const [editMode, setEditMode] = useState(false);
    const [name, setName] = useState(currentUser?.name || '');
    const [email, setEmail] = useState(currentUser?.email || '');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const teachSclass = currentUser?.teachSclass;
    const teachSubject = currentUser?.teachSubject;
    const teachSchool = currentUser?.school;

    const handleSave = (e) => {
        e.preventDefault();
        const fields = password ? { name, email, password } : { name, email };
        dispatch(updateUser(fields, currentUser._id, "Teacher"));
        setMessage("Profile updated successfully!");
        setPassword('');
        setEditMode(false);
    };

    const nameInitial = currentUser?.name ? String(currentUser.name).charAt(0).toUpperCase() : 'T';

    const infoCards = [
        { label: 'Full Name', value: currentUser?.name || 'N/A', icon: <PersonOutline />, color: '#4f46e5', cols: 6 },
        { label: 'Email Address', value: currentUser?.email || 'N/A', icon: <EmailOutlined />, color: '#3b82f6', cols: 6 },
        { label: 'Assigned Class', value: teachSclass?.sclassName || 'Not Assigned', icon: <ClassOutlined />, color: '#10b981', cols: 6 },
        { label: 'Assigned Subject', value: teachSubject?.subName || 'Not Assigned', icon: <MenuBookOutlined />, color: '#6366f1', cols: 6 },
        { label: 'Institution / School', value: teachSchool?.schoolName || 'N/A', icon: <SchoolOutlined />, color: '#0ea5e9', cols: 12 },
    ];

    return (
        <Box sx={{ maxWidth: 840, mx: 'auto', pb: 4 }}>
            <Paper
                elevation={0}
                sx={{
                    p: { xs: 3, sm: 4 },
                    borderRadius: '20px',
                    border: `1px solid ${theme.palette.divider}`,
                    backgroundColor: 'background.paper',
                }}
            >
                {message && <Alert severity="success" sx={{ mb: 3, borderRadius: '10px' }}>{message}</Alert>}

                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3.5, flexWrap: 'wrap', gap: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5, flexWrap: 'wrap' }}>
                        <Avatar
                            sx={{
                                width: 76,
                                height: 76,
                                borderRadius: '18px',
                                background: 'linear-gradient(135deg, #3b82f6 0%, #4f46e5 100%)',
                                fontSize: '1.85rem',
                                fontWeight: 800,
                                boxShadow: '0 10px 24px -6px rgba(59, 130, 246, 0.35)',
                            }}
                        >
                            {nameInitial}
                        </Avatar>
                        <Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, flexWrap: 'wrap' }}>
                                <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
                                    {currentUser?.name || 'Faculty Member'}
                                </Typography>
                                <Chip
                                    label="Faculty Teacher"
                                    size="small"
                                    sx={{
                                        backgroundColor: alpha('#3b82f6', 0.12),
                                        color: '#3b82f6',
                                        fontWeight: 700,
                                        fontSize: '0.72rem',
                                    }}
                                />
                            </Box>
                            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                                {teachSchool?.schoolName || 'EduFlow Institution'} — Faculty Member
                            </Typography>
                        </Box>
                    </Box>

                    <Button
                        variant={editMode ? "outlined" : "contained"}
                        startIcon={editMode ? <Close fontSize="small" /> : <EditOutlined fontSize="small" />}
                        onClick={() => setEditMode(!editMode)}
                        color={editMode ? "inherit" : "primary"}
                    >
                        {editMode ? "Cancel" : "Edit Profile"}
                    </Button>
                </Box>

                <Divider sx={{ mb: 3.5 }} />

                {editMode ? (
                    <Box component="form" onSubmit={handleSave}>
                        <Stack spacing={2.5}>
                            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Update Faculty Details</Typography>
                            <TextField label="Full Name" value={name} onChange={(e) => setName(e.target.value)} fullWidth required size="small" />
                            <TextField label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} fullWidth required size="small" />
                            <TextField
                                label="New Password (Optional)"
                                type="password"
                                placeholder="Leave blank to keep current password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                fullWidth
                                size="small"
                            />
                            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                                <Button type="submit" variant="contained" startIcon={<SaveOutlined fontSize="small" />}>
                                    Save Changes
                                </Button>
                            </Box>
                        </Stack>
                    </Box>
                ) : (
                    <Grid container spacing={2.5}>
                        {infoCards.map((item) => (
                            <Grid item xs={12} sm={item.cols} key={item.label}>
                                <Paper
                                    elevation={0}
                                    sx={{
                                        p: 2.25,
                                        backgroundColor: alpha(item.color, 0.05),
                                        border: `1px solid ${theme.palette.divider}`,
                                        borderRadius: '14px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 2,
                                    }}
                                >
                                    <Box
                                        sx={{
                                            width: 42,
                                            height: 42,
                                            borderRadius: '10px',
                                            backgroundColor: alpha(item.color, 0.12),
                                            color: item.color,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            flexShrink: 0,
                                        }}
                                    >
                                        {item.icon}
                                    </Box>
                                    <Box sx={{ minWidth: 0 }}>
                                        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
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
                )}
            </Paper>
        </Box>
    );
};

export default TeacherProfile;
