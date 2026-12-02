import * as React from 'react';
import { Divider, Box } from '@mui/material';
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import AnnouncementOutlinedIcon from '@mui/icons-material/AnnouncementOutlined';
import ClassOutlinedIcon from '@mui/icons-material/ClassOutlined';
import SupervisorAccountOutlinedIcon from '@mui/icons-material/SupervisorAccountOutlined';
import ReportProblemOutlinedIcon from '@mui/icons-material/ReportProblemOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import { SidebarNavItem, SidebarSectionLabel } from '../../components/ui/SidebarNav';

const SideBar = ({ collapsed = false, onNavigate }) => {
    return (
        <Box sx={{ py: 1.5 }}>
            <SidebarSectionLabel label="Workspace" collapsed={collapsed} />

            <SidebarNavItem
                to="/"
                label="Dashboard"
                icon={<DashboardOutlinedIcon />}
                matchPaths={['/', '/Admin/dashboard']}
                collapsed={collapsed}
                onNavigate={onNavigate}
            />
            <SidebarNavItem
                to="/Admin/classes"
                label="Classes"
                icon={<ClassOutlinedIcon />}
                matchPaths={['/Admin/classes', '/Admin/addclass', '/Admin/class']}
                collapsed={collapsed}
                onNavigate={onNavigate}
            />
            <SidebarNavItem
                to="/Admin/subjects"
                label="Subjects"
                icon={<MenuBookOutlinedIcon />}
                matchPaths={['/Admin/subjects', '/Admin/addsubject', '/Admin/subject']}
                collapsed={collapsed}
                onNavigate={onNavigate}
            />
            <SidebarNavItem
                to="/Admin/teachers"
                label="Teachers"
                icon={<SupervisorAccountOutlinedIcon />}
                matchPaths={['/Admin/teachers']}
                collapsed={collapsed}
                onNavigate={onNavigate}
            />
            <SidebarNavItem
                to="/Admin/students"
                label="Students"
                icon={<PersonOutlineIcon />}
                matchPaths={['/Admin/students', '/Admin/addstudents']}
                collapsed={collapsed}
                onNavigate={onNavigate}
            />
            <SidebarNavItem
                to="/Admin/timetable"
                label="Timetable"
                icon={<CalendarMonthOutlinedIcon />}
                collapsed={collapsed}
                onNavigate={onNavigate}
            />

            <Divider sx={{ my: 1.5, borderColor: 'rgba(148, 163, 184, 0.12)' }} />
            <SidebarSectionLabel label="Communication" collapsed={collapsed} />

            <SidebarNavItem
                to="/Admin/notices"
                label="Notices"
                icon={<AnnouncementOutlinedIcon />}
                matchPaths={['/Admin/notices', '/Admin/addnotice']}
                collapsed={collapsed}
                onNavigate={onNavigate}
            />
            <SidebarNavItem
                to="/Admin/complains"
                label="Complaints"
                icon={<ReportProblemOutlinedIcon />}
                collapsed={collapsed}
                onNavigate={onNavigate}
            />

            <Divider sx={{ my: 1.5, borderColor: 'rgba(148, 163, 184, 0.12)' }} />
            <SidebarSectionLabel label="Account" collapsed={collapsed} />

            <SidebarNavItem
                to="/Admin/profile"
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

export default SideBar;
