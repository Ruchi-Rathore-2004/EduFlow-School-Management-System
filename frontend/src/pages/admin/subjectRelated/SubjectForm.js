import React, { useEffect, useState } from "react";
import {
    Button, TextField, Grid, Box, Typography, CircularProgress, Paper, IconButton, Stack, Divider, useTheme, alpha
} from "@mui/material";
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addStuff } from '../../../redux/userRelated/userHandle';
import { underControl } from '../../../redux/userRelated/userSlice';
import Popup from '../../../components/Popup';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const SubjectForm = () => {
    const theme = useTheme();
    const [subjects, setSubjects] = useState([{ subName: "", subCode: "", sessions: "" }]);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const params = useParams();

    const { status, currentUser, response, error } = useSelector(state => state.user);

    const sclassName = params.id;
    const adminID = currentUser._id;
    const address = "Subject";

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");
    const [loader, setLoader] = useState(false);

    const handleFieldChange = (index, field) => (event) => {
        const newSubjects = [...subjects];
        newSubjects[index][field] = event.target.value;
        setSubjects(newSubjects);
    };

    const handleAddSubject = () => {
        setSubjects([...subjects, { subName: "", subCode: "", sessions: "" }]);
    };

    const handleRemoveSubject = (index) => () => {
        const newSubjects = [...subjects];
        newSubjects.splice(index, 1);
        setSubjects(newSubjects);
    };

    const fields = {
        sclassName,
        subjects: subjects.map((subject) => ({
            subName: subject.subName,
            subCode: subject.subCode,
            sessions: subject.sessions || 0,
        })),
        adminID,
    };

    const submitHandler = (event) => {
        event.preventDefault();
        setLoader(true);
        dispatch(addStuff(fields, address));
    };

    useEffect(() => {
        if (status === 'added') {
            navigate("/Admin/subjects");
            dispatch(underControl());
            setLoader(false);
        } else if (status === 'failed') {
            setMessage(response || "Failed to add subjects");
            setShowPopup(true);
            setLoader(false);
        } else if (status === 'error') {
            setMessage(typeof error === 'string' ? error : 'Subject creation failed.');
            setShowPopup(true);
            setLoader(false);
        }
    }, [status, navigate, error, response, dispatch]);

    return (
        <Box sx={{ maxWidth: 820, mx: 'auto', py: 2 }}>
            <Paper
                elevation={0}
                sx={{
                    p: { xs: 3, sm: 4 },
                    borderRadius: '20px',
                    border: `1px solid ${theme.palette.divider}`,
                    backgroundColor: 'background.paper',
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box
                            sx={{
                                width: 46,
                                height: 46,
                                borderRadius: '12px',
                                backgroundColor: alpha(theme.palette.primary.main, 0.1),
                                color: 'primary.main',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <MenuBookOutlinedIcon />
                        </Box>
                        <Box>
                            <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                Add Class Subjects
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                Configure one or more subjects, course codes, and planned session counts.
                            </Typography>
                        </Box>
                    </Box>

                    <Button
                        variant="outlined"
                        startIcon={<AddIcon />}
                        onClick={handleAddSubject}
                    >
                        Add Another Row
                    </Button>
                </Box>

                <Divider sx={{ mb: 3 }} />

                <form onSubmit={submitHandler}>
                    <Stack spacing={2.5}>
                        {subjects.map((subject, index) => (
                            <Paper
                                key={index}
                                elevation={0}
                                sx={{
                                    p: 2.25,
                                    borderRadius: '14px',
                                    border: `1px solid ${theme.palette.divider}`,
                                    backgroundColor: theme.palette.mode === 'dark'
                                        ? 'rgba(15, 23, 42, 0.4)'
                                        : '#f8fafc',
                                }}
                            >
                                <Grid container spacing={2} alignItems="center">
                                    <Grid item xs={12} sm={5}>
                                        <TextField
                                            fullWidth
                                            size="small"
                                            label="Subject Name"
                                            placeholder="e.g. Mathematics"
                                            value={subject.subName}
                                            onChange={handleFieldChange(index, 'subName')}
                                            required
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={3}>
                                        <TextField
                                            fullWidth
                                            size="small"
                                            label="Subject Code"
                                            placeholder="e.g. MATH101"
                                            value={subject.subCode}
                                            onChange={handleFieldChange(index, 'subCode')}
                                            required
                                        />
                                    </Grid>
                                    <Grid item xs={10} sm={3}>
                                        <TextField
                                            fullWidth
                                            size="small"
                                            label="Sessions"
                                            type="number"
                                            inputProps={{ min: 1 }}
                                            value={subject.sessions}
                                            onChange={handleFieldChange(index, 'sessions')}
                                            required
                                        />
                                    </Grid>
                                    <Grid item xs={2} sm={1} sx={{ display: 'flex', justifyContent: 'center' }}>
                                        {index > 0 && (
                                            <IconButton
                                                color="error"
                                                size="small"
                                                onClick={handleRemoveSubject(index)}
                                                aria-label="Remove subject row"
                                            >
                                                <DeleteOutlineIcon fontSize="small" />
                                            </IconButton>
                                        )}
                                    </Grid>
                                </Grid>
                            </Paper>
                        ))}

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pt: 1 }}>
                            <Button
                                variant="outlined"
                                color="inherit"
                                startIcon={<ArrowBackIcon fontSize="small" />}
                                onClick={() => navigate(-1)}
                            >
                                Back
                            </Button>
                            <Button variant="contained" type="submit" disabled={loader} sx={{ px: 4 }}>
                                {loader ? <CircularProgress size={22} color="inherit" /> : 'Save Subjects'}
                            </Button>
                        </Box>
                    </Stack>
                </form>
            </Paper>
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Box>
    );
};

export default SubjectForm;
