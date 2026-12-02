import React from 'react';
import { Box, Paper, Typography, IconButton, Tooltip, alpha } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';

const PageHeader = ({
    title,
    subtitle,
    icon,
    accentColor = '#4f46e5',
    actions,
    showBack = false,
    backTo,
    badge,
}) => {
    const navigate = useNavigate();

    return (
        <Paper
            elevation={0}
            sx={{
                p: { xs: 2.5, sm: 3 },
                mb: 3,
                borderRadius: '16px',
                border: (theme) => `1px solid ${theme.palette.divider}`,
                backgroundColor: 'background.paper',
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'flex-start', sm: 'center' },
                justifyContent: 'space-between',
                gap: 2,
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75, minWidth: 0 }}>
                {showBack && (
                    <Tooltip title="Go back">
                        <IconButton
                            onClick={() => (backTo ? navigate(backTo) : navigate(-1))}
                            size="small"
                            sx={{
                                border: (theme) => `1px solid ${theme.palette.divider}`,
                                borderRadius: '10px',
                                color: 'text.secondary',
                                '&:hover': {
                                    color: 'text.primary',
                                    backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.06),
                                },
                            }}
                        >
                            <ArrowBackIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>
                )}

                {icon && (
                    <Box
                        sx={{
                            width: 44,
                            height: 44,
                            borderRadius: '12px',
                            backgroundColor: alpha(accentColor, 0.1),
                            border: `1px solid ${alpha(accentColor, 0.18)}`,
                            color: accentColor,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                        }}
                    >
                        {icon}
                    </Box>
                )}

                <Box sx={{ minWidth: 0 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, flexWrap: 'wrap' }}>
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 700,
                                color: 'text.primary',
                                lineHeight: 1.25,
                                fontSize: { xs: '1.05rem', sm: '1.15rem' },
                            }}
                        >
                            {title}
                        </Typography>
                        {badge}
                    </Box>
                    {subtitle && (
                        <Typography
                            variant="body2"
                            sx={{
                                color: 'text.secondary',
                                mt: 0.25,
                                fontSize: '0.84rem',
                            }}
                        >
                            {subtitle}
                        </Typography>
                    )}
                </Box>
            </Box>

            {actions && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, flexWrap: 'wrap', width: { xs: '100%', sm: 'auto' } }}>
                    {actions}
                </Box>
            )}
        </Paper>
    );
};

export default PageHeader;
