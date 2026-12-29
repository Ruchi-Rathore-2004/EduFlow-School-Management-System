import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Alert, Box, Button, CircularProgress, MenuItem, Paper, Stack, TextField, useTheme } from '@mui/material';
import SupervisorAccountOutlinedIcon from '@mui/icons-material/SupervisorAccountOutlined';
import PageHeader from '../../../components/ui/PageHeader';
import { apiFetch } from '../../../api';
import { apiResponseErrorMessage } from '../../../utils/apiError';

async function readApiResponse(response, fallback) {
    const text = await response.text();
    let data = text;
    try { data = text ? JSON.parse(text) : null; } catch (_error) { /* Keep text so HTML responses get a useful message. */ }
    if (!response.ok) throw new Error(apiResponseErrorMessage(data, response.status, fallback));
    return data;
}

const AssignTeacher = () => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { id: classID } = useParams();
    const currentUser = useSelector((state) => state.user.currentUser);
    const [teachers, setTeachers] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [teacherID, setTeacherID] = useState('');
    const [subjectID, setSubjectID] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        let active = true;
        Promise.all([
            apiFetch(`${process.env.REACT_APP_BASE_URL}/Teachers/${currentUser?._id}`).then((response) => readApiResponse(response, 'Teacher accounts could not be loaded.')),
            apiFetch(`${process.env.REACT_APP_BASE_URL}/ClassSubjects/${classID}`).then((response) => readApiResponse(response, 'Class subjects could not be loaded.')),
        ]).then(([pending, classSubjects]) => {
            if (!active) return;
            setTeachers(Array.isArray(pending) ? pending : []);
            setSubjects(Array.isArray(classSubjects) ? classSubjects.filter((subject) => !subject.teacher) : []);
        }).catch((error) => {
            if (active) setMessage(error.message || 'Teacher assignment data could not be loaded.');
        }).finally(() => {
            if (active) setLoading(false);
        });
        return () => { active = false; };
    }, [classID, currentUser?._id]);

    const selectedTeacher = teachers.find((teacher) => teacher._id === teacherID);
    const availableSubjects = subjects.filter((subject) => !subject.teacher || String(subject.teacher) === teacherID);

    const submitHandler = async (event) => {
        event.preventDefault();
        if (!teacherID || !subjectID) {
            setMessage('Select a pending teacher and an available subject.');
            return;
        }
        setSaving(true);
        setMessage('');
        try {
            const response = await apiFetch(`${process.env.REACT_APP_BASE_URL}/EnrollTeacher`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ teacherId: teacherID, teachSubject: subjectID, teachSclass: classID }),
            });
            const data = await readApiResponse(response, 'Teacher assignment could not be saved.');
            navigate(`/Admin/classes/class/${classID}`, { state: { assignmentMessage: data?.message } });
        } catch (error) {
            setMessage(error.message || 'Teacher assignment could not be saved.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <Box sx={{ pb: 4 }}>
            <PageHeader showBack title="Assign a Teacher" subtitle="Choose a teacher and an available subject in this class." icon={<SupervisorAccountOutlinedIcon />} />
            <Paper elevation={0} sx={{ maxWidth: 620, mx: 'auto', p: { xs: 3, sm: 4 }, borderRadius: '16px', border: `1px solid ${theme.palette.divider}`, backgroundColor: 'background.paper' }}>
                {message && <Alert severity="error" sx={{ mb: 2 }}>{message}</Alert>}
                {loading ? <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}><CircularProgress /></Box> : (
                    <form onSubmit={submitHandler}>
                        <Stack spacing={2.5}>
                            <TextField select fullWidth required label="Teacher" value={teacherID} onChange={(event) => { setTeacherID(event.target.value); setSubjectID(''); }} disabled={!teachers.length}>
                                {teachers.map((teacher) => <MenuItem key={teacher._id} value={teacher._id}>{teacher.name} — {teacher.email}{teacher.registrationStatus === 'pending' ? ' (pending signup)' : ''}</MenuItem>)}
                            </TextField>
                            {selectedTeacher?.teachSclass && String(selectedTeacher.teachSclass._id || selectedTeacher.teachSclass) !== classID && (
                                <Alert severity="warning">This teacher is currently assigned to {selectedTeacher.teachSclass.sclassName || 'another class'}. Saving will move the teacher to this class and replace their current subject assignment.</Alert>
                            )}
                            <TextField select fullWidth required label="Subject" value={subjectID} onChange={(event) => setSubjectID(event.target.value)} disabled={!availableSubjects.length}>
                                {availableSubjects.map((subject) => <MenuItem key={subject._id} value={subject._id}>{subject.subName} ({subject.subCode})</MenuItem>)}
                            </TextField>
                            {!teachers.length && <Alert severity="info">No teacher accounts are available for this school. Register a teacher before assigning them.</Alert>}
                            {teacherID && !availableSubjects.length && <Alert severity="info">This class has no subject available for the selected teacher. Add a subject or select another class.</Alert>}
                            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                                <Button type="submit" variant="contained" disabled={saving || !teachers.length || !availableSubjects.length}>
                                    {saving ? <CircularProgress size={22} color="inherit" /> : 'Save Teacher Assignment'}
                                </Button>
                                {!teachers.length && <Button variant="outlined" onClick={() => navigate(`/Admin/teachers/choosesubject/${classID}`)}>Register a Teacher</Button>}
                                <Button color="inherit" onClick={() => navigate(`/Admin/classes/class/${classID}`)}>Cancel</Button>
                            </Stack>
                        </Stack>
                    </form>
                )}
            </Paper>
        </Box>
    );
};

export default AssignTeacher;
