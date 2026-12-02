import { useEffect, useState } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { getClassDetails, getClassStudents, getSubjectList } from "../../../redux/sclassRelated/sclassHandle";
import { getAllTeachers } from "../../../redux/teacherRelated/teacherHandle";
import {
    Box, Tab, IconButton, Paper, Grid, Button, Tooltip, useTheme
} from '@mui/material';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { BlueButton, PurpleButton } from "../../../components/buttonStyles";
import TableTemplate from "../../../components/TableTemplate";
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import SpeedDialTemplate from "../../../components/SpeedDialTemplate";
import Popup from "../../../components/Popup";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import PostAddIcon from '@mui/icons-material/PostAdd';
import ClassOutlinedIcon from '@mui/icons-material/ClassOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';
import SupervisorAccountOutlinedIcon from '@mui/icons-material/SupervisorAccountOutlined';
import PageHeader from "../../../components/ui/PageHeader";
import StatCard from "../../../components/ui/StatCard";
import EmptyState from "../../../components/ui/EmptyState";
import LoadingState from "../../../components/ui/LoadingState";

const ClassDetails = () => {
    const theme = useTheme();
    const params = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { subjectsList, sclassStudents, sclassDetails, loading, error, response, getresponse } = useSelector((state) => state.sclass);
    const { teachersList } = useSelector((state) => state.teacher);
    const { currentUser } = useSelector((state) => state.user);

    const classID = params.id;

    useEffect(() => {
        dispatch(getClassDetails(classID, "Sclass"));
        dispatch(getSubjectList(classID, "ClassSubjects"));
        dispatch(getClassStudents(classID));
        if (currentUser?._id) {
            dispatch(getAllTeachers(currentUser._id));
        }
    }, [dispatch, classID, currentUser?._id]);

    if (error) {
        console.log(error);
    }

    const [value, setValue] = useState('1');
    const handleChange = (event, newValue) => setValue(newValue);

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");

    const deleteHandler = () => {
        setMessage("Sorry the delete function has been disabled for now.");
        setShowPopup(true);
    };

    const classTeachers = Array.isArray(teachersList)
        ? teachersList.filter((t) => (t.teachSclass?._id || t.teachSclass) === classID)
        : [];

    const subjectColumns = [
        { id: 'name', label: 'Subject Name', minWidth: 170 },
        { id: 'code', label: 'Subject Code', minWidth: 120 },
    ];

    const subjectRows = Array.isArray(subjectsList) && subjectsList.length > 0
        ? subjectsList.map((subject) => ({
            name: subject.subName,
            code: subject.subCode,
            id: subject._id,
        }))
        : [];

    const SubjectsButtonHaver = ({ row }) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <BlueButton
                variant="contained"
                size="small"
                onClick={() => navigate(`/Admin/class/subject/${classID}/${row.id}`)}
            >
                View
            </BlueButton>
            <Tooltip title="Delete subject">
                <IconButton onClick={deleteHandler} size="small" color="error">
                    <DeleteOutlineIcon fontSize="small" />
                </IconButton>
            </Tooltip>
        </Box>
    );

    const subjectActions = [
        {
            icon: <PostAddIcon color="primary" />, name: 'Add New Subject',
            action: () => navigate("/Admin/addsubject/" + classID)
        },
        {
            icon: <DeleteOutlineIcon color="error" />, name: 'Delete All Subjects',
            action: deleteHandler
        }
    ];

    const studentColumns = [
        { id: 'name', label: 'Name', minWidth: 170 },
        { id: 'rollNum', label: 'Roll Number', minWidth: 120 },
    ];

    const studentRows = Array.isArray(sclassStudents)
        ? sclassStudents.map((student) => ({
            name: student.name,
            rollNum: student.rollNum,
            id: student._id,
        }))
        : [];

    const StudentsButtonHaver = ({ row }) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', justifyContent: 'center' }}>
            <BlueButton
                variant="contained"
                size="small"
                onClick={() => navigate("/Admin/students/student/" + row.id)}
            >
                View
            </BlueButton>
            <PurpleButton
                variant="contained"
                size="small"
                onClick={() => navigate("/Admin/students/student/attendance/" + row.id)}
            >
                Attendance
            </PurpleButton>
            <Tooltip title="Remove student">
                <IconButton onClick={deleteHandler} size="small" color="error">
                    <PersonRemoveIcon fontSize="small" />
                </IconButton>
            </Tooltip>
        </Box>
    );

    const studentActions = [
        {
            icon: <PersonAddAlt1Icon color="primary" />, name: 'Add New Student',
            action: () => navigate("/Admin/class/addstudents/" + classID)
        },
        {
            icon: <PersonRemoveIcon color="error" />, name: 'Delete All Students',
            action: deleteHandler
        },
    ];

    const teacherColumns = [
        { id: 'name', label: 'Faculty Name', minWidth: 170 },
        { id: 'subject', label: 'Assigned Subject', minWidth: 150 },
    ];

    const teacherRows = classTeachers.map((t) => ({
        name: t.name,
        subject: t.teachSubject?.subName || 'Unassigned',
        id: t._id,
    }));

    const TeachersButtonHaver = ({ row }) => (
        <BlueButton
            variant="contained"
            size="small"
            onClick={() => navigate("/Admin/teachers/teacher/" + row.id)}
        >
            View Profile
        </BlueButton>
    );

    const numberOfSubjects = Array.isArray(subjectsList) ? subjectsList.length : 0;
    const numberOfStudents = Array.isArray(sclassStudents) ? sclassStudents.length : 0;

    return (
        <Box sx={{ pb: 4 }}>
            <PageHeader
                showBack
                backTo="/Admin/classes"
                title={sclassDetails?.sclassName ? `Class ${sclassDetails.sclassName}` : "Class Details"}
                subtitle="View enrolled students, curriculum subjects, and assigned faculty for this class."
                icon={<ClassOutlinedIcon />}
                actions={
                    <>
                        <Button
                            variant="outlined"
                            startIcon={<PostAddIcon fontSize="small" />}
                            onClick={() => navigate("/Admin/addsubject/" + classID)}
                        >
                            Add Subjects
                        </Button>
                        <Button
                            variant="contained"
                            startIcon={<PersonAddAlt1Icon fontSize="small" />}
                            onClick={() => navigate("/Admin/class/addstudents/" + classID)}
                        >
                            Add Students
                        </Button>
                    </>
                }
            />

            {loading ? (
                <LoadingState message="Loading class details..." />
            ) : (
                <Paper
                    elevation={0}
                    sx={{
                        borderRadius: '16px',
                        border: `1px solid ${theme.palette.divider}`,
                        backgroundColor: 'background.paper',
                        overflow: 'hidden',
                    }}
                >
                    <TabContext value={value}>
                        <Box sx={{ borderBottom: `1px solid ${theme.palette.divider}`, px: 2 }}>
                            <TabList onChange={handleChange} variant="scrollable" scrollButtons="auto">
                                <Tab label="Overview" value="1" />
                                <Tab label={`Subjects (${numberOfSubjects})`} value="2" />
                                <Tab label={`Students (${numberOfStudents})`} value="3" />
                                <Tab label={`Teachers (${classTeachers.length})`} value="4" />
                            </TabList>
                        </Box>

                        <TabPanel value="1" sx={{ p: { xs: 2, sm: 3 } }}>
                            <Grid container spacing={2.5}>
                                <Grid item xs={12} sm={4}>
                                    <StatCard
                                        title="Enrolled Students"
                                        value={numberOfStudents}
                                        icon={<PeopleOutlinedIcon />}
                                        accentColor="#4f46e5"
                                    />
                                </Grid>
                                <Grid item xs={12} sm={4}>
                                    <StatCard
                                        title="Assigned Subjects"
                                        value={numberOfSubjects}
                                        icon={<MenuBookOutlinedIcon />}
                                        accentColor="#3b82f6"
                                    />
                                </Grid>
                                <Grid item xs={12} sm={4}>
                                    <StatCard
                                        title="Faculty Assigned"
                                        value={classTeachers.length}
                                        icon={<SupervisorAccountOutlinedIcon />}
                                        accentColor="#10b981"
                                    />
                                </Grid>
                            </Grid>
                        </TabPanel>

                        <TabPanel value="2" sx={{ p: { xs: 2, sm: 3 } }}>
                            {response || subjectRows.length === 0 ? (
                                <EmptyState
                                    compact
                                    icon={<MenuBookOutlinedIcon />}
                                    title="No Subjects Assigned"
                                    description="Add academic subjects to this class curriculum."
                                    action={
                                        <Button
                                            variant="contained"
                                            startIcon={<PostAddIcon />}
                                            onClick={() => navigate("/Admin/addsubject/" + classID)}
                                        >
                                            Add Subjects
                                        </Button>
                                    }
                                />
                            ) : (
                                <>
                                    <TableTemplate buttonHaver={SubjectsButtonHaver} columns={subjectColumns} rows={subjectRows} title={`${sclassDetails?.sclassName || 'Class'} Subjects`} />
                                    <SpeedDialTemplate actions={subjectActions} />
                                </>
                            )}
                        </TabPanel>

                        <TabPanel value="3" sx={{ p: { xs: 2, sm: 3 } }}>
                            {getresponse || studentRows.length === 0 ? (
                                <EmptyState
                                    compact
                                    icon={<PeopleOutlinedIcon />}
                                    title="No Students Enrolled"
                                    description="Enroll students into this class to manage attendance and marks."
                                    action={
                                        <Button
                                            variant="contained"
                                            startIcon={<PersonAddAlt1Icon />}
                                            onClick={() => navigate("/Admin/class/addstudents/" + classID)}
                                        >
                                            Add Students
                                        </Button>
                                    }
                                />
                            ) : (
                                <>
                                    <TableTemplate buttonHaver={StudentsButtonHaver} columns={studentColumns} rows={studentRows} title={`${sclassDetails?.sclassName || 'Class'} Students`} />
                                    <SpeedDialTemplate actions={studentActions} />
                                </>
                            )}
                        </TabPanel>

                        <TabPanel value="4" sx={{ p: { xs: 2, sm: 3 } }}>
                            {teacherRows.length === 0 ? (
                                <EmptyState
                                    compact
                                    icon={<SupervisorAccountOutlinedIcon />}
                                    title="No Teachers Assigned"
                                    description="Assign faculty members to teach subjects in this class."
                                    action={
                                        <Button
                                            variant="contained"
                                            onClick={() => navigate("/Admin/teachers/choosesubject/" + classID)}
                                        >
                                            Assign Teacher
                                        </Button>
                                    }
                                />
                            ) : (
                                <TableTemplate buttonHaver={TeachersButtonHaver} columns={teacherColumns} rows={teacherRows} title={`${sclassDetails?.sclassName || 'Class'} Teachers`} />
                            )}
                        </TabPanel>
                    </TabContext>
                </Paper>
            )}

            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Box>
    );
};

export default ClassDetails;
