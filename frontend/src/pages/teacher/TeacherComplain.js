import { useEffect, useState } from 'react';
import { Box, CircularProgress, Stack, TextField, Typography, Paper, Button, useTheme, alpha } from '@mui/material';
import FeedbackOutlinedIcon from '@mui/icons-material/FeedbackOutlined';
import Popup from '../../components/Popup';
import { addStuff } from '../../redux/userRelated/userHandle';
import { useDispatch, useSelector } from 'react-redux';

const TeacherComplain = () => {
    const theme = useTheme();
    const [complaint, setComplaint] = useState("");
    const [date, setDate] = useState(() => new Date().toISOString().substring(0, 10));

    const dispatch = useDispatch();
    const { status, currentUser, error } = useSelector(state => state.user);

    const user = currentUser?._id;
    const school = currentUser?.school?._id || currentUser?.school;
    const address = "Complain";

    const [loader, setLoader] = useState(false);
    const [message, setMessage] = useState("");
    const [showPopup, setShowPopup] = useState(false);

    const fields = {
        user,
        date,
        complaint,
        school,
    };

    const submitHandler = (event) => {
        event.preventDefault();
        setLoader(true);
        dispatch(addStuff(fields, address));
    };

    useEffect(() => {
        if (status === "added") {
            setLoader(false);
            setShowPopup(true);
            setMessage("Done Successfully");
            setComplaint("");
        } else if (error) {
            setLoader(false);
            setShowPopup(true);
            setMessage("Network Error");
        }
    }, [status, error]);

    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <Paper
                elevation={0}
                sx={{
                    maxWidth: 540,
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
                        <FeedbackOutlinedIcon sx={{ fontSize: 28 }} />
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                        Faculty Feedback & Issues
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                        Submit classroom concerns, resource requests, or administrative feedback.
                    </Typography>
                </Box>

                <form onSubmit={submitHandler}>
                    <Stack spacing={2.5}>
                        <TextField
                            fullWidth
                            label="Date"
                            type="date"
                            value={date}
                            onChange={(event) => setDate(event.target.value)}
                            required
                            InputLabelProps={{ shrink: true }}
                        />
                        <TextField
                            fullWidth
                            label="Feedback or Issue Description"
                            placeholder="Describe your request or concern clearly..."
                            variant="outlined"
                            value={complaint}
                            onChange={(event) => setComplaint(event.target.value)}
                            required
                            multiline
                            rows={4}
                        />
                        <Button
                            fullWidth
                            size="large"
                            variant="contained"
                            type="submit"
                            disabled={loader}
                            sx={{ py: 1.3 }}
                        >
                            {loader ? <CircularProgress size={22} color="inherit" /> : "Submit Feedback"}
                        </Button>
                    </Stack>
                </form>
            </Paper>
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Box>
    );
};

export default TeacherComplain;
