import React from 'react';
import {
    ListItemButton,
    ListItemIcon,
    ListItemText,
    ListSubheader,
    Tooltip,
} from '@mui/material';
import { Link, useLocation } from 'react-router-dom';

export const SidebarSectionLabel = ({ label, collapsed }) => {
    if (collapsed) return null;
    return (
        <ListSubheader
            component="div"
            sx={{
                backgroundColor: 'transparent',
                color: '#64748b',
                fontWeight: 700,
                fontSize: '0.68rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                px: 2.5,
                py: 0.75,
                lineHeight: '24px',
            }}
        >
            {label}
        </ListSubheader>
    );
};

export const SidebarNavItem = ({
    to,
    label,
    icon,
    matchPaths = [],
    exact = false,
    danger = false,
    collapsed = false,
    onNavigate,
}) => {
    const location = useLocation();
    const pathsToCheck = matchPaths.length > 0 ? matchPaths : [to];

    const isActive = pathsToCheck.some((p) =>
        exact || p === '/'
            ? location.pathname === p
            : location.pathname.startsWith(p)
    );

    const content = (
        <ListItemButton
            component={Link}
            to={to}
            onClick={onNavigate}
            sx={{
                my: 0.35,
                mx: 1.25,
                px: collapsed ? 1.5 : 1.75,
                py: 1,
                borderRadius: '10px',
                justifyContent: collapsed ? 'center' : 'flex-start',
                backgroundColor: isActive
                    ? 'rgba(99, 102, 241, 0.16)'
                    : 'transparent',
                color: danger
                    ? '#f87171'
                    : isActive
                    ? '#c7d2fe'
                    : '#94a3b8',
                position: 'relative',
                transition: 'all 0.16s ease',
                '&::before': isActive
                    ? {
                          content: '""',
                          position: 'absolute',
                          left: 0,
                          top: '20%',
                          bottom: '20%',
                          width: '3px',
                          borderRadius: '0 4px 4px 0',
                          backgroundColor: '#818cf8',
                      }
                    : undefined,
                '&:hover': {
                    backgroundColor: danger
                        ? 'rgba(239, 68, 68, 0.12)'
                        : 'rgba(255, 255, 255, 0.06)',
                    color: danger ? '#fca5a5' : '#ffffff',
                },
            }}
        >
            <ListItemIcon
                sx={{
                    minWidth: collapsed ? 0 : 36,
                    justifyContent: 'center',
                    color: danger
                        ? '#f87171'
                        : isActive
                        ? '#a5b4fc'
                        : '#94a3b8',
                    '& svg': { fontSize: 20 },
                }}
            >
                {icon}
            </ListItemIcon>
            {!collapsed && (
                <ListItemText
                    primary={label}
                    primaryTypographyProps={{
                        fontSize: '0.875rem',
                        fontWeight: isActive ? 600 : 500,
                        noWrap: true,
                    }}
                />
            )}
        </ListItemButton>
    );

    if (collapsed) {
        return (
            <Tooltip title={label} placement="right" arrow>
                {content}
            </Tooltip>
        );
    }

    return content;
};
