import * as React from 'react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Grid,
  Box,
  Typography,
  Paper,
  Checkbox,
  FormControlLabel,
  TextField,
  IconButton,
  InputAdornment,
  CircularProgress,
  Button,
  Chip,
} from '@mui/material';
import { Visibility, VisibilityOff, Person, School, Email, Lock, CheckCircle } from '@mui/icons-material';
import { registerUser } from '../../redux/userRelated/userHandle';
import styled from 'styled-components';
import Popup from '../../components/Popup';
import EduFlowLogo from '../../components/EduFlowLogo';

const AdminRegisterPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { status, currentUser, response, error, currentRole } = useSelector(state => state.user);

    const [toggle, setToggle] = useState(false);
    const [loader, setLoader] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");

    const [emailError, setEmailError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const [adminNameError, setAdminNameError] = useState(false);
    const [schoolNameError, setSchoolNameError] = useState(false);
    const role = "Admin";

    const handleSubmit = (event) => {
        event.preventDefault();

        const name = event.target.adminName.value;
        const schoolName = event.target.schoolName.value;
        const email = event.target.email.value;
        const password = event.target.password.value;

        if (!name || !schoolName || !email || !password) {
            if (!name) setAdminNameError(true);
            if (!schoolName) setSchoolNameError(true);
            if (!email) setEmailError(true);
            if (!password) setPasswordError(true);
            return;
        }

        const fields = { name, email, password, role, schoolName };
        setLoader(true);
        dispatch(registerUser(fields, role));
    };

    const handleInputChange = (event) => {
        const { name } = event.target;
        if (name === 'email') setEmailError(false);
        if (name === 'password') setPasswordError(false);
        if (name === 'adminName') setAdminNameError(false);
        if (name === 'schoolName') setSchoolNameError(false);
    };

    useEffect(() => {
        if (status === 'success' || (currentUser !== null && currentRole === 'Admin')) {
            navigate('/Admin/dashboard');
        } else if (status === 'failed') {
            setMessage(response || "Registration Failed");
            setShowPopup(true);
            setLoader(false);
        } else if (status === 'error') {
            setMessage("Network Error");
            setShowPopup(true);
            setLoader(false);
        }
    }, [status, currentUser, currentRole, navigate, error, response]);

    return (
        <Grid container component="main" sx={{ height: '100vh', backgroundColor: '#f8fafc' }}>
            {/* Left Column Showcase */}
            <Grid
                item
                xs={false}
                sm={4}
                md={6}
                sx={{
                    backgroundColor: '#0f172a',
                    backgroundImage: 'radial-gradient(circle at 10% 20%, rgba(99, 102, 241, 0.15) 0%, rgba(15, 23, 42, 1) 90%)',
                    display: { xs: 'none', sm: 'flex' },
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    p: 6,
                    color: '#ffffff',
                }}
            >
                <Box>
                    <EduFlowLogo size="large" color="light" />
                </Box>

                <Box sx={{ maxWidth: 460 }}>
                    <Chip
                        label="Admin Onboarding"
                        sx={{
                            backgroundColor: 'rgba(99, 102, 241, 0.2)',
                            color: '#818cf8',
                            border: '1px solid rgba(99, 102, 241, 0.4)',
                            fontWeight: 700,
                            mb: 2,
                        }}
                    />
                    <Typography variant="h3" sx={{ fontWeight: 800, mb: 2, lineHeight: 1.2 }}>
                        Register Your Institution on EduFlow.
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#94a3b8', lineHeight: 1.6 }}>
                        Create a dedicated school environment. Manage classes, register teachers and students, publish notices, and analyze performance data.
                    </Typography>

                    <Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <CheckCircle sx={{ color: '#10b981', fontSize: 20 }} />
                            <Typography variant="body2" sx={{ color: '#cbd5e1' }}>Instant School Portal Setup</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <CheckCircle sx={{ color: '#10b981', fontSize: 20 }} />
                            <Typography variant="body2" sx={{ color: '#cbd5e1' }}>Full Administrator Access Controls</Typography>
                        </Box>
                    </Box>
                </Box>

                <Typography variant="caption" sx={{ color: '#64748b' }}>
                    © 2026 EduFlow. All rights reserved.
                </Typography>
            </Grid>

            {/* Right Registration Form */}
            <Grid item xs={12} sm={8} md={6} component={Paper} elevation={0} square sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', p: { xs: 3, sm: 6 }, backgroundColor: '#ffffff' }}>
                <Box sx={{ width: '100%', maxWidth: 460 }}>
                    <Box sx={{ mb: 4 }}>
                        <Box sx={{ display: { xs: 'block', sm: 'none' }, mb: 3 }}>
                            <EduFlowLogo size="medium" color="dark" />
                        </Box>
                        <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}>
                            Admin Registration
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#64748b', mt: 1 }}>
                            Create your administrator account and name your institution.
                        </Typography>
                    </Box>

                    <Box component="form" noValidate onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <TextField
                            required
                            fullWidth
                            id="adminName"
                            label="Admin Full Name"
                            name="adminName"
                            autoComplete="name"
                            autoFocus
                            error={adminNameError}
                            helperText={adminNameError && 'Name is required'}
                            onChange={handleInputChange}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Person sx={{ color: '#64748b' }} />
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <TextField
                            required
                            fullWidth
                            id="schoolName"
                            label="School / Institution Name"
                            name="schoolName"
                            autoComplete="off"
                            error={schoolNameError}
                            helperText={schoolNameError && 'School name is required'}
                            onChange={handleInputChange}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <School sx={{ color: '#64748b' }} />
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <TextField
                            required
                            fullWidth
                            id="email"
                            label="Email Address"
                            name="email"
                            autoComplete="email"
                            error={emailError}
                            helperText={emailError && 'Email is required'}
                            onChange={handleInputChange}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Email sx={{ color: '#64748b' }} />
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <TextField
                            required
                            fullWidth
                            name="password"
                            label="Password"
                            type={toggle ? 'text' : 'password'}
                            id="password"
                            autoComplete="current-password"
                            error={passwordError}
                            helperText={passwordError && 'Password is required'}
                            onChange={handleInputChange}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Lock sx={{ color: '#64748b' }} />
                                    </InputAdornment>
                                ),
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton onClick={() => setToggle(!toggle)} edge="end">
                                            {toggle ? <Visibility sx={{ color: '#64748b' }} /> : <VisibilityOff sx={{ color: '#64748b' }} />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <FormControlLabel
                            control={<Checkbox value="remember" color="primary" sx={{ borderRadius: '4px' }} />}
                            label={<Typography variant="body2" sx={{ color: '#334155' }}>I agree to institutional terms</Typography>}
                        />

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            size="large"
                            disabled={loader}
                            sx={{
                                py: 1.5,
                                background: 'linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)',
                                borderRadius: '10px',
                                fontWeight: 700,
                                fontSize: '0.95rem',
                                mt: 1,
                            }}
                        >
                            {loader ? <CircularProgress size={24} color="inherit" /> : "Register School Account"}
                        </Button>

                        <Box sx={{ mt: 3, textCenter: 'center', display: 'flex', justifyContent: 'center', gap: 1 }}>
                            <Typography variant="body2" sx={{ color: '#64748b' }}>
                                Already registered?
                            </Typography>
                            <StyledLink to="/Adminlogin">
                                Log in
                            </StyledLink>
                        </Box>
                    </Box>
                </Box>
            </Grid>

            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Grid>
    );
};

export default AdminRegisterPage;

const StyledLink = styled(Link)`
  text-decoration: none;
  color: #4f46e5;
  font-size: 0.875rem;
  font-weight: 600;
  &:hover {
    text-decoration: underline;
  }
`;
