import { Navigate, Route, Routes } from 'react-router-dom';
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

const TeacherDashboard = () => {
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
