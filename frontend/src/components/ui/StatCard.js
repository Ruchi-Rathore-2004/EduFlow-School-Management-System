import React from 'react';
import { Paper, Box, Typography, alpha } from '@mui/material';
import CountUp from 'react-countup';

const StatCard = ({
    title,
    value = 0,
    prefix = '',
    suffix = '',
    decimals = 0,
    icon,
    accentColor = '#4f46e5',
    sublabel,
    onClick,
}) => {
    return (
        <Paper
            elevation={0}
            onClick={onClick}
            sx={{
                p: 2.75,
                height: '100%',
                borderRadius: '16px',
                border: (theme) => `1px solid ${theme.palette.divider}`,
                backgroundColor: 'background.paper',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 2,
                cursor: onClick ? 'pointer' : 'default',
                transition: 'transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s ease, border-color 0.2s ease',
                '&:hover': {
                    transform: 'translateY(-2px)',
                    borderColor: alpha(accentColor, 0.45),
                    boxShadow: (theme) =>
                        theme.palette.mode === 'dark'
                            ? '0 10px 24px -6px rgba(0, 0, 0, 0.45)'
                            : '0 10px 24px -6px rgba(15, 23, 42, 0.08)',
                },
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1.5 }}>
                <Box>
                    <Typography
                        variant="caption"
                        sx={{
                            color: 'text.secondary',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.06em',
                            fontSize: '0.72rem',
                        }}
                    >
                        {title}
                    </Typography>
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 700,
                            color: 'text.primary',
                            mt: 0.75,
                            fontVariantNumeric: 'tabular-nums',
                            fontSize: { xs: '1.65rem', sm: '1.9rem' },
                            lineHeight: 1.15,
                        }}
                    >
                        <CountUp
                            start={0}
                            end={Number(value) || 0}
                            duration={1.4}
                            decimals={decimals}
                            prefix={prefix}
                            suffix={suffix}
                            separator=","
                        />
                    </Typography>
                </Box>

                {icon && (
                    <Box
                        sx={{
                            width: 46,
                            height: 46,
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
            </Box>

            {sublabel && (
                <Typography
                    variant="caption"
                    sx={{
                        color: 'text.secondary',
                        fontSize: '0.78rem',
                        fontWeight: 500,
                    }}
                >
                    {sublabel}
                </Typography>
            )}
        </Paper>
    );
};

export default StatCard;
