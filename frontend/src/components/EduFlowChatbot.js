import React, { useState, useRef, useEffect } from 'react';
import {
    Fab, Drawer, Box, Typography, TextField, IconButton, Paper, Avatar,
    CircularProgress, Chip, Stack, Tooltip
} from '@mui/material';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import CloseIcon from '@mui/icons-material/Close';
import SendIcon from '@mui/icons-material/Send';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { useSelector } from 'react-redux';

const EduFlowChatbot = () => {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [messages, setMessages] = useState([
        {
            sender: 'bot',
            text: 'Hello! I am EduFlow AI Assistant. How can I help you with your classes, attendance, or school details today?'
        }
    ]);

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
            const baseUrl = process.env.REACT_APP_BASE_URL || 'http://localhost:5000';
            const res = await fetch(`${baseUrl}/Chat`, {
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
        "What is the total number of students?",
        "What is attendance?",
        "Explain JavaScript",
        "Who are you?"
    ];

    if (!currentUser) return null;

    return (
        <>
            <Tooltip title="EduFlow AI Assistant" placement="left">
                <Fab
                    color="primary"
                    aria-label="chat"
                    onClick={() => setOpen(true)}
                    sx={{
                        position: 'fixed',
                        bottom: 24,
                        right: 24,
                        zIndex: 1200,
                        background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                        boxShadow: '0 8px 24px rgba(79, 70, 229, 0.4)',
                        '&:hover': {
                            transform: 'scale(1.05)',
                        },
                        transition: 'transform 0.2s ease',
                    }}
                >
                    <SmartToyIcon />
                </Fab>
            </Tooltip>

            <Drawer
                anchor="right"
                open={open}
                onClose={() => setOpen(false)}
                PaperProps={{
                    sx: {
                        width: { xs: '100%', sm: 400 },
                        display: 'flex',
                        flexDirection: 'column',
                        borderTopLeftRadius: '20px',
                        borderBottomLeftRadius: '20px',
                        backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#0f172a' : '#ffffff',
                        color: (theme) => theme.palette.mode === 'dark' ? '#f8fafc' : '#0f172a',
                    }
                }}
            >
                {/* Chat Header */}
                <Box
                    sx={{
                        p: 2.5,
                        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                    }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar sx={{ bgcolor: '#4f46e5', width: 40, height: 40 }}>
                            <AutoAwesomeIcon />
                        </Avatar>
                        <Box>
                            <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#ffffff' }}>
                                EduFlow AI Assistant
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#818cf8', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                • Powered by NVIDIA AI
                            </Typography>
                        </Box>
                    </Box>
                    <IconButton onClick={() => setOpen(false)} sx={{ color: '#94a3b8' }}>
                        <CloseIcon />
                    </IconButton>
                </Box>

                {/* Messages Body */}
                <Box
                    sx={{
                        flexGrow: 1,
                        p: 2,
                        overflowY: 'auto',
                        backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#020617' : '#f8fafc',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 1.5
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
                                    p: 1.8,
                                    maxWidth: '85%',
                                    borderRadius: msg.sender === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                                    backgroundColor: msg.sender === 'user'
                                        ? '#4f46e5'
                                        : (theme) => theme.palette.mode === 'dark' ? '#1e293b' : '#ffffff',
                                    color: msg.sender === 'user'
                                        ? '#ffffff !important'
                                        : (theme) => theme.palette.mode === 'dark' ? '#f8fafc !important' : '#0f172a !important',
                                    border: msg.sender === 'user'
                                        ? 'none'
                                        : (theme) => theme.palette.mode === 'dark' ? '1px solid #334155' : '1px solid #e2e8f0',
                                    fontSize: '0.9rem',
                                    fontWeight: msg.sender === 'user' ? 500 : 400,
                                    lineHeight: 1.5,
                                    wordBreak: 'break-word',
                                    boxShadow: msg.sender === 'user' ? '0 2px 8px rgba(79, 70, 229, 0.3)' : '0 2px 6px rgba(0, 0, 0, 0.04)',
                                }}
                            >
                                {msg.text}
                            </Paper>
                        </Box>
                    ))}
                    {loading && (
                        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', p: 1 }}>
                            <CircularProgress size={18} sx={{ color: '#6366f1' }} />
                            <Typography variant="caption" sx={{ color: (theme) => theme.palette.mode === 'dark' ? '#94a3b8' : '#64748b', fontWeight: 600 }}>
                                EduFlow AI is thinking...
                            </Typography>
                        </Box>
                    )}
                    <div ref={messagesEndRef} />
                </Box>

                {/* Quick Prompts */}
                <Box
                    sx={{
                        px: 2,
                        py: 1.2,
                        borderTop: (theme) => theme.palette.mode === 'dark' ? '1px solid #1e293b' : '1px solid #e2e8f0',
                        backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#0f172a' : '#ffffff',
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
                                    fontSize: '0.75rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#1e293b' : '#f1f5f9',
                                    color: (theme) => theme.palette.mode === 'dark' ? '#cbd5e1' : '#475569',
                                    '&:hover': {
                                        backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#334155' : '#e2e8f0',
                                        color: (theme) => theme.palette.mode === 'dark' ? '#ffffff' : '#0f172a',
                                    }
                                }}
                            />
                        ))}
                    </Stack>
                </Box>

                {/* Chat Input Box */}
                <Box
                    sx={{
                        p: 2,
                        borderTop: (theme) => theme.palette.mode === 'dark' ? '1px solid #1e293b' : '1px solid #e2e8f0',
                        backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#0f172a' : '#ffffff',
                        display: 'flex',
                        gap: 1
                    }}
                >
                    <TextField
                        fullWidth
                        size="small"
                        placeholder="Ask EduFlow AI anything..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#1e293b' : '#f8fafc',
                                borderRadius: '12px',
                                '& fieldset': {
                                    borderColor: (theme) => theme.palette.mode === 'dark' ? '#334155' : '#cbd5e1',
                                },
                                '&:hover fieldset': {
                                    borderColor: '#6366f1',
                                },
                                '&.Mui-focused fieldset': {
                                    borderColor: '#4f46e5',
                                },
                            },
                            '& .MuiInputBase-input': {
                                color: (theme) => theme.palette.mode === 'dark' ? '#ffffff !important' : '#0f172a !important',
                                fontSize: '0.9rem',
                                fontWeight: 500,
                            },
                            '& .MuiInputBase-input::placeholder': {
                                color: (theme) => theme.palette.mode === 'dark' ? '#94a3b8 !important' : '#64748b !important',
                                opacity: '1 !important',
                            },
                        }}
                    />
                    <IconButton
                        color="primary"
                        onClick={() => handleSend()}
                        disabled={!input.trim() || loading}
                        sx={{
                            backgroundColor: '#4f46e5',
                            color: '#ffffff',
                            borderRadius: '12px',
                            '&:hover': { backgroundColor: '#4338ca' },
                            '&.Mui-disabled': {
                                backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#334155' : '#e2e8f0',
                                color: (theme) => theme.palette.mode === 'dark' ? '#64748b' : '#94a3b8',
                            }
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
