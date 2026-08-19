import React, { useState, useEffect } from 'react';
import {
    IconButton, Badge, Popover, Box, Typography, List, ListItem, ListItemText,
    Divider, Chip, Button
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';
import { useSelector } from 'react-redux';

const NotificationBell = () => {
    const [anchorEl, setAnchorEl] = useState(null);
    const [notifications, setNotifications] = useState([]);
    const { currentUser, currentRole } = useSelector(state => state.user);

    const schoolId = currentUser?.school?._id || currentUser?.school || currentUser?._id;

    const fetchNotifications = async () => {
        if (!schoolId) return;
        try {
            const baseUrl = process.env.REACT_APP_BASE_URL || 'http://localhost:5000';
            const res = await fetch(`${baseUrl}/Notifications/${schoolId}?role=${currentRole || ''}`);
            if (res.ok) {
                const data = await res.json();
                if (Array.isArray(data)) {
                    setNotifications(data);
                }
            }
        } catch (err) {
            console.error("Fetch notifications failed:", err);
        }
    };

    useEffect(() => {
        fetchNotifications();
        const interval = setInterval(fetchNotifications, 15000);
        return () => clearInterval(interval);
    }, [schoolId, currentRole]);

    const handleOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleMarkRead = async (id) => {
        try {
            const baseUrl = process.env.REACT_APP_BASE_URL || 'http://localhost:5000';
            await fetch(`${baseUrl}/Notification/read/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: currentUser?._id })
            });
            setNotifications(prev => prev.map(n => n._id === id ? { ...n, readBy: [...(n.readBy || []), currentUser?._id] } : n));
        } catch (err) {
            console.error("Mark read error:", err);
        }
    };

    const unreadCount = notifications.filter(n => !(n.readBy || []).includes(currentUser?._id)).length;
    const open = Boolean(anchorEl);

    return (
        <>
            <IconButton onClick={handleOpen} color="inherit" sx={{ ml: 1 }}>
                <Badge badgeContent={unreadCount} color="error">
                    <NotificationsIcon />
                </Badge>
            </IconButton>

            <Popover
                open={open}
                anchorEl={anchorEl}
                onClose={handleClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                PaperProps={{
                    sx: { width: 360, maxHeight: 450, borderRadius: '16px', border: '1px solid #e2e8f0', p: 0 }
                }}
            >
                <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#f8fafc' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#0f172a' }}>
                            Notifications
                        </Typography>
                        {unreadCount > 0 && (
                            <Chip label={`${unreadCount} New`} size="small" color="primary" sx={{ fontSize: '0.7rem', fontWeight: 700 }} />
                        )}
                    </Box>
                    <Button size="small" onClick={fetchNotifications} sx={{ fontSize: '0.75rem' }}>
                        Refresh
                    </Button>
                </Box>
                <Divider />

                <List sx={{ py: 0, overflowY: 'auto', maxHeight: 350 }}>
                    {notifications.length === 0 ? (
                        <Box sx={{ p: 4, textAlign: 'center' }}>
                            <Typography variant="body2" sx={{ color: '#64748b' }}>No notifications found</Typography>
                        </Box>
                    ) : (
                        notifications.map((item) => {
                            const isRead = (item.readBy || []).includes(currentUser?._id);
                            return (
                                <React.Fragment key={item._id}>
                                    <ListItem
                                        alignItems="flex-start"
                                        sx={{
                                            backgroundColor: isRead ? '#ffffff' : 'rgba(99, 102, 241, 0.04)',
                                            px: 2,
                                            py: 1.5,
                                        }}
                                        secondaryAction={
                                            !isRead && (
                                                <IconButton edge="end" size="small" onClick={() => handleMarkRead(item._id)} title="Mark as read">
                                                    <MarkEmailReadIcon fontSize="small" color="primary" />
                                                </IconButton>
                                            )
                                        }
                                    >
                                        <ListItemText
                                            primary={
                                                <Typography variant="subtitle2" sx={{ fontWeight: isRead ? 600 : 800, color: '#0f172a' }}>
                                                    {item.title}
                                                </Typography>
                                            }
                                            secondary={
                                                <React.Fragment>
                                                    <Typography variant="body2" sx={{ color: '#64748b', mt: 0.5, fontSize: '0.8rem' }}>
                                                        {item.message}
                                                    </Typography>
                                                    <Typography variant="caption" sx={{ color: '#94a3b8', display: 'block', mt: 0.5 }}>
                                                        {new Date(item.createdAt).toLocaleDateString()} • {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </Typography>
                                                </React.Fragment>
                                            }
                                        />
                                    </ListItem>
                                    <Divider />
                                </React.Fragment>
                            );
                        })
                    )}
                </List>
            </Popover>
        </>
    );
};

export default NotificationBell;
