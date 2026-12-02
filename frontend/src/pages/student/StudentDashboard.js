import { Navigate, Route, Routes } from 'react-router-dom';
import StudentSideBar from './StudentSideBar';
import StudentHomePage from './StudentHomePage';
import StudentProfile from './StudentProfile';
import StudentSubjects from './StudentSubjects';
import ViewStdAttendance from './ViewStdAttendance';
import StudentComplain from './StudentComplain';
import Logout from '../Logout';
import TimetableComponent from '../../components/TimetableComponent';
import DashboardLayout from '../../components/ui/DashboardLayout';

const StudentDashboard = () => {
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
