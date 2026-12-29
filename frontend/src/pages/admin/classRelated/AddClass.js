import React, { useEffect, useState } from "react";
import { Box, Button, CircularProgress, Stack, TextField, Paper, Typography, useTheme, alpha } from "@mui/material";
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addStuff } from '../../../redux/userRelated/userHandle';
import { underControl } from '../../../redux/userRelated/userSlice';
import Popup from "../../../components/Popup";
import ClassOutlinedIcon from '@mui/icons-material/ClassOutlined';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const AddClass = () => {
    const theme = useTheme();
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
            setMessage(typeof error === 'string' ? error : 'Class creation failed.');
            setShowPopup(true);
            setLoader(false);
        }
    }, [status, navigate, error, response, dispatch, tempDetails]);

    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 4 }}>
            <Paper
                elevation={0}
                sx={{
                    maxWidth: 480,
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
                        <ClassOutlinedIcon sx={{ fontSize: 28 }} />
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                        Create New Class
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                        Enter the grade or section name (e.g., "Class 10 - A").
                    </Typography>
                </Box>

                <form onSubmit={submitHandler}>
                    <Stack spacing={2.5}>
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
                        <Button
                            fullWidth
                            size="large"
                            variant="contained"
                            type="submit"
                            disabled={loader}
                            sx={{ py: 1.3 }}
                        >
                            {loader ? <CircularProgress size={22} color="inherit" /> : "Create Class"}
                        </Button>

                        <Button
                            variant="outlined"
                            color="inherit"
                            startIcon={<ArrowBackIcon fontSize="small" />}
                            onClick={() => navigate(-1)}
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
