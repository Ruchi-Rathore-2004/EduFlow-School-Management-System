import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { getSubjectDetails } from '../../../redux/sclassRelated/sclassHandle';
import Popup from '../../../components/Popup';
import { registerUser } from '../../../redux/userRelated/userHandle';
import { underControl } from '../../../redux/userRelated/userSlice';
import {
  Alert, Box, Paper, Typography, TextField, Button, Stack, CircularProgress, Chip, InputAdornment, IconButton, useTheme, alpha
} from '@mui/material';
import SupervisorAccountOutlinedIcon from '@mui/icons-material/SupervisorAccountOutlined';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { apiFetch } from '../../../api';
import { apiResponseErrorMessage } from '../../../utils/apiError';

const AddTeacher = () => {
  const theme = useTheme();
  const params = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const subjectID = params.id;

  const { status, response, error } = useSelector(state => state.user);
  const { subjectDetails } = useSelector((state) => state.sclass);

  useEffect(() => {
    dispatch(getSubjectDetails(subjectID, "Subject"));
  }, [dispatch, subjectID]);

  const [pendingTeachers, setPendingTeachers] = useState([]);
  const [pendingLoading, setPendingLoading] = useState(true);
  const [enrollingTeacher, setEnrollingTeacher] = useState('');
  const [enrollmentMessage, setEnrollmentMessage] = useState('');

  useEffect(() => {
    let active = true;
    apiFetch(`${process.env.REACT_APP_BASE_URL}/PendingTeachers`)
      .then(async (result) => {
        const responseText = await result.text();
        let data;
        try { data = responseText ? JSON.parse(responseText) : null; } catch (_error) { data = responseText; }
        if (!result.ok) throw new Error(apiResponseErrorMessage(data, result.status, 'Pending teacher accounts could not be loaded.'));
        if (!Array.isArray(data)) throw new Error(apiResponseErrorMessage(data, result.status, 'Pending teacher accounts returned an unexpected API response.'));
        if (active) setPendingTeachers(data);
      })
      .catch((requestError) => { if (active) setEnrollmentMessage(requestError.message); })
      .finally(() => { if (active) setPendingLoading(false); });
    return () => { active = false; };
  }, []);

  const assignPendingTeacher = async (teacherId) => {
    setEnrollingTeacher(teacherId);
    setEnrollmentMessage('');
    try {
      const result = await apiFetch(`${process.env.REACT_APP_BASE_URL}/EnrollTeacher`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ teacherId, teachSubject, teachSclass }),
      });
      const responseText = await result.text();
      let data;
      try { data = responseText ? JSON.parse(responseText) : null; } catch (_error) { data = responseText; }
      if (!result.ok) throw new Error(apiResponseErrorMessage(data, result.status, 'Teacher assignment failed.'));
      if (!data || typeof data !== 'object') throw new Error(apiResponseErrorMessage(data, result.status, 'Teacher assignment returned an unexpected API response.'));
      setPendingTeachers((teachers) => teachers.filter((teacher) => teacher._id !== teacherId));
      setEnrollmentMessage(data.message || 'Teacher assigned successfully');
    } catch (requestError) {
      setEnrollmentMessage(requestError.message || 'Teacher assignment failed');
    } finally {
      setEnrollingTeacher('');
    }
  };

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");
  const [loader, setLoader] = useState(false);

  const role = "Teacher";
  const school = subjectDetails && subjectDetails.school;
  const teachSubject = subjectDetails && subjectDetails._id;
  const teachSclass = subjectDetails && subjectDetails.sclassName && subjectDetails.sclassName._id;

  const fields = { name, email, password, role, school, teachSubject, teachSclass };

  const submitHandler = (event) => {
    event.preventDefault();
    setLoader(true);
    dispatch(registerUser(fields, role));
  };

  useEffect(() => {
    if (status === 'added') {
      dispatch(underControl());
      navigate("/Admin/teachers");
    } else if (status === 'failed') {
      setMessage(response || "Registration failed");
      setShowPopup(true);
      setLoader(false);
    } else if (status === 'error') {
      setMessage(typeof error === 'string' ? error : "Teacher registration failed.");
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
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3, textAlign: 'center' }}>
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: '14px',
              backgroundColor: alpha('#3b82f6', 0.1),
              color: '#3b82f6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 2,
            }}
          >
            <SupervisorAccountOutlinedIcon sx={{ fontSize: 28 }} />
          </Box>
          <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Register Faculty Teacher
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, mt: 1.5, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Chip label={`Subject: ${subjectDetails?.subName || 'Loading...'}`} size="small" color="primary" variant="outlined" />
            <Chip label={`Class: ${subjectDetails?.sclassName?.sclassName || 'Loading...'}`} size="small" variant="outlined" />
          </Box>
        </Box>

        {enrollmentMessage && <Alert severity={enrollmentMessage.includes('successfully') ? 'success' : 'error'} sx={{ mb: 2 }}>{enrollmentMessage}</Alert>}
        {!pendingLoading && pendingTeachers.length > 0 && (
          <Box sx={{ mb: 3, p: 2, border: `1px solid ${theme.palette.divider}`, borderRadius: '12px' }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>Teacher sign-ups waiting for assignment</Typography>
            <Stack spacing={1.25}>
              {pendingTeachers.map((teacher) => (
                <Box key={teacher._id} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>{teacher.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{teacher.email}</Typography>
                  </Box>
                  <Button size="small" variant="outlined" disabled={Boolean(enrollingTeacher) || !teachSubject || !teachSclass} onClick={() => assignPendingTeacher(teacher._id)}>
                    {enrollingTeacher === teacher._id ? <CircularProgress size={18} /> : 'Assign to this subject'}
                  </Button>
                </Box>
              ))}
            </Stack>
          </Box>
        )}

        <form onSubmit={submitHandler}>
          <Stack spacing={2.5}>
            <TextField
              label="Full Name"
              placeholder="e.g. Dr. Priya Sharma"
              fullWidth
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
            />
            <TextField
              label="Email Address"
              type="email"
              placeholder="faculty@school.edu"
              fullWidth
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
            />
            <TextField
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Create a secure password"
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
              {loader ? <CircularProgress size={22} color="inherit" /> : 'Register Teacher'}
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

export default AddTeacher;
