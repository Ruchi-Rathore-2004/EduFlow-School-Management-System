import React from 'react';
import { Box, Paper, Typography, Button } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import { useNavigate } from 'react-router-dom';

const ErrorPage = () => {
    const navigate = useNavigate();

    return (
        <Box
            sx={{
                minHeight: '100vh',
                backgroundColor: 'background.default',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: 3,
            }}
        >
            <Paper
                elevation={0}
                sx={{
                    maxWidth: 460,
                    p: 5,
                    borderRadius: '20px',
                    border: (theme) => `1px solid ${theme.palette.divider}`,
                    textAlign: 'center',
                }}
            >
                <ErrorOutlineIcon sx={{ fontSize: 48, color: 'error.main', mb: 2 }} />
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                    Something went wrong
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                    We encountered an unexpected error. Please return to your dashboard and try again.
                </Typography>
                <Button variant="contained" onClick={() => navigate('/')}>
                    Return Home
                </Button>
            </Paper>
        </Box>
    );
};

export default ErrorPage;
