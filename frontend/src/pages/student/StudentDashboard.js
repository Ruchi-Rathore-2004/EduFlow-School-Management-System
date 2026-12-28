import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Button, Paper, Typography } from '@mui/material';
import StudentSideBar from './StudentSideBar';
import StudentHomePage from './StudentHomePage';
import StudentProfile from './StudentProfile';
import StudentSubjects from './StudentSubjects';
import ViewStdAttendance from './ViewStdAttendance';
import StudentComplain from './StudentComplain';
import Logout from '../Logout';
import TimetableComponent from '../../components/TimetableComponent';
import DashboardLayout from '../../components/ui/DashboardLayout';
import { logoutUser } from '../../redux/userRelated/userHandle';

const StudentDashboard = () => {
    const currentUser = useSelector((state) => state.user.currentUser);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    if (currentUser?.enrollmentStatus === 'pending') {
        return (
            <DashboardLayout portalTitle="Student Portal" roleLabel="Enrollment Pending" sidebarContent={null}>
                <Box sx={{ maxWidth: 620, mx: 'auto', mt: { xs: 2, md: 7 } }}>
                    <Paper elevation={0} sx={{ p: { xs: 3, sm: 5 }, borderRadius: '18px', border: '1px solid', borderColor: 'divider' }}>
                        <Typography variant="h5" sx={{ fontWeight: 800, mb: 1.5 }}>Welcome, {currentUser.name}</Typography>
                        <Alert severity="info" sx={{ mb: 3 }}>
                            Your account is ready. A school administrator must enroll it in a class before school records and dashboard features become available.
                        </Alert>
                        <Button variant="contained" onClick={() => { dispatch(logoutUser()); navigate('/'); }}>
                            Sign Out
                        </Button>
                    </Paper>
                </Box>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout
            portalTitle="Student Portal"
            roleLabel="Student"
            sidebarContent={<StudentSideBar />}
        >
            <Routes>
                <Route path="/" element={<StudentHomePage />} />
                <Route path='*' element={<Navigate to="/" />} />
                <Route path="/Student/dashboard" element={<StudentHomePage />} />
                <Route path="/Student/profile" element={<StudentProfile />} />
                <Route path="/Student/timetable" element={<TimetableComponent />} />

                <Route path="/Student/subjects" element={<StudentSubjects />} />
                <Route path="/Student/attendance" element={<ViewStdAttendance />} />
                <Route path="/Student/complain" element={<StudentComplain />} />

                <Route path="/logout" element={<Logout />} />
            </Routes>
        </DashboardLayout>
    );
};

export default StudentDashboard;
