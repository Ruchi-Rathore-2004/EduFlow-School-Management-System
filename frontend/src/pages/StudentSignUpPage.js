import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Container,
    IconButton,
    InputAdornment,
    Paper,
    Stack,
    TextField,
    Typography,
} from '@mui/material';
import { LockOutlined, PersonOutline, EmailOutlined, Visibility, VisibilityOff } from '@mui/icons-material';
import EduFlowLogo from '../components/EduFlowLogo';
import { registerStudentAccount } from '../redux/userRelated/userHandle';

const StudentSignUpPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { status, response, currentRole } = useSelector((state) => state.user);
    const [showPassword, setShowPassword] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
        setMessage('');
        const form = event.currentTarget;
        const name = form.elements.namedItem('name').value.trim();
        const email = form.elements.namedItem('email').value.trim();
        const password = form.elements.namedItem('password').value;
        if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8 || password.length > 200) {
            setMessage('Enter your full name, a valid email address, and a password between 8 and 200 characters.');
            return;
        }
        setSubmitting(true);
        dispatch(registerStudentAccount({ name, email, password }));
    };

    useEffect(() => {
        if (status === 'success' && currentRole === 'Student') {
            navigate('/Student/dashboard');
        } else if (status === 'failed' || status === 'error') {
            setSubmitting(false);
            setMessage(response || 'Student registration could not be completed. Please try again.');
        }
    }, [status, currentRole, response, navigate]);

    return (
        <Box sx={{ minHeight: '100vh', backgroundColor: '#0b1120', display: 'flex', alignItems: 'center', py: 5, px: 2 }}>
            <Container maxWidth="sm">
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                    <Link to="/" aria-label="EduFlow home"><EduFlowLogo size="large" color="light" /></Link>
                </Box>
                <Paper elevation={0} sx={{ p: { xs: 3, sm: 5 }, borderRadius: '20px', backgroundColor: 'background.paper' }}>
                    <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 700 }}>Student Portal</Typography>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>Create your account</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                        Register with your name, email, and password. Your school can complete enrollment after you sign in.
                    </Typography>
                    {message && <Alert severity="error" sx={{ mb: 2.5 }}>{message}</Alert>}
                    <Box component="form" onSubmit={handleSubmit} noValidate>
                        <Stack spacing={2.25}>
                            <TextField
                                required fullWidth name="name" label="Full Name" autoComplete="name" autoFocus
                                inputProps={{ maxLength: 120 }}
                                InputProps={{ startAdornment: <InputAdornment position="start"><PersonOutline fontSize="small" /></InputAdornment> }}
                            />
                            <TextField
                                required fullWidth name="email" label="Email Address" type="email" autoComplete="email"
                                InputProps={{ startAdornment: <InputAdornment position="start"><EmailOutlined fontSize="small" /></InputAdornment> }}
                            />
                            <TextField
                                required fullWidth name="password" label="Password" type={showPassword ? 'text' : 'password'}
                                autoComplete="new-password" inputProps={{ minLength: 8, maxLength: 200 }}
                                InputProps={{
                                    startAdornment: <InputAdornment position="start"><LockOutlined fontSize="small" /></InputAdornment>,
                                    endAdornment: <InputAdornment position="end"><IconButton type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)} edge="end">{showPassword ? <Visibility /> : <VisibilityOff />}</IconButton></InputAdornment>,
                                }}
                            />
                            <Button type="submit" variant="contained" size="large" fullWidth disabled={submitting} sx={{ py: 1.35, fontWeight: 700 }}>
                                {submitting ? <CircularProgress size={22} color="inherit" /> : 'Create Student Account'}
                            </Button>
                            <Typography variant="body2" sx={{ textAlign: 'center', color: 'text.secondary' }}>
                                Already registered? <Link to="/Studentlogin" style={{ color: 'inherit', fontWeight: 700 }}>Sign in</Link>
                            </Typography>
                        </Stack>
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
};

export default StudentSignUpPage;
