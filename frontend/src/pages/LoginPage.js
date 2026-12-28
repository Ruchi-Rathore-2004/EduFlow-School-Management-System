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
  Divider,
  Alert,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  LockOutlined,
  EmailOutlined,
  BadgeOutlined,
  PersonOutline,
  CheckCircleOutline,
  BoltOutlined,
  ArrowBack,
} from '@mui/icons-material';
import { loginDemo, loginUser } from '../redux/userRelated/userHandle';
import Popup from '../components/Popup';
import EduFlowLogo from '../components/EduFlowLogo';
import ForgotPasswordModal from '../components/ForgotPasswordModal';

const LoginPage = ({ role }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { status, currentUser, response, error, currentRole } = useSelector(state => state.user);

    const [toggle, setToggle] = useState(false);
    const [studentEmailMode, setStudentEmailMode] = useState(true);
    const [guestLoader, setGuestLoader] = useState(false);
    const [loader, setLoader] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");
    const [forgotModalOpen, setForgotModalOpen] = useState(false);
    const [inlineError, setInlineError] = useState("");

    const [emailError, setEmailError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const [rollNumberError, setRollNumberError] = useState(false);
    const [studentNameError, setStudentNameError] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();
        setInlineError("");

        if (role === "Student" && !studentEmailMode) {
            const rollNum = event.target.rollNumber.value.trim();
            const studentName = event.target.studentName.value.trim();
            const password = event.target.password.value;

            if (!rollNum || !studentName || !password) {
                if (!rollNum) setRollNumberError(true);
                if (!studentName) setStudentNameError(true);
                if (!password) setPasswordError(true);
                setInlineError("Please fill in all required student credentials.");
                return;
            }
            const fields = { rollNum, studentName, password };
            setLoader(true);
            dispatch(loginUser(fields, role));
        } else {
            const email = event.target.email.value.trim();
            const password = event.target.password.value;

            if (!email || !password) {
                if (!email) setEmailError(true);
                if (!password) setPasswordError(true);
                setInlineError("Please enter your email address and password.");
                return;
            }

            const fields = { email, password };
            setLoader(true);
            dispatch(loginUser(fields, role));
        }
    };

    const handleInputChange = (event) => {
        const { name } = event.target;
        setInlineError("");
        if (name === 'email') setEmailError(false);
        if (name === 'password') setPasswordError(false);
        if (name === 'rollNumber') setRollNumberError(false);
        if (name === 'studentName') setStudentNameError(false);
    };

    const guestModeHandler = () => {
        setInlineError("");
        setGuestLoader(true);
        dispatch(loginDemo(role));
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
            setInlineError(response || "Invalid credentials. Please try again.");
            setShowPopup(true);
            setLoader(false);
            setGuestLoader(false);
        } else if (status === 'error') {
            setMessage("Network Error");
            setInlineError("Unable to reach server. Please ensure backend is running.");
            setShowPopup(true);
            setLoader(false);
            setGuestLoader(false);
        }
    }, [status, currentRole, navigate, error, response, currentUser]);

    return (
        <Grid container component="main" sx={{ minHeight: '100vh', backgroundColor: 'background.default' }}>
            {/* Left Brand Showcase Column */}
            <Grid
                item
                xs={false}
                md={6}
                sx={{
                    backgroundColor: '#0b1120',
                    backgroundImage: 'radial-gradient(circle at 15% 20%, rgba(99, 102, 241, 0.18) 0%, rgba(11, 17, 32, 1) 75%)',
                    display: { xs: 'none', md: 'flex' },
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    p: 6,
                    color: '#ffffff',
                }}
            >
                <Box>
                    <Link to="/" style={{ display: 'inline-block' }}>
                        <EduFlowLogo size="large" color="light" />
                    </Link>
                </Box>

                <Box sx={{ maxWidth: 460 }}>
                    <Chip
                        label={`${role} Access Portal`}
                        sx={{
                            backgroundColor: 'rgba(99, 102, 241, 0.18)',
                            color: '#c7d2fe',
                            border: '1px solid rgba(129, 140, 248, 0.35)',
                            fontWeight: 600,
                            mb: 2.5,
                        }}
                    />
                    <Typography variant="h3" sx={{ fontWeight: 800, mb: 2, lineHeight: 1.15, letterSpacing: '-0.025em' }}>
                        Manage your institution with confidence.
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#94a3b8', lineHeight: 1.7 }}>
                        EduFlow unifies administration, teaching, and student learning with real-time attendance, automated gradebooks, and clear scheduling.
                    </Typography>

                    <Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                        {[
                            'Role-based dashboards & permissions',
                            'Automated gradebooks & attendance analytics',
                            'Timetable coordination & campus announcements',
                        ].map((item) => (
                            <Box key={item} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <CheckCircleOutline sx={{ color: '#10b981', fontSize: 20 }} />
                                <Typography variant="body2" sx={{ color: '#cbd5e1' }}>{item}</Typography>
                            </Box>
                        ))}
                    </Box>
                </Box>

                <Typography variant="caption" sx={{ color: '#64748b' }}>
                    © {new Date().getFullYear()} EduFlow School Management System
                </Typography>
            </Grid>

            {/* Right Login Form Column */}
            <Grid
                item
                xs={12}
                md={6}
                component={Paper}
                elevation={0}
                square
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    p: { xs: 3, sm: 6 },
                    backgroundColor: 'background.paper',
                }}
            >
                <Box sx={{ width: '100%', maxWidth: 420 }}>
                    <Box sx={{ mb: 3.5 }}>
                        <Box sx={{ display: { xs: 'block', md: 'none' }, mb: 3 }}>
                            <EduFlowLogo size="medium" color="dark" />
                        </Box>
                        <Chip
                            label={`${role} Portal`}
                            size="small"
                            sx={{
                                mb: 1.5,
                                backgroundColor: '#eef2ff',
                                color: '#4f46e5',
                                fontWeight: 700,
                                fontSize: '0.72rem',
                            }}
                        />
                        <Typography variant="h4" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: '-0.02em' }}>
                            Sign in to your account
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.75 }}>
                            Welcome back. Enter your {role.toLowerCase()} credentials to continue.
                        </Typography>
                    </Box>

                    {inlineError && (
                        <Alert severity="error" sx={{ mb: 2.5, borderRadius: '10px' }}>
                            {inlineError}
                        </Alert>
                    )}

                    <Box component="form" noValidate onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        {role === "Student" && !studentEmailMode ? (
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
                                    helperText={rollNumberError ? 'Roll Number is required' : ''}
                                    onChange={handleInputChange}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <BadgeOutlined fontSize="small" sx={{ color: 'text.secondary' }} />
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
                                    helperText={studentNameError ? 'Full Name is required' : ''}
                                    onChange={handleInputChange}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <PersonOutline fontSize="small" sx={{ color: 'text.secondary' }} />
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
                                type="email"
                                autoComplete="email"
                                autoFocus
                                error={emailError}
                                helperText={emailError ? 'Email address is required' : ''}
                                onChange={handleInputChange}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <EmailOutlined fontSize="small" sx={{ color: 'text.secondary' }} />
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
                            helperText={passwordError ? 'Password is required' : ''}
                            onChange={handleInputChange}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <LockOutlined fontSize="small" sx={{ color: 'text.secondary' }} />
                                    </InputAdornment>
                                ),
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={() => setToggle(!toggle)}
                                            edge="end"
                                            aria-label={toggle ? 'Hide password' : 'Show password'}
                                        >
                                            {toggle ? <Visibility fontSize="small" /> : <VisibilityOff fontSize="small" />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />

                        {role === 'Student' && (
                            <Button
                                type="button"
                                size="small"
                                onClick={() => {
                                    setStudentEmailMode(!studentEmailMode);
                                    setInlineError("");
                                }}
                                sx={{ alignSelf: 'flex-start', px: 0, minWidth: 0, textTransform: 'none' }}
                            >
                                {studentEmailMode ? 'Use legacy name and roll number sign in' : 'Use email sign in'}
                            </Button>
                        )}

                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <FormControlLabel
                                control={<Checkbox value="remember" color="primary" size="small" />}
                                label={<Typography variant="body2" sx={{ color: 'text.secondary' }}>Remember me</Typography>}
                            />
                            {role !== "Student" && (
                                <Button
                                    size="small"
                                    onClick={() => setForgotModalOpen(true)}
                                    sx={{ fontWeight: 600, color: 'primary.main', p: 0 }}
                                >
                                    Forgot password?
                                </Button>
                            )}
                        </Box>

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            size="large"
                            disabled={loader}
                            sx={{ py: 1.4, fontWeight: 600, fontSize: '0.95rem' }}
                        >
                            {loader ? <CircularProgress size={22} color="inherit" /> : `Sign In as ${role}`}
                        </Button>

                        {role === 'Student' ? (
                            <Typography variant="body2" sx={{ textAlign: 'center', color: 'text.secondary' }}>
                                New student?{' '}
                                <Link to="/StudentSignup" style={{ color: 'inherit', fontWeight: 700 }}>
                                    Sign up
                                </Link>
                            </Typography>
                        ) : role === 'Teacher' ? (
                            <Typography variant="body2" sx={{ textAlign: 'center', color: 'text.secondary' }}>
                                Teacher accounts are created by your school administrator.
                            </Typography>
                        ) : (
                            <Typography variant="body2" sx={{ textAlign: 'center', color: 'text.secondary' }}>
                                Setting up a school?{' '}
                                <Link to="/Adminregister" style={{ color: 'inherit', fontWeight: 700 }}>
                                    View controlled onboarding
                                </Link>
                            </Typography>
                        )}

                        <Divider sx={{ my: 0.5 }}>
                            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                                OR
                            </Typography>
                        </Divider>

                        <Button
                            fullWidth
                            onClick={guestModeHandler}
                            variant="outlined"
                            size="large"
                            disabled={guestLoader}
                            startIcon={!guestLoader && <BoltOutlined fontSize="small" />}
                            sx={{ py: 1.3, fontWeight: 600 }}
                        >
                            {guestLoader ? <CircularProgress size={22} color="inherit" /> : `Demo Guest Access (${role})`}
                        </Button>

                        {role === "Admin" && process.env.NODE_ENV !== 'production' && (
                            <Box sx={{ mt: 2, textAlign: 'center', display: 'flex', justifyContent: 'center', gap: 0.75 }}>
                                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                    Don't have an admin account?
                                </Typography>
                                <Typography
                                    component={Link}
                                    to="/Adminregister"
                                    variant="body2"
                                    sx={{ color: 'primary.main', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
                                >
                                    Sign up
                                </Typography>
                            </Box>
                        )}

                        <Box sx={{ mt: 1, display: 'flex', justifyContent: 'center' }}>
                            <Button
                                component={Link}
                                to="/choose"
                                size="small"
                                startIcon={<ArrowBack fontSize="small" />}
                                sx={{ color: 'text.secondary' }}
                            >
                                Switch Role
                            </Button>
                        </Box>
                    </Box>
                </Box>
            </Grid>

            <Backdrop
                sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1, backdropFilter: 'blur(6px)' }}
                open={guestLoader}
            >
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                    <CircularProgress color="primary" />
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Signing in with Guest Demo Credentials...</Typography>
                </Box>
            </Backdrop>

            <ForgotPasswordModal open={forgotModalOpen} onClose={() => setForgotModalOpen(false)} />
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Grid>
    );
};

export default LoginPage;
