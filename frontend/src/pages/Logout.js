import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../redux/userRelated/userHandle';
import { Box, Paper, Typography, Button, Avatar, Stack, useTheme, alpha } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const Logout = () => {
    const theme = useTheme();
    const { currentUser, currentRole } = useSelector(state => state.user);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleLogout = () => {
        dispatch(logoutUser());
        navigate('/');
    };

    const handleCancel = () => {
        navigate(-1);
    };

    const initial = currentUser?.name ? String(currentUser.name).charAt(0).toUpperCase() : 'U';

    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '65vh',
                px: 2,
            }}
        >
            <Paper
                elevation={0}
                sx={{
                    maxWidth: 420,
                    width: '100%',
                    p: 4,
                    borderRadius: '20px',
                    border: `1px solid ${theme.palette.divider}`,
                    backgroundColor: 'background.paper',
                    textAlign: 'center',
                }}
            >
                <Avatar
                    sx={{
                        width: 64,
                        height: 64,
                        mx: 'auto',
                        mb: 2,
                        background: 'linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)',
                        fontSize: '1.5rem',
                        fontWeight: 700,
                    }}
                >
                    {initial}
                </Avatar>

                <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {currentUser?.name || 'User'}
                </Typography>
                <Typography
                    variant="caption"
                    sx={{
                        display: 'inline-block',
                        mt: 0.5,
                        px: 1.25,
                        py: 0.25,
                        borderRadius: '6px',
                        backgroundColor: alpha(theme.palette.primary.main, 0.1),
                        color: 'primary.main',
                        fontWeight: 600,
                    }}
                >
                    {currentRole} Session
                </Typography>

                <Typography variant="body2" sx={{ color: 'text.secondary', mt: 2.5, mb: 3 }}>
                    Are you sure you want to sign out of your EduFlow workspace?
                </Typography>

                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                    <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<ArrowBackIcon fontSize="small" />}
                        onClick={handleCancel}
                        color="inherit"
                    >
                        Cancel
                    </Button>
                    <Button
                        fullWidth
                        variant="contained"
                        color="error"
                        startIcon={<LogoutIcon fontSize="small" />}
                        onClick={handleLogout}
                    >
                        Sign Out
                    </Button>
                </Stack>
            </Paper>
        </Box>
    );
};

export default Logout;
