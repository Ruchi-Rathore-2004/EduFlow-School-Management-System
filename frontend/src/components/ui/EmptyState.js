import React from 'react';
import { Paper, Box, Typography, alpha } from '@mui/material';

const EmptyState = ({
    icon,
    title = 'No data available',
    description,
    action,
    accentColor = '#4f46e5',
    compact = false,
}) => {
    return (
        <Paper
            elevation={0}
            sx={{
                p: compact ? 4 : 6,
                textAlign: 'center',
                borderRadius: '16px',
                border: (theme) => `1px dashed ${theme.palette.divider}`,
                backgroundColor: 'background.paper',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            {icon && (
                <Box
                    sx={{
                        width: compact ? 48 : 56,
                        height: compact ? 48 : 56,
                        borderRadius: '14px',
                        backgroundColor: alpha(accentColor, 0.08),
                        color: accentColor,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 2,
                    }}
                >
                    {icon}
                </Box>
            )}
            <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                {title}
            </Typography>
            {description && (
                <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5, maxWidth: 400 }}>
                    {description}
                </Typography>
            )}
            {action && <Box sx={{ mt: 2.5 }}>{action}</Box>}
        </Paper>
    );
};

export default EmptyState;
