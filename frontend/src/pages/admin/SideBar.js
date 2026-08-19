import * as React from 'react';
import { Divider, ListItemButton, ListItemIcon, ListItemText, ListSubheader, Box } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';

import DashboardIcon from "@mui/icons-material/Dashboard";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import AnnouncementOutlinedIcon from '@mui/icons-material/AnnouncementOutlined';
import ClassOutlinedIcon from '@mui/icons-material/ClassOutlined';
import SupervisorAccountOutlinedIcon from '@mui/icons-material/SupervisorAccountOutlined';
import ReportIcon from '@mui/icons-material/Report';
import AssignmentIcon from '@mui/icons-material/Assignment';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

const SideBar = () => {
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
                Main Portal
            </ListSubheader>

            <ListItemButton component={Link} to="/" sx={getItemStyle("/", true)}>
                <ListItemIcon sx={{ minWidth: 40, color: getIconColor("/", true) }}>
                    <DashboardIcon />
                </ListItemIcon>
                <ListItemText primary="Dashboard" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600 }} />
            </ListItemButton>

            <ListItemButton component={Link} to="/Admin/classes" sx={getItemStyle("/Admin/classes")}>
                <ListItemIcon sx={{ minWidth: 40, color: getIconColor("/Admin/classes") }}>
                    <ClassOutlinedIcon />
                </ListItemIcon>
                <ListItemText primary="Classes" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600 }} />
            </ListItemButton>

            <ListItemButton component={Link} to="/Admin/subjects" sx={getItemStyle("/Admin/subjects")}>
                <ListItemIcon sx={{ minWidth: 40, color: getIconColor("/Admin/subjects") }}>
                    <AssignmentIcon />
                </ListItemIcon>
                <ListItemText primary="Subjects" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600 }} />
            </ListItemButton>

            <ListItemButton component={Link} to="/Admin/teachers" sx={getItemStyle("/Admin/teachers")}>
                <ListItemIcon sx={{ minWidth: 40, color: getIconColor("/Admin/teachers") }}>
                    <SupervisorAccountOutlinedIcon />
                </ListItemIcon>
                <ListItemText primary="Teachers" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600 }} />
            </ListItemButton>

            <ListItemButton component={Link} to="/Admin/students" sx={getItemStyle("/Admin/students")}>
                <ListItemIcon sx={{ minWidth: 40, color: getIconColor("/Admin/students") }}>
                    <PersonOutlineIcon />
                </ListItemIcon>
                <ListItemText primary="Students" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600 }} />
            </ListItemButton>

            <ListItemButton component={Link} to="/Admin/timetable" sx={getItemStyle("/Admin/timetable")}>
                <ListItemIcon sx={{ minWidth: 40, color: getIconColor("/Admin/timetable") }}>
                    <CalendarMonthIcon />
                </ListItemIcon>
                <ListItemText primary="Timetable" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600 }} />
            </ListItemButton>

            <Divider sx={{ my: 1.5, borderColor: '#1e293b' }} />

            <ListSubheader component="div" sx={{ backgroundColor: 'transparent', color: '#64748b', fontWeight: 700, fontSize: '0.68rem', letterSpacing: '0.08em', textTransform: 'uppercase', px: 3, py: 1 }}>
                Communication
            </ListSubheader>

            <ListItemButton component={Link} to="/Admin/notices" sx={getItemStyle("/Admin/notices")}>
                <ListItemIcon sx={{ minWidth: 40, color: getIconColor("/Admin/notices") }}>
                    <AnnouncementOutlinedIcon />
                </ListItemIcon>
                <ListItemText primary="Notices" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600 }} />
            </ListItemButton>

            <ListItemButton component={Link} to="/Admin/complains" sx={getItemStyle("/Admin/complains")}>
                <ListItemIcon sx={{ minWidth: 40, color: getIconColor("/Admin/complains") }}>
                    <ReportIcon />
                </ListItemIcon>
                <ListItemText primary="Complaints" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600 }} />
            </ListItemButton>

            <Divider sx={{ my: 1.5, borderColor: '#1e293b' }} />

            <ListSubheader component="div" sx={{ backgroundColor: 'transparent', color: '#64748b', fontWeight: 700, fontSize: '0.68rem', letterSpacing: '0.08em', textTransform: 'uppercase', px: 3, py: 1 }}>
                Account Settings
            </ListSubheader>

            <ListItemButton component={Link} to="/Admin/profile" sx={getItemStyle("/Admin/profile")}>
                <ListItemIcon sx={{ minWidth: 40, color: getIconColor("/Admin/profile") }}>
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

export default SideBar;
