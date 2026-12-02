import React, { useState, useRef, useEffect } from 'react';
import {
    Fab, Drawer, Box, Typography, TextField, IconButton, Paper, Avatar,
    CircularProgress, Chip, Stack, Tooltip, alpha, useTheme
} from '@mui/material';
import SmartToyOutlinedIcon from '@mui/icons-material/SmartToyOutlined';
import CloseIcon from '@mui/icons-material/Close';
import SendIcon from '@mui/icons-material/Send';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import DeleteSweepOutlinedIcon from '@mui/icons-material/DeleteSweepOutlined';
import { useSelector } from 'react-redux';
import { apiFetch } from '../api';

const initialMessage = {
    sender: 'bot',
    text: 'Hello! I am EduFlow AI Assistant. Ask me anything about your classes, attendance, or school workflows.'
};

const EduFlowChatbot = () => {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';

    const [open, setOpen] = useState(false);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [messages, setMessages] = useState([initialMessage]);

    const { currentUser, currentRole } = useSelector(state => state.user);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (open) {
            scrollToBottom();
        }
    }, [messages, open]);

    const handleSend = async (textToSend) => {
        const query = textToSend || input;
        if (!query || !query.trim() || loading) return;

        const userMsg = { sender: 'user', text: query };
        setMessages(prev => [...prev, userMsg]);
        if (!textToSend) setInput('');
        setLoading(true);

        try {
            const baseUrl = process.env.REACT_APP_BASE_URL;
            const res = await apiFetch(`${baseUrl}/Chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: query,
                    userRole: currentRole || 'User',
                    history: messages.slice(-6)
                })
            });
            const data = await res.json();
            const botMsg = { sender: 'bot', text: data.reply || 'Sorry, I could not process that request right now.' };
            setMessages(prev => [...prev, botMsg]);
        } catch (err) {
            setMessages(prev => [...prev, { sender: 'bot', text: 'EduFlow AI is currently offline. Please check backend connection.' }]);
        } finally {
            setLoading(false);
        }
    };

    const suggestions = [
        "How do I track attendance?",
        "Summarize my portal features",
        "How are exam marks calculated?",
        "Study productivity tips"
    ];

    if (!currentUser) return null;

    return (
        <>
            <Tooltip title="EduFlow AI Assistant" placement="left">
                <Fab
                    color="primary"
                    aria-label="Open EduFlow AI Assistant"
                    onClick={() => setOpen(true)}
                    sx={{
                        position: 'fixed',
                        bottom: 24,
                        right: 24,
                        zIndex: 1200,
                        background: 'linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)',
                        boxShadow: '0 10px 24px rgba(79, 70, 229, 0.35)',
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                        '&:hover': {
                            transform: 'translateY(-2px)',
                            boxShadow: '0 14px 28px rgba(79, 70, 229, 0.45)',
                        },
                    }}
                >
                    <SmartToyOutlinedIcon />
                </Fab>
            </Tooltip>

            <Drawer
                anchor="right"
                open={open}
                onClose={() => setOpen(false)}
                PaperProps={{
                    sx: {
                        width: { xs: '100%', sm: 410 },
                        display: 'flex',
                        flexDirection: 'column',
                        borderTopLeftRadius: { xs: 0, sm: '20px' },
                        borderBottomLeftRadius: { xs: 0, sm: '20px' },
                        backgroundColor: 'background.paper',
                        color: 'text.primary',
                    }
                }}
            >
                {/* Header */}
                <Box
                    sx={{
                        px: 2.5,
                        py: 2,
                        background: '#0b1120',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
                    }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar
                            sx={{
                                width: 38,
                                height: 38,
                                borderRadius: '10px',
                                background: 'linear-gradient(135deg, #6366f1 0%, #3b82f6 100%)',
                            }}
                        >
                            <AutoAwesomeIcon fontSize="small" />
                        </Avatar>
                        <Box>
                            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#ffffff' }}>
                                EduFlow AI Assistant
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#a5b4fc', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <Box component="span" sx={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#10b981', display: 'inline-block' }} />
                                {currentRole} Workspace Copilot
                            </Typography>
                        </Box>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Tooltip title="Clear conversation">
                            <IconButton onClick={() => setMessages([initialMessage])} size="small" sx={{ color: '#94a3b8', '&:hover': { color: '#ffffff' } }}>
                                <DeleteSweepOutlinedIcon fontSize="small" />
                            </IconButton>
                        </Tooltip>
                        <IconButton onClick={() => setOpen(false)} size="small" sx={{ color: '#94a3b8', '&:hover': { color: '#ffffff' } }}>
                            <CloseIcon fontSize="small" />
                        </IconButton>
                    </Box>
                </Box>

                {/* Messages */}
                <Box
                    sx={{
                        flexGrow: 1,
                        p: 2,
                        overflowY: 'auto',
                        backgroundColor: 'background.default',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 1.5,
                    }}
                >
                    {messages.map((msg, index) => (
                        <Box
                            key={index}
                            sx={{
                                display: 'flex',
                                justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                            }}
                        >
                            <Paper
                                elevation={0}
                                sx={{
                                    px: 2,
                                    py: 1.4,
                                    maxWidth: '85%',
                                    borderRadius: msg.sender === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                                    backgroundColor: msg.sender === 'user'
                                        ? 'primary.main'
                                        : 'background.paper',
                                    color: msg.sender === 'user' ? '#ffffff' : 'text.primary',
                                    border: msg.sender === 'user' ? 'none' : `1px solid ${theme.palette.divider}`,
                                    fontSize: '0.875rem',
                                    lineHeight: 1.55,
                                    whiteSpace: 'pre-wrap',
                                    wordBreak: 'break-word',
                                    boxShadow: msg.sender === 'user'
                                        ? '0 4px 12px rgba(79, 70, 229, 0.25)'
                                        : '0 1px 2px rgba(15, 23, 42, 0.04)',
                                }}
                            >
                                {msg.text}
                            </Paper>
                        </Box>
                    ))}
                    {loading && (
                        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', px: 1 }}>
                            <CircularProgress size={16} />
                            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                                Thinking...
                            </Typography>
                        </Box>
                    )}
                    <div ref={messagesEndRef} />
                </Box>

                {/* Quick Prompts */}
                <Box
                    sx={{
                        px: 2,
                        py: 1.25,
                        borderTop: `1px solid ${theme.palette.divider}`,
                        backgroundColor: 'background.paper',
                    }}
                >
                    <Stack direction="row" spacing={1} sx={{ overflowX: 'auto', pb: 0.5 }}>
                        {suggestions.map((chipText, idx) => (
                            <Chip
                                key={idx}
                                label={chipText}
                                size="small"
                                onClick={() => handleSend(chipText)}
                                sx={{
                                    fontSize: '0.74rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    backgroundColor: isDark ? 'rgba(99, 102, 241, 0.14)' : '#eef2ff',
                                    color: isDark ? '#a5b4fc' : '#4f46e5',
                                    '&:hover': {
                                        backgroundColor: alpha('#4f46e5', 0.2),
                                    },
                                }}
                            />
                        ))}
                    </Stack>
                </Box>

                {/* Input */}
                <Box
                    sx={{
                        p: 2,
                        borderTop: `1px solid ${theme.palette.divider}`,
                        backgroundColor: 'background.paper',
                        display: 'flex',
                        gap: 1,
                    }}
                >
                    <TextField
                        fullWidth
                        size="small"
                        placeholder="Ask EduFlow AI anything..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <IconButton
                        color="primary"
                        onClick={() => handleSend()}
                        disabled={!input.trim() || loading}
                        aria-label="Send message"
                        sx={{
                            backgroundColor: 'primary.main',
                            color: '#ffffff',
                            borderRadius: '10px',
                            px: 1.5,
                            '&:hover': { backgroundColor: 'primary.dark' },
                            '&.Mui-disabled': {
                                backgroundColor: theme.palette.action.disabledBackground,
                                color: theme.palette.action.disabled,
                            },
                        }}
                    >
                        <SendIcon fontSize="small" />
                    </IconButton>
                </Box>
            </Drawer>
        </>
    );
};

export default EduFlowChatbot;
