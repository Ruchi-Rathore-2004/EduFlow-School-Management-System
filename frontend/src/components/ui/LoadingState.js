import React from 'react';
import { Box, CircularProgress, Typography, Skeleton, Paper, Stack } from '@mui/material';

const LoadingState = ({ message = 'Loading data...', variant = 'spinner', rows = 4 }) => {
    if (variant === 'table') {
        return (
            <Paper
                elevation={0}
                sx={{
                    p: 3,
                    borderRadius: '16px',
                    border: (theme) => `1px solid ${theme.palette.divider}`,
                    backgroundColor: 'background.paper',
                }}
            >
                <Stack spacing={1.5}>
                    <Skeleton variant="rounded" height={40} sx={{ borderRadius: '10px' }} />
                    {Array.from({ length: rows }).map((_, i) => (
                        <Skeleton key={i} variant="rounded" height={52} sx={{ borderRadius: '10px' }} />
                    ))}
                </Stack>
            </Paper>
        );
    }

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                py: 8,
                gap: 2,
            }}
        >
            <CircularProgress size={32} thickness={4} />
            <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                {message}
            </Typography>
        </Box>
    );
};

export default LoadingState;
