import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
    Box, Paper, Typography, Avatar, Divider, Chip, Grid, Button, TextField, Stack, Alert, useTheme, alpha
} from '@mui/material';
import { PersonOutline, EmailOutlined, SchoolOutlined, ShieldOutlined, EditOutlined, SaveOutlined, Close } from '@mui/icons-material';
import { updateUser } from '../../redux/userRelated/userHandle';

const AdminProfile = () => {
    const theme = useTheme();
    const dispatch = useDispatch();
    const { currentUser } = useSelector((state) => state.user);

    const [editMode, setEditMode] = useState(false);
    const [name, setName] = useState(currentUser?.name || '');
    const [email, setEmail] = useState(currentUser?.email || '');
    const [schoolName, setSchoolName] = useState(currentUser?.schoolName || '');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleSave = (e) => {
        e.preventDefault();
        const fields = password ? { name, email, schoolName, password } : { name, email, schoolName };
        dispatch(updateUser(fields, currentUser._id, "Admin"));
        setMessage("Profile updated successfully!");
        setPassword('');
        setEditMode(false);
    };

    const nameInitial = currentUser?.name ? String(currentUser.name).charAt(0).toUpperCase() : 'A';

    const infoCards = [
        { label: 'Full Name', value: currentUser?.name || 'N/A', icon: <PersonOutline />, color: '#4f46e5' },
        { label: 'Email Address', value: currentUser?.email || 'N/A', icon: <EmailOutlined />, color: '#3b82f6' },
        { label: 'Institution Name', value: currentUser?.schoolName || 'N/A', icon: <SchoolOutlined />, color: '#10b981' },
        { label: 'Role Privileges', value: 'Full Administrative Access', icon: <ShieldOutlined />, color: '#6366f1' },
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

                {/* Profile Header */}
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3.5, flexWrap: 'wrap', gap: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5, flexWrap: 'wrap' }}>
                        <Avatar
                            sx={{
                                width: 76,
                                height: 76,
                                borderRadius: '18px',
                                background: 'linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)',
                                fontSize: '1.85rem',
                                fontWeight: 800,
                                boxShadow: '0 10px 24px -6px rgba(79, 70, 229, 0.35)',
                            }}
                        >
                            {nameInitial}
                        </Avatar>
                        <Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, flexWrap: 'wrap' }}>
                                <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
                                    {currentUser?.name || 'Administrator'}
                                </Typography>
                                <Chip
                                    label="Administrator"
                                    size="small"
                                    sx={{
                                        backgroundColor: alpha(theme.palette.primary.main, 0.1),
                                        color: 'primary.main',
                                        fontWeight: 700,
                                        fontSize: '0.72rem',
                                    }}
                                />
                            </Box>
                            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                                {currentUser?.schoolName || 'EduFlow Academy'} — Primary Control Account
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
                            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Update Account Settings</Typography>
                            <TextField label="Full Name" value={name} onChange={(e) => setName(e.target.value)} fullWidth required size="small" />
                            <TextField label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} fullWidth required size="small" />
                            <TextField label="School / Institution Name" value={schoolName} onChange={(e) => setSchoolName(e.target.value)} fullWidth required size="small" />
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
                            <Grid item xs={12} sm={6} key={item.label}>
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

export default AdminProfile;
