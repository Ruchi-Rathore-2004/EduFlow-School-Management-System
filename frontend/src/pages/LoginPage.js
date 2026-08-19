import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Button,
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
  Backdrop,
  Chip,
} from '@mui/material';
import { Visibility, VisibilityOff, Lock, Email, Badge, Person, CheckCircle } from '@mui/icons-material';
import styled from 'styled-components';
import { loginUser } from '../redux/userRelated/userHandle';
import Popup from '../components/Popup';
import EduFlowLogo from '../components/EduFlowLogo';
import ForgotPasswordModal from '../components/ForgotPasswordModal';

const LoginPage = ({ role }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { status, currentUser, response, error, currentRole } = useSelector(state => state.user);

    const [toggle, setToggle] = useState(false);
    const [guestLoader, setGuestLoader] = useState(false);
    const [loader, setLoader] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");
    const [forgotModalOpen, setForgotModalOpen] = useState(false);

    const [emailError, setEmailError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const [rollNumberError, setRollNumberError] = useState(false);
    const [studentNameError, setStudentNameError] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();

        if (role === "Student") {
            const rollNum = event.target.rollNumber.value;
            const studentName = event.target.studentName.value;
            const password = event.target.password.value;

            if (!rollNum || !studentName || !password) {
                if (!rollNum) setRollNumberError(true);
                if (!studentName) setStudentNameError(true);
                if (!password) setPasswordError(true);
                return;
            }
            const fields = { rollNum, studentName, password };
            setLoader(true);
            dispatch(loginUser(fields, role));
        } else {
            const email = event.target.email.value;
            const password = event.target.password.value;

            if (!email || !password) {
                if (!email) setEmailError(true);
                if (!password) setPasswordError(true);
                return;
            }

            const fields = { email, password };
            setLoader(true);
            dispatch(loginUser(fields, role));
        }
    };

    const handleInputChange = (event) => {
        const { name } = event.target;
        if (name === 'email') setEmailError(false);
        if (name === 'password') setPasswordError(false);
        if (name === 'rollNumber') setRollNumberError(false);
        if (name === 'studentName') setStudentNameError(false);
    };

    const guestModeHandler = () => {
        const password = "zxc";

        if (role === "Admin") {
            const email = "yogendra@12";
            const fields = { email, password };
            setGuestLoader(true);
            dispatch(loginUser(fields, role));
        } else if (role === "Student") {
            const rollNum = "1";
            const studentName = "Dipesh Awasthi";
            const fields = { rollNum, studentName, password };
            setGuestLoader(true);
            dispatch(loginUser(fields, role));
        } else if (role === "Teacher") {
            const email = "tony@12";
            const fields = { email, password };
            setGuestLoader(true);
            dispatch(loginUser(fields, role));
        }
    };

    useEffect(() => {
        if (status === 'success' || currentUser !== null) {
            if (currentRole === 'Admin') {
                navigate('/Admin/dashboard');
            } else if (currentRole === 'Student') {
                navigate('/Student/dashboard');
            } else if (currentRole === 'Teacher') {
                navigate('/Teacher/dashboard');
            }
        } else if (status === 'failed') {
            setMessage(response || "Login Failed");
            setShowPopup(true);
            setLoader(false);
            setGuestLoader(false);
        } else if (status === 'error') {
            setMessage("Network Error");
            setShowPopup(true);
            setLoader(false);
            setGuestLoader(false);
        }
    }, [status, currentRole, navigate, error, response, currentUser]);

    return (
        <Grid container component="main" sx={{ height: '100vh', backgroundColor: '#f8fafc' }}>
            {/* Left Brand Showcase Column */}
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
                        label={`${role} Access Portal`}
                        sx={{
                            backgroundColor: 'rgba(99, 102, 241, 0.2)',
                            color: '#818cf8',
                            border: '1px solid rgba(99, 102, 241, 0.4)',
                            fontWeight: 700,
                            mb: 2,
                        }}
                    />
                    <Typography variant="h3" sx={{ fontWeight: 800, mb: 2, lineHeight: 1.2 }}>
                        Manage Your Institution with Confidence.
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#94a3b8', lineHeight: 1.6 }}>
                        EduFlow connects staff, faculty, and students into an integrated educational environment with real-time analytics and seamless communication.
                    </Typography>

                    <Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <CheckCircle sx={{ color: '#10b981', fontSize: 20 }} />
                            <Typography variant="body2" sx={{ color: '#cbd5e1' }}>Secure Multi-tenant Authentication</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <CheckCircle sx={{ color: '#10b981', fontSize: 20 }} />
                            <Typography variant="body2" sx={{ color: '#cbd5e1' }}>Automated Gradebooks & Attendance</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <CheckCircle sx={{ color: '#10b981', fontSize: 20 }} />
                            <Typography variant="body2" sx={{ color: '#cbd5e1' }}>Instant Institutional Announcements</Typography>
                        </Box>
                    </Box>
                </Box>

                <Typography variant="caption" sx={{ color: '#64748b' }}>
                    © 2026 EduFlow. All rights reserved.
                </Typography>
            </Grid>

            {/* Right Login Form Column */}
            <Grid item xs={12} sm={8} md={6} component={Paper} elevation={0} square sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', p: { xs: 3, sm: 6 }, backgroundColor: '#ffffff' }}>
                <Box sx={{ width: '100%', maxWidth: 440 }}>
                    {/* Header */}
                    <Box sx={{ mb: 4 }}>
                        <Box sx={{ display: { xs: 'block', sm: 'none' }, mb: 3 }}>
                            <EduFlowLogo size="medium" color="dark" />
                        </Box>
                        <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}>
                            {role} Login
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#64748b', mt: 1 }}>
                            Welcome back! Please enter your credentials to access your account.
                        </Typography>
                    </Box>

                    {/* Form */}
                    <Box component="form" noValidate onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        {role === "Student" ? (
                            <>
                                <TextField
                                    required
                                    fullWidth
                                    id="rollNumber"
                                    label="Roll Number"
                                    name="rollNumber"
                                    type="number"
                                    autoFocus
                                    error={rollNumberError}
                                    helperText={rollNumberError && 'Roll Number is required'}
                                    onChange={handleInputChange}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <Badge sx={{ color: '#64748b' }} />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                                <TextField
                                    required
                                    fullWidth
                                    id="studentName"
                                    label="Full Name"
                                    name="studentName"
                                    autoComplete="name"
                                    error={studentNameError}
                                    helperText={studentNameError && 'Name is required'}
                                    onChange={handleInputChange}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <Person sx={{ color: '#64748b' }} />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            </>
                        ) : (
                            <TextField
                                required
                                fullWidth
                                id="email"
                                label="Email Address"
                                name="email"
                                autoComplete="email"
                                autoFocus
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
                        )}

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

                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 0.5 }}>
                            <FormControlLabel
                                control={<Checkbox value="remember" color="primary" sx={{ borderRadius: '4px' }} />}
                                label={<Typography variant="body2" sx={{ color: '#334155' }}>Remember me</Typography>}
                            />
                            <Button
                                size="small"
                                onClick={() => setForgotModalOpen(true)}
                                sx={{ textTransform: 'none', fontWeight: 600, color: '#4f46e5', p: 0 }}
                            >
                                Forgot password?
                            </Button>
                        </Box>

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
                            {loader ? <CircularProgress size={24} color="inherit" /> : `Sign In as ${role}`}
                        </Button>

                        <Button
                            fullWidth
                            onClick={guestModeHandler}
                            variant="outlined"
                            size="large"
                            disabled={guestLoader}
                            sx={{
                                py: 1.4,
                                borderColor: '#cbd5e1',
                                color: '#475569',
                                borderRadius: '10px',
                                fontWeight: 600,
                                '&:hover': {
                                    borderColor: '#4f46e5',
                                    color: '#4f46e5',
                                    backgroundColor: '#f8fafc',
                                },
                            }}
                        >
                            {guestLoader ? <CircularProgress size={24} color="inherit" /> : `⚡ Demo Guest Access (${role})`}
                        </Button>

                        {role === "Admin" && (
                            <Box sx={{ mt: 3, textAlign: 'center', display: 'flex', justifyContent: 'center', gap: 1 }}>
                                <Typography variant="body2" sx={{ color: '#64748b' }}>
                                    Don't have an admin account?
                                </Typography>
                                <StyledLink to="/Adminregister">
                                    Sign up
                                </StyledLink>
                            </Box>
                        )}

                        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
                            <StyledLink to="/choose">
                                ← Switch Role
                            </StyledLink>
                        </Box>
                    </Box>
                </Box>
            </Grid>

            <Backdrop
                sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1, backdropFilter: 'blur(4px)' }}
                open={guestLoader}
            >
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                    <CircularProgress color="primary" />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>Logging in with Guest Demo Credentials...</Typography>
                </Box>
            </Backdrop>

            <ForgotPasswordModal open={forgotModalOpen} onClose={() => setForgotModalOpen(false)} />
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Grid>
    );
};

export default LoginPage;

const StyledLink = styled(Link)`
  text-decoration: none;
  color: #4f46e5;
  font-size: 0.875rem;
  font-weight: 600;
  &:hover {
    text-decoration: underline;
  }
`;
