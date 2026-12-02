import React from 'react';
import { Box, Typography } from '@mui/material';

const EduFlowLogo = ({ size = 'medium', color = 'light', showSubtitle = true }) => {
  const isSmall = size === 'small';
  const isLarge = size === 'large';

  const iconSize = isSmall ? 30 : isLarge ? 46 : 36;
  const titleSize = isSmall ? '1.1rem' : isLarge ? '1.75rem' : '1.35rem';

  const textColor = color === 'dark' ? '#0f172a' : '#ffffff';
  const subtextColor = color === 'dark' ? '#64748b' : '#94a3b8';

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.4, textDecoration: 'none', userSelect: 'none' }}>
      <Box
        sx={{
          width: iconSize,
          height: iconSize,
          borderRadius: isSmall ? '8px' : '11px',
          background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 60%, #3b82f6 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)',
          flexShrink: 0,
        }}
      >
        <svg
          width={iconSize * 0.58}
          height={iconSize * 0.58}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 3L2 8L12 13L22 8L12 3Z"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 10.5V16.5C5 16.5 8 19.5 12 19.5C16 19.5 19 16.5 19 16.5V10.5"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22 8V16"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 800,
            fontSize: titleSize,
            color: textColor,
            letterSpacing: '-0.03em',
            fontFamily: "'Inter', sans-serif",
            display: 'flex',
            alignItems: 'center',
          }}
        >
          Edu<span style={{ color: color === 'dark' ? '#4f46e5' : '#818cf8' }}>Flow</span>
        </Typography>
        {showSubtitle && !isSmall && (
          <Typography
            variant="caption"
            sx={{
              fontSize: '0.64rem',
              fontWeight: 600,
              color: subtextColor,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              mt: '3px',
            }}
          >
            School Workspace
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default EduFlowLogo;
