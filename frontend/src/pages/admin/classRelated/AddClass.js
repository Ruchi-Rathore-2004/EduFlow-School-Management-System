import React, { useEffect, useState } from "react";
import { Box, Button, CircularProgress, Stack, TextField, Paper, Typography } from "@mui/material";
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addStuff } from '../../../redux/userRelated/userHandle';
import { underControl } from '../../../redux/userRelated/userSlice';
import { BlueButton } from "../../../components/buttonStyles";
import Popup from "../../../components/Popup";
import ClassIcon from '@mui/icons-material/Class';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const AddClass = () => {
    const [sclassName, setSclassName] = useState("");

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const userState = useSelector(state => state.user);
    const { status, currentUser, response, error, tempDetails } = userState;

    const adminID = currentUser?._id;
    const address = "Sclass";

    const [loader, setLoader] = useState(false);
    const [message, setMessage] = useState("");
    const [showPopup, setShowPopup] = useState(false);

    const fields = {
        sclassName,
        adminID,
    };

    const submitHandler = (event) => {
        event.preventDefault();
        setLoader(true);
        dispatch(addStuff(fields, address));
    };

    useEffect(() => {
        if (status === 'added' && tempDetails) {
            navigate("/Admin/classes/class/" + tempDetails._id);
            dispatch(underControl());
            setLoader(false);
        } else if (status === 'failed') {
            setMessage(response || "Creation Failed");
            setShowPopup(true);
            setLoader(false);
        } else if (status === 'error') {
            setMessage("Network Error");
            setShowPopup(true);
            setLoader(false);
        }
    }, [status, navigate, error, response, dispatch, tempDetails]);

    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 4 }}>
            <Paper
                elevation={0}
                sx={{
                    maxWidth: 500,
                    width: '100%',
                    p: { xs: 3, sm: 5 },
                    borderRadius: '20px',
                    border: '1px solid #e2e8f0',
                    backgroundColor: '#ffffff',
                }}
            >
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4, textAlign: 'center' }}>
                    <Box
                        sx={{
                            width: 60,
                            height: 60,
                            borderRadius: '16px',
                            background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(99, 102, 241, 0.05) 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mb: 2,
                        }}
                    >
                        <ClassIcon sx={{ fontSize: 32, color: '#4f46e5' }} />
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: '#0f172a' }}>
                        Create New Class
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748b', mt: 0.5 }}>
                        Enter the class or grade name (e.g. "Class 10-A" or "Grade 9").
                    </Typography>
                </Box>

                <form onSubmit={submitHandler}>
                    <Stack spacing={3}>
                        <TextField
                            label="Class Name"
                            placeholder="e.g. Class 10 - Science"
                            variant="outlined"
                            fullWidth
                            value={sclassName}
                            onChange={(event) => setSclassName(event.target.value)}
                            required
                            autoFocus
                        />
                        <BlueButton
                            fullWidth
                            size="large"
                            variant="contained"
                            type="submit"
                            disabled={loader}
                            sx={{ py: 1.4, fontSize: '0.95rem' }}
                        >
                            {loader ? <CircularProgress size={24} color="inherit" /> : "Create Class"}
                        </BlueButton>

                        <Button
                            variant="outlined"
                            startIcon={<ArrowBackIcon />}
                            onClick={() => navigate(-1)}
                            sx={{ borderRadius: '10px', color: '#64748b', borderColor: '#cbd5e1' }}
                        >
                            Back to Classes
                        </Button>
                    </Stack>
                </form>
            </Paper>
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Box>
    );
};

export default AddClass;