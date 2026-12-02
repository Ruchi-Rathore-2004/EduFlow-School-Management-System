import React, { useState } from 'react';
import {
    Box, Avatar, Menu, MenuItem, ListItemIcon, Divider, IconButton, Tooltip, Typography, Chip, alpha, useTheme
} from '@mui/material';
import { Logout, Person, Dashboard, DarkMode, LightMode } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useThemeMode } from '../context/ThemeContext';
import NotificationBell from './NotificationBell';

const AccountMenu = () => {
    const theme = useTheme();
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
            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.75, sm: 1.25 } }}>
                <NotificationBell />

                <Tooltip title={`Switch to ${mode === 'light' ? 'Dark' : 'Light'} Mode`}>
                    <IconButton
                        onClick={toggleThemeMode}
                        size="small"
                        aria-label="Toggle color theme"
                        sx={{
                            width: 38,
                            height: 38,
                            borderRadius: '10px',
                            border: `1px solid ${theme.palette.divider}`,
                            color: 'text.secondary',
                            '&:hover': {
                                backgroundColor: alpha(theme.palette.primary.main, 0.06),
                                color: 'text.primary',
                            },
                        }}
                    >
                        {mode === 'light' ? <DarkMode fontSize="small" /> : <LightMode fontSize="small" sx={{ color: '#f59e0b' }} />}
                    </IconButton>
                </Tooltip>

                <Box sx={{ display: { xs: 'none', sm: 'flex' }, flexDirection: 'column', alignItems: 'flex-end', lineHeight: 1.2, ml: 0.5 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.85rem' }}>
                        {currentUser?.name || 'User'}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.72rem' }}>
                        {currentRole || 'Member'}
                    </Typography>
                </Box>

                <Tooltip title="Account menu">
                    <IconButton
                        onClick={handleClick}
                        size="small"
                        aria-controls={open ? 'account-menu' : undefined}
                        aria-haspopup="true"
                        aria-expanded={open ? 'true' : undefined}
                        sx={{
                            p: 0.3,
                            border: `1.5px solid ${theme.palette.divider}`,
                            borderRadius: '12px',
                            transition: 'border-color 0.2s ease',
                            '&:hover': { borderColor: theme.palette.primary.main },
                        }}
                    >
                        <Avatar
                            sx={{
                                width: 32,
                                height: 32,
                                borderRadius: '9px',
                                background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                                fontWeight: 700,
                                fontSize: '0.875rem',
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
                    sx: {
                        overflow: 'visible',
                        mt: 1.5,
                        minWidth: 220,
                        borderRadius: '14px',
                        border: `1px solid ${theme.palette.divider}`,
                        boxShadow: theme.palette.mode === 'dark'
                            ? '0 12px 32px rgba(0, 0, 0, 0.5)'
                            : '0 12px 32px rgba(15, 23, 42, 0.1)',
                        '& .MuiMenuItem-root': {
                            py: 1,
                            px: 1.75,
                            borderRadius: '8px',
                            mx: 0.75,
                            my: 0.25,
                        },
                    },
                }}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
                <Box sx={{ px: 2, py: 1.25, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                        {currentUser?.name || 'User'}
                    </Typography>
                    <Chip
                        label={currentRole || 'User'}
                        size="small"
                        sx={{
                            width: 'fit-content',
                            height: 20,
                            fontSize: '0.68rem',
                            fontWeight: 700,
                            backgroundColor: alpha(theme.palette.primary.main, 0.1),
                            color: theme.palette.primary.main,
                        }}
                    />
                </Box>
                <Divider sx={{ my: 0.5 }} />

                <MenuItem component={Link} to={`/${currentRole}/profile`} onClick={handleClose}>
                    <ListItemIcon>
                        <Person fontSize="small" sx={{ color: 'primary.main' }} />
                    </ListItemIcon>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>My Profile</Typography>
                </MenuItem>

                <MenuItem component={Link} to={`/${currentRole}/dashboard`} onClick={handleClose}>
                    <ListItemIcon>
                        <Dashboard fontSize="small" sx={{ color: 'primary.main' }} />
                    </ListItemIcon>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>Dashboard</Typography>
                </MenuItem>

                <Divider sx={{ my: 0.5 }} />

                <MenuItem component={Link} to="/logout" onClick={handleClose} sx={{ color: 'error.main' }}>
                    <ListItemIcon>
                        <Logout fontSize="small" sx={{ color: 'error.main' }} />
                    </ListItemIcon>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>Sign out</Typography>
                </MenuItem>
            </Menu>
        </>
    );
};

export default AccountMenu;
