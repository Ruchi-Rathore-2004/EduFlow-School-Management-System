import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Button, Paper, Typography } from '@mui/material';
import TeacherSideBar from './TeacherSideBar';
import Logout from '../Logout';
import StudentAttendance from '../admin/studentRelated/StudentAttendance';
import TeacherClassDetails from './TeacherClassDetails';
import TeacherComplain from './TeacherComplain';
import TeacherHomePage from './TeacherHomePage';
import TeacherProfile from './TeacherProfile';
import TeacherViewStudent from './TeacherViewStudent';
import StudentExamMarks from '../admin/studentRelated/StudentExamMarks';
import TimetableComponent from '../../components/TimetableComponent';
import DashboardLayout from '../../components/ui/DashboardLayout';
import { logoutUser } from '../../redux/userRelated/userHandle';

const TeacherDashboard = () => {
    const currentUser = useSelector((state) => state.user.currentUser);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    if (currentUser?.registrationStatus === 'pending') {
        return (
            <DashboardLayout portalTitle="Faculty Workspace" roleLabel="Assignment Pending" sidebarContent={null}>
                <Box sx={{ maxWidth: 620, mx: 'auto', mt: { xs: 2, md: 7 } }}>
                    <Paper elevation={0} sx={{ p: { xs: 3, sm: 5 }, borderRadius: '18px', border: '1px solid', borderColor: 'divider' }}>
                        <Typography variant="h5" sx={{ fontWeight: 800, mb: 1.5 }}>Welcome, {currentUser.name}</Typography>
                        <Alert severity="info" sx={{ mb: 3 }}>
                            Your account is registered with your school. An administrator must assign your class and subject before faculty dashboard access is enabled.
                        </Alert>
                        <Button variant="contained" onClick={() => { dispatch(logoutUser()); navigate('/'); }}>Sign Out</Button>
                    </Paper>
                </Box>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout
            portalTitle="Faculty Workspace"
            roleLabel="Teacher"
            sidebarContent={<TeacherSideBar />}
        >
            <Routes>
                <Route path="/" element={<TeacherHomePage />} />
                <Route path='*' element={<Navigate to="/" />} />
                <Route path="/Teacher/dashboard" element={<TeacherHomePage />} />
                <Route path="/Teacher/profile" element={<TeacherProfile />} />
                <Route path="/Teacher/timetable" element={<TimetableComponent />} />

                <Route path="/Teacher/complain" element={<TeacherComplain />} />

                <Route path="/Teacher/class" element={<TeacherClassDetails />} />
                <Route path="/Teacher/class/student/:id" element={<TeacherViewStudent />} />

                <Route path="/Teacher/class/student/attendance/:studentID/:subjectID" element={<StudentAttendance situation="Subject" />} />
                <Route path="/Teacher/class/student/marks/:studentID/:subjectID" element={<StudentExamMarks situation="Subject" />} />

                <Route path="/logout" element={<Logout />} />
            </Routes>
        </DashboardLayout>
    );
};

export default TeacherDashboard;
