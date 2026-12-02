import * as React from 'react';
import { Divider, Box } from '@mui/material';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import FeedbackOutlinedIcon from '@mui/icons-material/FeedbackOutlined';
import ClassOutlinedIcon from '@mui/icons-material/ClassOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import { SidebarNavItem, SidebarSectionLabel } from '../../components/ui/SidebarNav';

const TeacherSideBar = ({ collapsed = false, onNavigate }) => {
    return (
        <Box sx={{ py: 1.5 }}>
            <SidebarSectionLabel label="Faculty Portal" collapsed={collapsed} />

            <SidebarNavItem
                to="/"
                label="Dashboard"
                icon={<DashboardOutlinedIcon />}
                matchPaths={['/', '/Teacher/dashboard']}
                collapsed={collapsed}
                onNavigate={onNavigate}
            />
            <SidebarNavItem
                to="/Teacher/class"
                label="Class Roster"
                icon={<ClassOutlinedIcon />}
                matchPaths={['/Teacher/class']}
                collapsed={collapsed}
                onNavigate={onNavigate}
            />
            <SidebarNavItem
                to="/Teacher/timetable"
                label="Timetable"
                icon={<CalendarMonthOutlinedIcon />}
                collapsed={collapsed}
                onNavigate={onNavigate}
            />
            <SidebarNavItem
                to="/Teacher/complain"
                label="Feedback & Issues"
                icon={<FeedbackOutlinedIcon />}
                collapsed={collapsed}
                onNavigate={onNavigate}
            />

            <Divider sx={{ my: 1.5, borderColor: 'rgba(148, 163, 184, 0.12)' }} />
            <SidebarSectionLabel label="Account" collapsed={collapsed} />

            <SidebarNavItem
                to="/Teacher/profile"
                label="Profile"
                icon={<AccountCircleOutlinedIcon />}
                collapsed={collapsed}
                onNavigate={onNavigate}
            />
            <SidebarNavItem
                to="/logout"
                label="Sign Out"
                icon={<ExitToAppIcon />}
                danger
                collapsed={collapsed}
                onNavigate={onNavigate}
            />
        </Box>
    );
};

export default TeacherSideBar;
