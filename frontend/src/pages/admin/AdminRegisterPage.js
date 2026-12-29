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
  Alert,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  PersonOutline,
  SchoolOutlined,
  EmailOutlined,
  LockOutlined,
  CheckCircleOutline,
  ArrowBack,
} from '@mui/icons-material';
import { registerAdminBootstrap } from '../../redux/userRelated/userHandle';
import Popup from '../../components/Popup';
import EduFlowLogo from '../../components/EduFlowLogo';

const AdminRegisterPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { status, currentUser, response, error, currentRole } = useSelector(state => state.user);

    const [toggle, setToggle] = useState(false);
    const [bootstrapKey, setBootstrapKey] = useState('');
    const [loader, setLoader] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");
    const [inlineError, setInlineError] = useState("");

    const [emailError, setEmailError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const [adminNameError, setAdminNameError] = useState(false);
    const [schoolNameError, setSchoolNameError] = useState(false);
    const role = "Admin";

    const handleSubmit = (event) => {
        event.preventDefault();
        setInlineError("");

        const name = event.target.adminName.value.trim();
        const schoolName = event.target.schoolName.value.trim();
        const email = event.target.email.value.trim();
        const password = event.target.password.value;

        const key = event.target.bootstrapKey.value;
        if (!name || !schoolName || !email || !password || !key) {
            if (!name) setAdminNameError(true);
            if (!schoolName) setSchoolNameError(true);
            if (!email) setEmailError(true);
            if (!password) setPasswordError(true);
            setInlineError("Complete all fields, including the one-time bootstrap key supplied by your deployment administrator.");
            return;
        }

        const fields = { name, email, password, role, schoolName };
        setLoader(true);
        dispatch(registerAdminBootstrap(fields, key));
    };

    const handleInputChange = (event) => {
        const { name } = event.target;
        setInlineError("");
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
            setInlineError(response || "Registration failed. Please check your details.");
            setShowPopup(true);
            setLoader(false);
        } else if (status === 'error') {
            setMessage(typeof error === 'string' ? error : 'Admin registration failed.');
            setInlineError(typeof error === 'string' ? error : 'Admin registration failed.');
            setShowPopup(true);
            setLoader(false);
        }
    }, [status, currentUser, currentRole, navigate, error, response]);

    return (
        <Grid container component="main" sx={{ minHeight: '100vh', backgroundColor: 'background.default' }}>
            {/* Left Column Showcase */}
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
                        label="Institution Onboarding"
                        sx={{
                            backgroundColor: 'rgba(99, 102, 241, 0.18)',
                            color: '#c7d2fe',
                            border: '1px solid rgba(129, 140, 248, 0.35)',
                            fontWeight: 600,
                            mb: 2.5,
                        }}
                    />
                    <Typography variant="h3" sx={{ fontWeight: 800, mb: 2, lineHeight: 1.15, letterSpacing: '-0.025em' }}>
                        Launch your school workspace in minutes.
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#94a3b8', lineHeight: 1.7 }}>
                        Create a dedicated institutional workspace to organize classes, register teachers and students, publish announcements, and track performance.
                    </Typography>

                    <Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                        {[
                            'Instant school portal provisioning',
                            'Full administrator governance controls',
                            'Unified faculty, student, and timetable management',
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

            {/* Right Registration Form */}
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
                <Box sx={{ width: '100%', maxWidth: 440 }}>
                    <Box sx={{ mb: 3.5 }}>
                        <Box sx={{ display: { xs: 'block', md: 'none' }, mb: 3 }}>
                            <EduFlowLogo size="medium" color="dark" />
                        </Box>
                        <Chip
                            label="Admin Setup"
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
                            Register School Admin
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.75 }}>
                            Create the initial administrator account. This one-time setup requires a bootstrap key from your deployment administrator.
                        </Typography>
                    </Box>

                    {inlineError && (
                        <Alert severity="error" sx={{ mb: 2.5, borderRadius: '10px' }}>
                            {inlineError}
                        </Alert>
                    )}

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
                            helperText={adminNameError ? 'Full Name is required' : ''}
                            onChange={handleInputChange}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <PersonOutline fontSize="small" sx={{ color: 'text.secondary' }} />
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <TextField
                            required
                            fullWidth
                            id="bootstrapKey"
                            label="One-Time Admin Bootstrap Key"
                            name="bootstrapKey"
                            type="password"
                            autoComplete="off"
                            value={bootstrapKey}
                            onChange={(event) => { setBootstrapKey(event.target.value); setInlineError(''); }}
                            helperText="This key is sent only to the backend and is never saved in the account."
                            InputProps={{
                                startAdornment: <InputAdornment position="start"><LockOutlined fontSize="small" sx={{ color: 'text.secondary' }} /></InputAdornment>,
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
                            helperText={schoolNameError ? 'Institution name is required' : ''}
                            onChange={handleInputChange}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SchoolOutlined fontSize="small" sx={{ color: 'text.secondary' }} />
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

                        <TextField
                            required
                            fullWidth
                            name="password"
                            label="Password"
                            type={toggle ? 'text' : 'password'}
                            id="password"
                            autoComplete="new-password"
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

                        <FormControlLabel
                            control={<Checkbox value="remember" color="primary" size="small" />}
                            label={<Typography variant="body2" sx={{ color: 'text.secondary' }}>I agree to institutional terms</Typography>}
                        />

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            size="large"
                            disabled={loader}
                            sx={{ py: 1.4, fontWeight: 600, fontSize: '0.95rem' }}
                        >
                            {loader ? <CircularProgress size={22} color="inherit" /> : "Register School Account"}
                        </Button>

                        <Box sx={{ mt: 2, textAlign: 'center', display: 'flex', justifyContent: 'center', gap: 0.75 }}>
                            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                Already registered?
                            </Typography>
                            <Typography
                                component={Link}
                                to="/Adminlogin"
                                variant="body2"
                                sx={{ color: 'primary.main', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
                            >
                                Sign in
                            </Typography>
                        </Box>

                        <Box sx={{ mt: 0.5, display: 'flex', justifyContent: 'center' }}>
                            <Button
                                component={Link}
                                to="/"
                                size="small"
                                startIcon={<ArrowBack fontSize="small" />}
                                sx={{ color: 'text.secondary' }}
                            >
                                Back to Home
                            </Button>
                        </Box>
                    </Box>
                </Box>
            </Grid>

            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Grid>
    );
};

export default AdminRegisterPage;
