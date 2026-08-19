import * as React from 'react';
import { Divider, ListItemButton, ListItemIcon, ListItemText, ListSubheader, Box } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import AnnouncementOutlinedIcon from '@mui/icons-material/AnnouncementOutlined';
import ClassOutlinedIcon from '@mui/icons-material/ClassOutlined';
import AssignmentIcon from '@mui/icons-material/Assignment';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

const StudentSideBar = () => {
    const location = useLocation();

    const getItemStyle = (path, exact = false) => {
        const isActive = exact ? location.pathname === path : location.pathname.startsWith(path);
        return {
            my: 0.5,
            mx: 1,
            borderRadius: '10px',
            backgroundColor: isActive ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
            color: isActive ? '#818cf8' : '#94a3b8',
            borderLeft: isActive ? '3px solid #6366f1' : '3px solid transparent',
            '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                color: '#ffffff',
            },
        };
    };

    const getIconColor = (path, exact = false) => {
        const isActive = exact ? location.pathname === path : location.pathname.startsWith(path);
        return isActive ? '#818cf8' : '#94a3b8';
    };

    return (
        <Box sx={{ py: 1 }}>
            <ListSubheader component="div" sx={{ backgroundColor: 'transparent', color: '#64748b', fontWeight: 700, fontSize: '0.68rem', letterSpacing: '0.08em', textTransform: 'uppercase', px: 3, py: 1 }}>
                Student Portal
            </ListSubheader>

            <ListItemButton component={Link} to="/" sx={getItemStyle("/", true)}>
                <ListItemIcon sx={{ minWidth: 40, color: getIconColor("/", true) }}>
                    <DashboardIcon />
                </ListItemIcon>
                <ListItemText primary="Dashboard" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600 }} />
            </ListItemButton>

            <ListItemButton component={Link} to="/Student/subjects" sx={getItemStyle("/Student/subjects")}>
                <ListItemIcon sx={{ minWidth: 40, color: getIconColor("/Student/subjects") }}>
                    <AssignmentIcon />
                </ListItemIcon>
                <ListItemText primary="Subjects & Marks" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600 }} />
            </ListItemButton>

            <ListItemButton component={Link} to="/Student/attendance" sx={getItemStyle("/Student/attendance")}>
                <ListItemIcon sx={{ minWidth: 40, color: getIconColor("/Student/attendance") }}>
                    <ClassOutlinedIcon />
                </ListItemIcon>
                <ListItemText primary="My Attendance" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600 }} />
            </ListItemButton>

            <ListItemButton component={Link} to="/Student/timetable" sx={getItemStyle("/Student/timetable")}>
                <ListItemIcon sx={{ minWidth: 40, color: getIconColor("/Student/timetable") }}>
                    <CalendarMonthIcon />
                </ListItemIcon>
                <ListItemText primary="Timetable" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600 }} />
            </ListItemButton>

            <ListItemButton component={Link} to="/Student/complain" sx={getItemStyle("/Student/complain")}>
                <ListItemIcon sx={{ minWidth: 40, color: getIconColor("/Student/complain") }}>
                    <AnnouncementOutlinedIcon />
                </ListItemIcon>
                <ListItemText primary="Complain / Feedback" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600 }} />
            </ListItemButton>

            <Divider sx={{ my: 1.5, borderColor: '#1e293b' }} />

            <ListSubheader component="div" sx={{ backgroundColor: 'transparent', color: '#64748b', fontWeight: 700, fontSize: '0.68rem', letterSpacing: '0.08em', textTransform: 'uppercase', px: 3, py: 1 }}>
                Account Settings
            </ListSubheader>

            <ListItemButton component={Link} to="/Student/profile" sx={getItemStyle("/Student/profile")}>
                <ListItemIcon sx={{ minWidth: 40, color: getIconColor("/Student/profile") }}>
                    <AccountCircleOutlinedIcon />
                </ListItemIcon>
                <ListItemText primary="Profile" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600 }} />
            </ListItemButton>

            <ListItemButton component={Link} to="/logout" sx={getItemStyle("/logout")}>
                <ListItemIcon sx={{ minWidth: 40, color: '#ef4444' }}>
                    <ExitToAppIcon />
                </ListItemIcon>
                <ListItemText primary="Logout" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600, color: '#ef4444' }} />
            </ListItemButton>
        </Box>
    );
};

export default StudentSideBar;