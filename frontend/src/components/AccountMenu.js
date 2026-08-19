import React, { useState } from 'react';
import { Box, Avatar, Menu, MenuItem, ListItemIcon, Divider, IconButton, Tooltip, Typography, Chip } from '@mui/material';
import { Logout, Person, Dashboard, DarkMode, LightMode } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useThemeMode } from '../context/ThemeContext';
import NotificationBell from './NotificationBell';

const AccountMenu = () => {
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);

    const { currentRole, currentUser } = useSelector(state => state.user);
    const { mode, toggleThemeMode } = useThemeMode();

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const nameInitial = currentUser?.name ? String(currentUser.name).charAt(0).toUpperCase() : 'U';

    return (
        <>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {/* Notification Bell */}
                <NotificationBell />

                {/* Dark/Light Mode Switch */}
                <Tooltip title={`Switch to ${mode === 'light' ? 'Dark' : 'Light'} Mode`}>
                    <IconButton onClick={toggleThemeMode} color="inherit">
                        {mode === 'light' ? <DarkMode /> : <LightMode sx={{ color: '#f59e0b' }} />}
                    </IconButton>
                </Tooltip>

                <Box sx={{ display: { xs: 'none', sm: 'flex' }, flexDirection: 'column', alignItems: 'flex-end', lineHeight: 1.2, ml: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                        {currentUser?.name || 'User'}
                    </Typography>
                    <Chip
                        label={currentRole || 'Role'}
                        size="small"
                        sx={{
                            height: 18,
                            fontSize: '0.65rem',
                            fontWeight: 700,
                            bgcolor: '#e0e7ff',
                            color: '#4338ca',
                            textTransform: 'uppercase',
                            mt: 0.2,
                        }}
                    />
                </Box>

                <Tooltip title="Account settings">
                    <IconButton
                        onClick={handleClick}
                        size="small"
                        aria-controls={open ? 'account-menu' : undefined}
                        aria-haspopup="true"
                        aria-expanded={open ? 'true' : undefined}
                        sx={{
                            p: 0.5,
                            border: '2px solid #e2e8f0',
                            transition: 'all 0.2s ease',
                            '&:hover': { borderColor: '#6366f1' },
                        }}
                    >
                        <Avatar
                            sx={{
                                width: 34,
                                height: 34,
                                background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                                fontWeight: 700,
                                fontSize: '0.95rem',
                            }}
                        >
                            {nameInitial}
                        </Avatar>
                    </IconButton>
                </Tooltip>
            </Box>

            <Menu
                anchorEl={anchorEl}
                id="account-menu"
                open={open}
                onClose={handleClose}
                onClick={handleClose}
                PaperProps={{
                    elevation: 0,
                    sx: styles.styledPaper,
                }}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
                <Box sx={{ px: 2, py: 1.5, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                        {currentUser?.name || 'User'}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        Role: {currentRole}
                    </Typography>
                </Box>
                <Divider sx={{ my: 0.5 }} />

                <MenuItem component={Link} to={`/${currentRole}/profile`} onClick={handleClose}>
                    <ListItemIcon>
                        <Person fontSize="small" sx={{ color: '#4f46e5' }} />
                    </ListItemIcon>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>My Profile</Typography>
                </MenuItem>

                <MenuItem component={Link} to={`/${currentRole}/dashboard`} onClick={handleClose}>
                    <ListItemIcon>
                        <Dashboard fontSize="small" sx={{ color: '#4f46e5' }} />
                    </ListItemIcon>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>Dashboard</Typography>
                </MenuItem>

                <Divider sx={{ my: 0.5 }} />

                <MenuItem component={Link} to="/logout" onClick={handleClose} sx={{ color: '#ef4444' }}>
                    <ListItemIcon>
                        <Logout fontSize="small" sx={{ color: '#ef4444' }} />
                    </ListItemIcon>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>Logout</Typography>
                </MenuItem>
            </Menu>
        </>
    );
};

export default AccountMenu;

const styles = {
    styledPaper: {
        overflow: 'visible',
        filter: 'drop-shadow(0px 4px 20px rgba(15, 23, 42, 0.12))',
        mt: 1.5,
        minWidth: 200,
        borderRadius: '14px',
        border: '1px solid #e2e8f0',
        '& .MuiMenuItem-root': {
            py: 1,
            px: 2,
            borderRadius: '8px',
            mx: 0.5,
            my: 0.2,
        },
        '&:before': {
            content: '""',
            display: 'block',
            position: 'absolute',
            top: 0,
            right: 18,
            width: 10,
            height: 10,
            bgcolor: 'background.paper',
            transform: 'translateY(-50%) rotate(45deg)',
            zIndex: 0,
            borderLeft: '1px solid #e2e8f0',
            borderTop: '1px solid #e2e8f0',
        },
    }
};