import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Paper, Typography, Avatar, Divider, Chip, Grid, Button, TextField, Stack, Alert } from '@mui/material';
import { Person, Email, School, Shield, Edit, Save, Cancel } from '@mui/icons-material';
import { updateUser } from '../../redux/userRelated/userHandle';

const AdminProfile = () => {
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
        setEditMode(false);
    };

    const nameInitial = currentUser?.name ? String(currentUser.name).charAt(0).toUpperCase() : 'A';

    return (
        <Box sx={{ maxWidth: 800, mx: 'auto', py: 2 }}>
            <Paper
                elevation={0}
                sx={{
                    p: 4,
                    borderRadius: '20px',
                    border: '1px solid #e2e8f0',
                    backgroundColor: 'background.paper',
                }}
            >
                {message && <Alert severity="success" sx={{ mb: 3, borderRadius: '10px' }}>{message}</Alert>}

                {/* Profile Header */}
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4, flexWrap: 'wrap', gap: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
                        <Avatar
                            sx={{
                                width: 80,
                                height: 80,
                                background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                                fontSize: '2rem',
                                fontWeight: 800,
                                boxShadow: '0 10px 25px -5px rgba(99, 102, 241, 0.4)',
                            }}
                        >
                            {nameInitial}
                        </Avatar>
                        <Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
                                    {currentUser?.name || 'Administrator'}
                                </Typography>
                                <Chip
                                    label="System Administrator"
                                    size="small"
                                    sx={{
                                        backgroundColor: 'rgba(99, 102, 241, 0.1)',
                                        color: '#4f46e5',
                                        fontWeight: 700,
                                        textTransform: 'uppercase',
                                        fontSize: '0.7rem',
                                    }}
                                />
                            </Box>
                            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                                {currentUser?.schoolName || 'EduFlow Academy'} — Main Control Account
                            </Typography>
                        </Box>
                    </Box>

                    <Button
                        variant={editMode ? "outlined" : "contained"}
                        startIcon={editMode ? <Cancel /> : <Edit />}
                        onClick={() => setEditMode(!editMode)}
                        color={editMode ? "error" : "primary"}
                    >
                        {editMode ? "Cancel" : "Edit Profile"}
                    </Button>
                </Box>

                <Divider sx={{ mb: 4 }} />

                {editMode ? (
                    <Box component="form" onSubmit={handleSave}>
                        <Stack spacing={3}>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>Edit Account Details</Typography>
                            <TextField
                                label="Full Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                fullWidth
                                required
                            />
                            <TextField
                                label="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                fullWidth
                                required
                            />
                            <TextField
                                label="School / Institution Name"
                                value={schoolName}
                                onChange={(e) => setSchoolName(e.target.value)}
                                fullWidth
                                required
                            />
                            <TextField
                                label="New Password (Optional)"
                                type="password"
                                placeholder="Leave blank to keep current password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                fullWidth
                            />
                            <Button
                                type="submit"
                                variant="contained"
                                startIcon={<Save />}
                                sx={{ py: 1.2, fontWeight: 700 }}
                            >
                                Save Changes
                            </Button>
                        </Stack>
                    </Box>
                ) : (
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={6}>
                            <Paper elevation={0} sx={{ p: 2.5, backgroundColor: 'rgba(99, 102, 241, 0.05)', border: '1px solid #f1f5f9', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Person sx={{ color: '#4f46e5', fontSize: 28 }} />
                                <Box>
                                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase' }}>
                                        Full Name
                                    </Typography>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                        {currentUser?.name || 'N/A'}
                                    </Typography>
                                </Box>
                            </Paper>
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <Paper elevation={0} sx={{ p: 2.5, backgroundColor: 'rgba(2, 132, 199, 0.05)', border: '1px solid #f1f5f9', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Email sx={{ color: '#0284c7', fontSize: 28 }} />
                                <Box>
                                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase' }}>
                                        Email Address
                                    </Typography>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                        {currentUser?.email || 'N/A'}
                                    </Typography>
                                </Box>
                            </Paper>
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <Paper elevation={0} sx={{ p: 2.5, backgroundColor: 'rgba(5, 150, 105, 0.05)', border: '1px solid #f1f5f9', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: 2 }}>
                                <School sx={{ color: '#059669', fontSize: 28 }} />
                                <Box>
                                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase' }}>
                                        Institution / School Name
                                    </Typography>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                        {currentUser?.schoolName || 'N/A'}
                                    </Typography>
                                </Box>
                            </Paper>
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <Paper elevation={0} sx={{ p: 2.5, backgroundColor: 'rgba(217, 119, 6, 0.05)', border: '1px solid #f1f5f9', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Shield sx={{ color: '#d97706', fontSize: 28 }} />
                                <Box>
                                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase' }}>
                                        Role Privileges
                                    </Typography>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                        Full Administrative Privileges
                                    </Typography>
                                </Box>
                            </Paper>
                        </Grid>
                    </Grid>
                )}
            </Paper>
        </Box>
    );
};

export default AdminProfile;