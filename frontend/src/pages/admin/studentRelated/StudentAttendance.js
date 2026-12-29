import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { getUserDetails } from '../../../redux/userRelated/userHandle';
import { getSubjectList } from '../../../redux/sclassRelated/sclassHandle';
import { updateStudentFields } from '../../../redux/studentRelated/studentHandle';
import {
    Alert, Box, Typography, Stack, TextField, CircularProgress, MenuItem, Paper, Button, Chip, useTheme, alpha
} from '@mui/material';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Popup from '../../../components/Popup';
import LoadingState from '../../../components/ui/LoadingState';

const StudentAttendance = ({ situation }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { currentUser, userDetails, loading, error: userError, response: userResponse } = useSelector((state) => state.user);
    const { subjectsList } = useSelector((state) => state.sclass);
    const { response, error, statestatus } = useSelector((state) => state.student);
    const params = useParams();

    const [studentID, setStudentID] = useState("");
    const [chosenSubName, setChosenSubName] = useState("");
    const [status, setStatus] = useState('Present');
    const [date, setDate] = useState(() => new Date().toISOString().substring(0, 10));

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");
    const [loader, setLoader] = useState(false);

    useEffect(() => {
        if (situation === "Student") {
            setStudentID(params.id);
            dispatch(getUserDetails(params.id, "Student"));
        } else if (situation === "Subject") {
            const { studentID: sID, subjectID: subID } = params;
            setStudentID(sID);
            dispatch(getUserDetails(sID, "Student"));
            setChosenSubName(subID);
        }
    }, [situation, params, dispatch]);

    useEffect(() => {
        if (userDetails && userDetails.sclassName && situation === "Student") {
            dispatch(getSubjectList(userDetails.sclassName._id, "ClassSubjects"));
        }
    }, [dispatch, userDetails, situation]);

    const fields = { subName: chosenSubName, status, date };

    const submitHandler = (event) => {
        event.preventDefault();
        if (!chosenSubName) {
            setMessage("Please select a subject.");
            setShowPopup(true);
            return;
        }
        setLoader(true);
        dispatch(updateStudentFields(studentID, fields, "StudentAttendance"));
    };

    useEffect(() => {
        if (response) {
            setLoader(false);
            setShowPopup(true);
            setMessage(response);
        } else if (error) {
            setLoader(false);
            setShowPopup(true);
                setMessage(typeof error === 'string' ? error : 'Attendance could not be saved.');
        } else if (statestatus === "added") {
            setLoader(false);
            setShowPopup(true);
            setMessage("Done Successfully");
        }
    }, [response, statestatus, error]);

    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            {loading ? (
                <LoadingState message="Loading student details..." />
            ) : userError || userResponse ? (
                <Alert severity="error" sx={{ width: '100%', maxWidth: 620 }}>{typeof userError === 'string' ? userError : typeof userResponse === 'string' ? userResponse : 'Student details could not be loaded.'}</Alert>
            ) : (
                <Paper
                    elevation={0}
                    sx={{
                        maxWidth: 500,
                        width: '100%',
                        p: { xs: 3, sm: 4.5 },
                        borderRadius: '20px',
                        border: `1px solid ${theme.palette.divider}`,
                        backgroundColor: 'background.paper',
                    }}
                >
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3, textAlign: 'center' }}>
                        <Box
                            sx={{
                                width: 56,
                                height: 56,
                                borderRadius: '14px',
                                backgroundColor: alpha('#10b981', 0.1),
                                color: '#10b981',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mb: 2,
                            }}
                        >
                            <FactCheckOutlinedIcon sx={{ fontSize: 28 }} />
                        </Box>
                        <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                            Record Attendance
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1, mt: 1.5, flexWrap: 'wrap', justifyContent: 'center' }}>
                            <Chip label={`Student: ${userDetails?.name || 'Loading...'}`} size="small" color="primary" variant="outlined" />
                            {currentUser?.teachSubject && (
                                <Chip label={`Subject: ${currentUser.teachSubject.subName}`} size="small" variant="outlined" />
                            )}
                        </Box>
                    </Box>

                    <form onSubmit={submitHandler}>
                        <Stack spacing={2.5}>
                            {situation === "Student" && (
                                <TextField
                                    select
                                    label="Select Subject"
                                    fullWidth
                                    required
                                    value={chosenSubName}
                                    onChange={(e) => setChosenSubName(e.target.value)}
                                >
                                    {Array.isArray(subjectsList) && subjectsList.length > 0 ? (
                                        subjectsList.map((subject) => (
                                            <MenuItem key={subject._id} value={subject._id}>
                                                {subject.subName}
                                            </MenuItem>
                                        ))
                                    ) : (
                                        <MenuItem value="" disabled>
                                            No subjects configured for this class
                                        </MenuItem>
                                    )}
                                </TextField>
                            )}

                            <TextField
                                select
                                label="Attendance Status"
                                fullWidth
                                required
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                            >
                                <MenuItem value="Present">Present</MenuItem>
                                <MenuItem value="Absent">Absent</MenuItem>
                            </TextField>

                            <TextField
                                label="Session Date"
                                type="date"
                                fullWidth
                                required
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                InputLabelProps={{ shrink: true }}
                            />

                            <Button
                                fullWidth
                                size="large"
                                variant="contained"
                                type="submit"
                                disabled={loader}
                                sx={{ py: 1.3 }}
                            >
                                {loader ? <CircularProgress size={22} color="inherit" /> : "Save Attendance"}
                            </Button>

                            <Button
                                variant="outlined"
                                color="inherit"
                                startIcon={<ArrowBackIcon fontSize="small" />}
                                onClick={() => navigate(-1)}
                            >
                                Back
                            </Button>
                        </Stack>
                    </form>
                </Paper>
            )}
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Box>
    );
};

export default StudentAttendance;
