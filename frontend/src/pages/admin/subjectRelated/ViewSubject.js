import React, { useEffect, useState } from 'react';
import { getClassStudents, getSubjectDetails } from '../../../redux/sclassRelated/sclassHandle';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box, Tab, Paper, Grid, Button, ToggleButtonGroup, ToggleButton, useTheme
} from '@mui/material';
import { BlueButton, PurpleButton } from '../../../components/buttonStyles';
import TableTemplate from '../../../components/TableTemplate';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';
import ClassOutlinedIcon from '@mui/icons-material/ClassOutlined';
import SupervisorAccountOutlinedIcon from '@mui/icons-material/SupervisorAccountOutlined';
import EventNoteOutlinedIcon from '@mui/icons-material/EventNoteOutlined';
import GradingOutlinedIcon from '@mui/icons-material/GradingOutlined';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import PageHeader from '../../../components/ui/PageHeader';
import StatCard from '../../../components/ui/StatCard';
import EmptyState from '../../../components/ui/EmptyState';
import LoadingState from '../../../components/ui/LoadingState';

const ViewSubject = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const params = useParams();
  const dispatch = useDispatch();
  const { subloading, subjectDetails, sclassStudents, getresponse, error } = useSelector((state) => state.sclass);

  const { classID, subjectID } = params;

  useEffect(() => {
    dispatch(getSubjectDetails(subjectID, "Subject"));
    dispatch(getClassStudents(classID));
  }, [dispatch, subjectID, classID]);

  if (error) {
    console.log(error);
  }

  const [value, setValue] = useState('1');
  const handleChange = (event, newValue) => setValue(newValue);

  const [selectedSection, setSelectedSection] = useState('attendance');
  const handleSectionChange = (event, newSection) => {
    if (newSection !== null) setSelectedSection(newSection);
  };

  const studentColumns = [
    { id: 'rollNum', label: 'Roll No.', minWidth: 100 },
    { id: 'name', label: 'Student Name', minWidth: 180 },
  ];

  const studentRows = Array.isArray(sclassStudents)
    ? sclassStudents.map((student) => ({
      rollNum: student.rollNum,
      name: student.name,
      id: student._id,
    }))
    : [];

  const StudentsAttendanceButtonHaver = ({ row }) => (
    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'center' }}>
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
        onClick={() => navigate(`/Admin/subject/student/attendance/${row.id}/${subjectID}`)}
      >
        Take Attendance
      </PurpleButton>
    </Box>
  );

  const StudentsMarksButtonHaver = ({ row }) => (
    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'center' }}>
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
        onClick={() => navigate(`/Admin/subject/student/marks/${row.id}/${subjectID}`)}
      >
        Provide Marks
      </PurpleButton>
    </Box>
  );

  const numberOfStudents = Array.isArray(sclassStudents) ? sclassStudents.length : 0;

  return (
    <Box sx={{ pb: 4 }}>
      <PageHeader
        showBack
        title={subjectDetails?.subName ? `${subjectDetails.subName} (${subjectDetails.subCode || ''})` : "Subject Details"}
        subtitle={`Class: ${subjectDetails?.sclassName?.sclassName || 'N/A'} • Assigned Teacher: ${subjectDetails?.teacher?.name || 'Unassigned'}`}
        icon={<MenuBookOutlinedIcon />}
        actions={
          !subjectDetails?.teacher && subjectDetails?._id && (
            <Button
              variant="contained"
              onClick={() => navigate("/Admin/teachers/addteacher/" + subjectDetails._id)}
            >
              Assign Subject Teacher
            </Button>
          )
        }
      />

      {subloading ? (
        <LoadingState message="Loading subject details..." />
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
              <TabList onChange={handleChange}>
                <Tab label="Overview" value="1" />
                <Tab label={`Enrolled Students (${numberOfStudents})`} value="2" />
              </TabList>
            </Box>

            <TabPanel value="1" sx={{ p: { xs: 2, sm: 3 } }}>
              <Grid container spacing={2.5}>
                <Grid item xs={12} sm={6} md={3}>
                  <StatCard
                    title="Total Sessions"
                    value={subjectDetails?.sessions || 0}
                    icon={<EventNoteOutlinedIcon />}
                    accentColor="#4f46e5"
                    sublabel={`Code: ${subjectDetails?.subCode || 'N/A'}`}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <StatCard
                    title="Enrolled Students"
                    value={numberOfStudents}
                    icon={<PeopleOutlinedIcon />}
                    accentColor="#3b82f6"
                    sublabel={`Class ${subjectDetails?.sclassName?.sclassName || ''}`}
                  />
                </Grid>
                <Grid item xs={12} sm={12} md={6}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2.75,
                      height: '100%',
                      borderRadius: '16px',
                      border: `1px solid ${theme.palette.divider}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 2,
                      flexWrap: 'wrap',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <SupervisorAccountOutlinedIcon color="primary" />
                      <Box>
                        <Box sx={{ fontSize: '0.75rem', fontWeight: 600, color: 'text.secondary', textTransform: 'uppercase' }}>
                          Assigned Faculty
                        </Box>
                        <Box sx={{ fontSize: '1.05rem', fontWeight: 700, color: 'text.primary', mt: 0.25 }}>
                          {subjectDetails?.teacher?.name || 'Not Assigned Yet'}
                        </Box>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <ClassOutlinedIcon fontSize="small" color="action" />
                      <Box sx={{ fontSize: '0.875rem', fontWeight: 600, color: 'text.secondary' }}>
                        {subjectDetails?.sclassName?.sclassName || 'N/A'}
                      </Box>
                    </Box>
                  </Paper>
                </Grid>
              </Grid>
            </TabPanel>

            <TabPanel value="2" sx={{ p: { xs: 2, sm: 3 } }}>
              {getresponse || studentRows.length === 0 ? (
                <EmptyState
                  compact
                  icon={<PeopleOutlinedIcon />}
                  title="No Students Enrolled in Class"
                  description="Add students to this class to record subject attendance or exam marks."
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
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5, flexWrap: 'wrap', gap: 1.5 }}>
                    <ToggleButtonGroup
                      value={selectedSection}
                      exclusive
                      onChange={handleSectionChange}
                      size="small"
                      color="primary"
                    >
                      <ToggleButton value="attendance" sx={{ px: 2, fontWeight: 600 }}>
                        <EventNoteOutlinedIcon fontSize="small" sx={{ mr: 0.75 }} />
                        Attendance Mode
                      </ToggleButton>
                      <ToggleButton value="marks" sx={{ px: 2, fontWeight: 600 }}>
                        <GradingOutlinedIcon fontSize="small" sx={{ mr: 0.75 }} />
                        Marks Mode
                      </ToggleButton>
                    </ToggleButtonGroup>
                  </Box>

                  {selectedSection === 'attendance' ? (
                    <TableTemplate buttonHaver={StudentsAttendanceButtonHaver} columns={studentColumns} rows={studentRows} title="Subject Attendance Roster" />
                  ) : (
                    <TableTemplate buttonHaver={StudentsMarksButtonHaver} columns={studentColumns} rows={studentRows} title="Subject Marks Roster" />
                  )}
                </Box>
              )}
            </TabPanel>
          </TabContext>
        </Paper>
      )}
    </Box>
  );
};

export default ViewSubject;
