import React, { useState, useEffect, useCallback } from 'react';
import {
    IconButton, Badge, Popover, Box, Typography, List, ListItem, ListItemText,
    Divider, Chip, Button, Tooltip, Dialog, DialogTitle, DialogContent, DialogActions,
    TextField, MenuItem, Stack, Alert, CircularProgress, alpha, useTheme
} from '@mui/material';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import MarkEmailReadOutlinedIcon from '@mui/icons-material/MarkEmailReadOutlined';
import RefreshIcon from '@mui/icons-material/Refresh';
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined';
import { useSelector } from 'react-redux';
import { apiFetch } from '../api';

const NotificationBell = () => {
    const theme = useTheme();
    const [anchorEl, setAnchorEl] = useState(null);
    const [notifications, setNotifications] = useState([]);
    const [openBroadcast, setOpenBroadcast] = useState(false);
    const [title, setTitle] = useState('');
    const [message, setMessage] = useState('');
    const [recipientRole, setRecipientRole] = useState('All');
    const [sending, setSending] = useState(false);
    const [feedback, setFeedback] = useState({ type: '', text: '' });

    const { currentUser, currentRole } = useSelector(state => state.user);
    const schoolId = currentUser?.school?._id || currentUser?.school || currentUser?._id;

    const fetchNotifications = useCallback(async () => {
        if (!schoolId) return;
        try {
            const baseUrl = process.env.REACT_APP_BASE_URL;
            const res = await apiFetch(`${baseUrl}/Notifications/${schoolId}?role=${currentRole || ''}`);
            if (res.ok) {
                const data = await res.json();
                if (Array.isArray(data)) {
                    setNotifications(data);
                }
            }
        } catch (err) {
            console.error("Fetch notifications failed:", err);
        }
    }, [schoolId, currentRole]);

    useEffect(() => {
        fetchNotifications();
        const interval = setInterval(fetchNotifications, 15000);
        return () => clearInterval(interval);
    }, [fetchNotifications]);

    const handleOpen = (event) => setAnchorEl(event.currentTarget);
    const handleClose = () => setAnchorEl(null);

    const handleMarkRead = async (id) => {
        try {
            const baseUrl = process.env.REACT_APP_BASE_URL;
            await apiFetch(`${baseUrl}/Notification/read/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: currentUser?._id })
            });
            setNotifications(prev =>
                prev.map(n => n._id === id ? { ...n, readBy: [...(n.readBy || []), currentUser?._id] } : n)
            );
        } catch (err) {
            console.error("Mark read error:", err);
        }
    };

    const handleSendBroadcast = async (e) => {
        e.preventDefault();
        if (!title.trim() || !message.trim() || !schoolId) return;
        setSending(true);
        setFeedback({ type: '', text: '' });
        try {
            const baseUrl = process.env.REACT_APP_BASE_URL;
            const res = await apiFetch(`${baseUrl}/Notification`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    school: schoolId,
                    recipientRole,
                    title: title.trim(),
                    message: message.trim(),
                })
            });
            if (res.ok) {
                setTitle('');
                setMessage('');
                setRecipientRole('All');
                setOpenBroadcast(false);
                fetchNotifications();
            } else {
                setFeedback({ type: 'error', text: 'Failed to send notification.' });
            }
        } catch (err) {
            setFeedback({ type: 'error', text: 'Network error while sending notification.' });
        } finally {
            setSending(false);
        }
    };

    const unreadCount = notifications.filter(n => !(n.readBy || []).includes(currentUser?._id)).length;
    const open = Boolean(anchorEl);

    return (
        <>
            <Tooltip title="Notifications">
                <IconButton
                    onClick={handleOpen}
                    size="small"
                    aria-label="Notifications"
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
                    <Badge
                        badgeContent={unreadCount}
                        color="error"
                        sx={{
                            '& .MuiBadge-badge': {
                                fontSize: '0.68rem',
                                height: 17,
                                minWidth: 17,
                                fontWeight: 700,
                            },
                        }}
                    >
                        <NotificationsOutlinedIcon fontSize="small" />
                    </Badge>
                </IconButton>
            </Tooltip>

            <Popover
                open={open}
                anchorEl={anchorEl}
                onClose={handleClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                PaperProps={{
                    elevation: 0,
                    sx: {
                        mt: 1.5,
                        width: { xs: 310, sm: 370 },
                        maxHeight: 460,
                        borderRadius: '16px',
                        border: `1px solid ${theme.palette.divider}`,
                        boxShadow: theme.palette.mode === 'dark'
                            ? '0 14px 36px rgba(0, 0, 0, 0.55)'
                            : '0 14px 36px rgba(15, 23, 42, 0.12)',
                        overflow: 'hidden',
                    }
                }}
            >
                <Box
                    sx={{
                        px: 2.25,
                        py: 1.75,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        backgroundColor: theme.palette.mode === 'dark' ? '#0f172a' : '#f8fafc',
                        borderBottom: `1px solid ${theme.palette.divider}`,
                    }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                            Notifications
                        </Typography>
                        {unreadCount > 0 && (
                            <Chip
                                label={`${unreadCount} unread`}
                                size="small"
                                sx={{
                                    height: 20,
                                    fontSize: '0.68rem',
                                    fontWeight: 700,
                                    backgroundColor: alpha(theme.palette.primary.main, 0.12),
                                    color: 'primary.main',
                                }}
                            />
                        )}
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        {currentRole === 'Admin' && (
                            <Tooltip title="Send notification">
                                <IconButton
                                    size="small"
                                    onClick={() => {
                                        handleClose();
                                        setOpenBroadcast(true);
                                    }}
                                    sx={{ color: 'primary.main' }}
                                >
                                    <CampaignOutlinedIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        )}
                        <Tooltip title="Refresh">
                            <IconButton size="small" onClick={fetchNotifications} sx={{ color: 'text.secondary' }}>
                                <RefreshIcon fontSize="small" />
                            </IconButton>
                        </Tooltip>
                    </Box>
                </Box>

                <List sx={{ py: 0, overflowY: 'auto', maxHeight: 360 }}>
                    {notifications.length === 0 ? (
                        <Box sx={{ p: 4, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                            <NotificationsOutlinedIcon sx={{ fontSize: 32, color: 'text.secondary', opacity: 0.5 }} />
                            <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                                You're all caught up
                            </Typography>
                            {currentRole === 'Admin' && (
                                <Button
                                    size="small"
                                    variant="outlined"
                                    startIcon={<CampaignOutlinedIcon fontSize="small" />}
                                    onClick={() => {
                                        handleClose();
                                        setOpenBroadcast(true);
                                    }}
                                    sx={{ mt: 1 }}
                                >
                                    Broadcast Alert
                                </Button>
                            )}
                        </Box>
                    ) : (
                        notifications.map((item) => {
                            const isRead = (item.readBy || []).includes(currentUser?._id);
                            return (
                                <React.Fragment key={item._id}>
                                    <ListItem
                                        alignItems="flex-start"
                                        sx={{
                                            backgroundColor: isRead
                                                ? 'transparent'
                                                : alpha(theme.palette.primary.main, 0.05),
                                            px: 2.25,
                                            py: 1.5,
                                            transition: 'background-color 0.15s ease',
                                        }}
                                        secondaryAction={
                                            !isRead && (
                                                <Tooltip title="Mark as read">
                                                    <IconButton
                                                        edge="end"
                                                        size="small"
                                                        onClick={() => handleMarkRead(item._id)}
                                                        sx={{ color: 'primary.main' }}
                                                    >
                                                        <MarkEmailReadOutlinedIcon fontSize="small" />
                                                    </IconButton>
                                                </Tooltip>
                                            )
                                        }
                                    >
                                        <ListItemText
                                            primary={
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, pr: 3 }}>
                                                    {!isRead && (
                                                        <Box
                                                            sx={{
                                                                width: 7,
                                                                height: 7,
                                                                borderRadius: '50%',
                                                                backgroundColor: 'primary.main',
                                                                flexShrink: 0,
                                                            }}
                                                        />
                                                    )}
                                                    <Typography
                                                        variant="subtitle2"
                                                        sx={{
                                                            fontWeight: isRead ? 500 : 700,
                                                            color: 'text.primary',
                                                            fontSize: '0.84rem',
                                                        }}
                                                    >
                                                        {item.title}
                                                    </Typography>
                                                </Box>
                                            }
                                            secondary={
                                                <Box component="span" sx={{ display: 'block', mt: 0.4 }}>
                                                    <Typography
                                                        variant="body2"
                                                        component="span"
                                                        sx={{ color: 'text.secondary', fontSize: '0.8rem', display: 'block' }}
                                                    >
                                                        {item.message}
                                                    </Typography>
                                                    <Typography
                                                        variant="caption"
                                                        component="span"
                                                        sx={{ color: 'text.secondary', opacity: 0.75, display: 'block', mt: 0.5, fontSize: '0.7rem' }}
                                                    >
                                                        {new Date(item.createdAt).toLocaleDateString()} • {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </Typography>
                                                </Box>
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

            {/* Admin Broadcast Notification Dialog */}
            <Dialog open={openBroadcast} onClose={() => setOpenBroadcast(false)} maxWidth="xs" fullWidth>
                <DialogTitle sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1.25 }}>
                    <CampaignOutlinedIcon color="primary" />
                    Broadcast Notification
                </DialogTitle>
                <form onSubmit={handleSendBroadcast}>
                    <DialogContent>
                        {feedback.text && (
                            <Alert severity={feedback.type} sx={{ mb: 2, borderRadius: '10px' }}>
                                {feedback.text}
                            </Alert>
                        )}
                        <Stack spacing={2} sx={{ mt: 0.5 }}>
                            <TextField
                                select
                                label="Target Audience"
                                fullWidth
                                size="small"
                                value={recipientRole}
                                onChange={(e) => setRecipientRole(e.target.value)}
                            >
                                <MenuItem value="All">Everyone (Teachers & Students)</MenuItem>
                                <MenuItem value="Teacher">Teachers Only</MenuItem>
                                <MenuItem value="Student">Students Only</MenuItem>
                            </TextField>
                            <TextField
                                label="Title"
                                placeholder="e.g. Midterm Schedule Published"
                                fullWidth
                                required
                                size="small"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                            />
                            <TextField
                                label="Message"
                                placeholder="Write a concise alert message..."
                                fullWidth
                                required
                                multiline
                                rows={3}
                                size="small"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                            />
                        </Stack>
                    </DialogContent>
                    <DialogActions sx={{ px: 3, pb: 2.5 }}>
                        <Button onClick={() => setOpenBroadcast(false)} color="inherit">
                            Cancel
                        </Button>
                        <Button type="submit" variant="contained" disabled={sending}>
                            {sending ? <CircularProgress size={20} color="inherit" /> : 'Send Alert'}
                        </Button>
                    </DialogActions>
                </form>
            </Dialog>
        </>
    );
};

export default NotificationBell;
