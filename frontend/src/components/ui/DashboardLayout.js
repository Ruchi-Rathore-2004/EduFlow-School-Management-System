import React, { useState } from 'react';
import {
    Box,
    Toolbar,
    List,
    Typography,
    Divider,
    IconButton,
    Drawer as MuiDrawer,
    useTheme,
    useMediaQuery,
    Chip,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import { AppBar, Drawer as DesktopDrawer } from '../styles';
import AccountMenu from '../AccountMenu';
import EduFlowLogo from '../EduFlowLogo';
import EduFlowChatbot from '../EduFlowChatbot';

const drawerWidth = 264;

const DashboardLayout = ({ portalTitle, roleLabel, sidebarContent, children }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [desktopOpen, setDesktopOpen] = useState(true);
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleToggle = () => {
        if (isMobile) {
            setMobileOpen((prev) => !prev);
        } else {
            setDesktopOpen((prev) => !prev);
        }
    };

    const handleMobileClose = () => {
        if (isMobile) {
            setMobileOpen(false);
        }
    };

    const drawerHeader = (showClose = true) => (
        <Toolbar
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                px: 2,
                minHeight: '64px !important',
                backgroundColor: '#0b1120',
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', overflow: 'hidden', pl: 0.5 }}>
                {(desktopOpen || isMobile) ? (
                    <EduFlowLogo size="small" color="light" />
                ) : (
                    <EduFlowLogo size="small" color="light" showSubtitle={false} />
                )}
            </Box>
            {showClose && (desktopOpen || isMobile) && (
                <IconButton
                    onClick={handleToggle}
                    aria-label="Collapse sidebar"
                    size="small"
                    sx={{
                        color: '#94a3b8',
                        '&:hover': { color: '#ffffff', backgroundColor: 'rgba(255,255,255,0.08)' },
                    }}
                >
                    <ChevronLeftIcon fontSize="small" />
                </IconButton>
            )}
        </Toolbar>
    );

    const renderedSidebar = React.isValidElement(sidebarContent)
        ? React.cloneElement(sidebarContent, {
              collapsed: !isMobile && !desktopOpen,
              onNavigate: handleMobileClose,
          })
        : sidebarContent;

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: 'background.default' }}>
            <AppBar open={!isMobile && desktopOpen} position="fixed">
                <Toolbar
                    sx={{
                        px: { xs: 1.5, sm: 3 },
                        minHeight: '64px !important',
                        justifyContent: 'space-between',
                        gap: 1,
                    }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
                        {(isMobile || !desktopOpen) && (
                            <IconButton
                                edge="start"
                                color="inherit"
                                aria-label="Open navigation menu"
                                onClick={handleToggle}
                                sx={{
                                    borderRadius: '10px',
                                    border: `1px solid ${theme.palette.divider}`,
                                    width: 38,
                                    height: 38,
                                }}
                            >
                                <MenuIcon fontSize="small" />
                            </IconButton>
                        )}

                        {isMobile && <EduFlowLogo size="small" color={theme.palette.mode === 'dark' ? 'light' : 'dark'} />}

                        <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 1.25 }}>
                            <Typography
                                component="h1"
                                variant="subtitle1"
                                noWrap
                                sx={{
                                    fontWeight: 700,
                                    fontSize: '1rem',
                                    color: 'text.primary',
                                }}
                            >
                                {portalTitle}
                            </Typography>
                            {roleLabel && (
                                <Chip
                                    label={roleLabel}
                                    size="small"
                                    sx={{
                                        height: 22,
                                        fontSize: '0.7rem',
                                        fontWeight: 700,
                                        backgroundColor: theme.palette.mode === 'dark'
                                            ? 'rgba(99, 102, 241, 0.16)'
                                            : '#eef2ff',
                                        color: theme.palette.mode === 'dark' ? '#a5b4fc' : '#4f46e5',
                                    }}
                                />
                            )}
                        </Box>
                    </Box>

                    <AccountMenu />
                </Toolbar>
            </AppBar>

            {/* Mobile / Tablet Slide-over Drawer */}
            <MuiDrawer
                variant="temporary"
                open={mobileOpen}
                onClose={handleMobileClose}
                ModalProps={{ keepMounted: true }}
                sx={{
                    display: { xs: 'block', md: 'none' },
                    '& .MuiDrawer-paper': {
                        width: drawerWidth,
                        boxSizing: 'border-box',
                        backgroundColor: '#0b1120',
                        color: '#f8fafc',
                        borderRight: '1px solid rgba(148, 163, 184, 0.12)',
                    },
                }}
            >
                {drawerHeader(true)}
                <Divider sx={{ borderColor: 'rgba(148, 163, 184, 0.12)' }} />
                <List component="nav" sx={{ px: 0, flexGrow: 1, overflowY: 'auto' }}>
                    {renderedSidebar}
                </List>
            </MuiDrawer>

            {/* Desktop Collapsible Permanent Drawer */}
            <DesktopDrawer
                variant="permanent"
                open={desktopOpen}
                sx={{ display: { xs: 'none', md: 'block' } }}
            >
                {drawerHeader(true)}
                <Divider sx={{ borderColor: 'rgba(148, 163, 184, 0.12)' }} />
                <List component="nav" sx={{ px: 0, flexGrow: 1, overflowY: 'auto' }}>
                    {renderedSidebar}
                </List>
            </DesktopDrawer>

            {/* Main Content */}
            <Box
                component="main"
                sx={{
                    backgroundColor: 'background.default',
                    flexGrow: 1,
                    minWidth: 0,
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                <Toolbar sx={{ minHeight: '64px !important' }} />
                <Box
                    sx={{
                        p: { xs: 2, sm: 3, md: 4 },
                        width: '100%',
                        maxWidth: 1440,
                        mx: 'auto',
                        flexGrow: 1,
                    }}
                >
                    {children}
                </Box>
            </Box>

            <EduFlowChatbot />
        </Box>
    );
};

export default DashboardLayout;
