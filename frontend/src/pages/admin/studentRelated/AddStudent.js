import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../../../redux/userRelated/userHandle';
import Popup from '../../../components/Popup';
import { underControl } from '../../../redux/userRelated/userSlice';
import { getAllSclasses } from '../../../redux/sclassRelated/sclassHandle';
import {
    Box, Paper, Typography, TextField, Button, Stack, CircularProgress, MenuItem, InputAdornment, IconButton, useTheme, alpha
} from '@mui/material';
import PersonAddAlt1OutlinedIcon from '@mui/icons-material/PersonAddAlt1Outlined';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Visibility, VisibilityOff } from '@mui/icons-material';

const AddStudent = ({ situation }) => {
    const theme = useTheme();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const params = useParams();

    const { status, currentUser, response, error } = useSelector(state => state.user);
    const { sclassesList } = useSelector((state) => state.sclass);

    const [name, setName] = useState('');
    const [rollNum, setRollNum] = useState('');
    const [password, setPassword] = useState('');
    const [sclassName, setSclassName] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const adminID = currentUser._id;
    const role = "Student";
    const attendance = [];

    useEffect(() => {
        if (situation === "Class") {
            setSclassName(params.id);
        }
    }, [params.id, situation]);

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");
    const [loader, setLoader] = useState(false);

    useEffect(() => {
        dispatch(getAllSclasses(adminID, "Sclass"));
    }, [adminID, dispatch]);

    const fields = { name, rollNum, password, sclassName, adminID, role, attendance };

    const submitHandler = (event) => {
        event.preventDefault();
        if (!sclassName) {
            setMessage("Please select a class.");
            setShowPopup(true);
            return;
        }
        setLoader(true);
        dispatch(registerUser(fields, role));
    };

    useEffect(() => {
        if (status === 'added') {
            dispatch(underControl());
            navigate(-1);
        } else if (status === 'failed') {
            setMessage(response || "Registration failed");
            setShowPopup(true);
            setLoader(false);
        } else if (status === 'error') {
            setMessage("Network Error");
            setShowPopup(true);
            setLoader(false);
        }
    }, [status, navigate, error, response, dispatch]);

    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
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
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3.5, textAlign: 'center' }}>
                    <Box
                        sx={{
                            width: 56,
                            height: 56,
                            borderRadius: '14px',
                            backgroundColor: alpha(theme.palette.primary.main, 0.1),
                            color: 'primary.main',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mb: 2,
                        }}
                    >
                        <PersonAddAlt1OutlinedIcon sx={{ fontSize: 28 }} />
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                        Enroll New Student
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                        Enter student details and assign them to an academic class.
                    </Typography>
                </Box>

                <form onSubmit={submitHandler}>
                    <Stack spacing={2.5}>
                        <TextField
                            label="Full Name"
                            placeholder="e.g. Aarav Patel"
                            fullWidth
                            required
                            autoFocus
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            autoComplete="name"
                        />

                        {situation === "Student" && (
                            <TextField
                                select
                                label="Assign Class"
                                fullWidth
                                required
                                value={sclassName}
                                onChange={(e) => setSclassName(e.target.value)}
                            >
                                {Array.isArray(sclassesList) && sclassesList.map((classItem) => (
                                    <MenuItem key={classItem._id} value={classItem._id}>
                                        {classItem.sclassName}
                                    </MenuItem>
                                ))}
                            </TextField>
                        )}

                        <TextField
                            label="Roll Number"
                            type="number"
                            placeholder="e.g. 101"
                            fullWidth
                            required
                            value={rollNum}
                            onChange={(event) => setRollNum(event.target.value)}
                        />

                        <TextField
                            label="Password"
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Create student login password"
                            fullWidth
                            required
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            autoComplete="new-password"
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                                            {showPassword ? <Visibility fontSize="small" /> : <VisibilityOff fontSize="small" />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <Button
                            type="submit"
                            variant="contained"
                            size="large"
                            fullWidth
                            disabled={loader}
                            sx={{ py: 1.3 }}
                        >
                            {loader ? <CircularProgress size={22} color="inherit" /> : 'Enroll Student'}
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
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Box>
    );
};

export default AddStudent;
