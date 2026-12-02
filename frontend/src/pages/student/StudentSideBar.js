import * as React from 'react';
import { Divider, Box } from '@mui/material';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import FeedbackOutlinedIcon from '@mui/icons-material/FeedbackOutlined';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import { SidebarNavItem, SidebarSectionLabel } from '../../components/ui/SidebarNav';

const StudentSideBar = ({ collapsed = false, onNavigate }) => {
    return (
        <Box sx={{ py: 1.5 }}>
            <SidebarSectionLabel label="Student Portal" collapsed={collapsed} />

            <SidebarNavItem
                to="/"
                label="Dashboard"
                icon={<DashboardOutlinedIcon />}
                matchPaths={['/', '/Student/dashboard']}
                collapsed={collapsed}
                onNavigate={onNavigate}
            />
            <SidebarNavItem
                to="/Student/subjects"
                label="Subjects & Marks"
                icon={<MenuBookOutlinedIcon />}
                collapsed={collapsed}
                onNavigate={onNavigate}
            />
            <SidebarNavItem
                to="/Student/attendance"
                label="My Attendance"
                icon={<FactCheckOutlinedIcon />}
                collapsed={collapsed}
                onNavigate={onNavigate}
            />
            <SidebarNavItem
                to="/Student/timetable"
                label="Timetable"
                icon={<CalendarMonthOutlinedIcon />}
                collapsed={collapsed}
                onNavigate={onNavigate}
            />
            <SidebarNavItem
                to="/Student/complain"
                label="Complain / Feedback"
                icon={<FeedbackOutlinedIcon />}
                collapsed={collapsed}
                onNavigate={onNavigate}
            />

            <Divider sx={{ my: 1.5, borderColor: 'rgba(148, 163, 184, 0.12)' }} />
            <SidebarSectionLabel label="Account" collapsed={collapsed} />

            <SidebarNavItem
                to="/Student/profile"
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

export default StudentSideBar;
