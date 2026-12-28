import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Grid,
  Paper,
  Box,
  Container,
  CircularProgress,
  Backdrop,
  Typography,
  Chip,
  Button,
  alpha,
} from '@mui/material';
import {
  AdminPanelSettingsOutlined,
  SchoolOutlined,
  CoPresentOutlined,
  ArrowForward,
  ArrowBack,
  BoltOutlined,
} from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { loginDemo } from '../redux/userRelated/userHandle';
import Popup from '../components/Popup';
import EduFlowLogo from '../components/EduFlowLogo';

const ChooseUser = ({ visitor }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { status, currentUser, currentRole, response } = useSelector(state => state.user);

  const [loader, setLoader] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");

  const navigateHandler = (user) => {
    if (visitor === 'signup') {
      navigate({ Admin: '/Adminregister', Teacher: '/TeacherSignup', Student: '/StudentSignup' }[user]);
      return;
    }
    if (user === "Admin") {
      if (visitor === "guest") {
        setLoader(true);
        dispatch(loginDemo(user));
      } else {
        navigate('/Adminlogin');
      }
    } else if (user === "Student") {
      if (visitor === "guest") {
        setLoader(true);
        dispatch(loginDemo(user));
      } else {
        navigate('/Studentlogin');
      }
    } else if (user === "Teacher") {
      if (visitor === "guest") {
        setLoader(true);
        dispatch(loginDemo(user));
      } else {
        navigate('/Teacherlogin');
      }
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
    } else if (status === 'error' || status === 'failed') {
      setLoader(false);
      setMessage(response || "Demo login failed. Please try again.");
      setShowPopup(true);
    }
  }, [status, currentRole, navigate, currentUser, response]);

  const roles = [
    {
      title: "Admin",
      subtitle: "Institutional Control",
      description: "Configure classes and subjects, onboard teachers and students, publish notices, and oversee school operations.",
      icon: <AdminPanelSettingsOutlined sx={{ fontSize: 32, color: '#818cf8' }} />,
      accentColor: '#6366f1',
    },
    {
      title: "Teacher",
      subtitle: "Faculty Workspace",
      description: "Manage your assigned class roster, record daily attendance, enter exam scores, and review student progress.",
      icon: <CoPresentOutlined sx={{ fontSize: 32, color: '#60a5fa' }} />,
      accentColor: '#3b82f6',
    },
    {
      title: "Student",
      subtitle: "Student Portal",
      description: "Track your attendance rate, view subject marks and performance charts, check your timetable, and submit feedback.",
      icon: <SchoolOutlined sx={{ fontSize: 32, color: '#34d399' }} />,
      accentColor: '#10b981',
    },
  ];

  return (
    <Box
      sx={{
        backgroundColor: '#0b1120',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        py: 6,
        px: 2,
      }}
    >
      <Container maxWidth="lg">
        {/* Header Branding */}
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 5, textAlign: 'center' }}>
          <EduFlowLogo size="large" color="light" />
          <Typography
            variant="h4"
            sx={{
              mt: 3,
              fontWeight: 800,
              color: '#ffffff',
              letterSpacing: '-0.025em',
            }}
          >
            Choose Your Workspace
          </Typography>
          <Typography variant="body1" sx={{ color: '#94a3b8', mt: 1, maxWidth: 520 }}>
            {visitor === "guest"
              ? "Select a role below to launch EduFlow immediately in Guest Demo mode."
              : visitor === 'signup'
                ? "Choose the account type you want to create. Admin setup uses the protected one-time bootstrap process."
                : "Select your role to sign in to your EduFlow account."}
          </Typography>

          {visitor === "guest" && (
            <Chip
              icon={<BoltOutlined sx={{ color: '#a5b4fc !important', fontSize: 16 }} />}
              label="Instant Guest Demo Mode"
              sx={{
                mt: 2,
                backgroundColor: 'rgba(99, 102, 241, 0.16)',
                color: '#c7d2fe',
                border: '1px solid rgba(99, 102, 241, 0.35)',
                fontWeight: 600,
              }}
            />
          )}
        </Box>

        {/* Role Cards Grid */}
        <Grid container spacing={3} justifyContent="center">
          {roles.map((roleItem) => (
            <Grid item xs={12} sm={6} md={4} key={roleItem.title}>
              <Paper
                elevation={0}
                onClick={() => navigateHandler(roleItem.title)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && navigateHandler(roleItem.title)}
                sx={{
                  p: 3.5,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  backgroundColor: '#111827',
                  border: '1px solid rgba(148, 163, 184, 0.16)',
                  borderRadius: '18px',
                  cursor: 'pointer',
                  transition: 'transform 0.22s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.22s ease, box-shadow 0.22s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    borderColor: roleItem.accentColor,
                    boxShadow: `0 18px 36px -12px ${alpha(roleItem.accentColor, 0.35)}`,
                  },
                }}
              >
                <Box>
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: '14px',
                      backgroundColor: alpha(roleItem.accentColor, 0.12),
                      border: `1px solid ${alpha(roleItem.accentColor, 0.25)}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 2.5,
                    }}
                  >
                    {roleItem.icon}
                  </Box>

                  <Typography variant="caption" sx={{ color: roleItem.accentColor, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    {roleItem.subtitle}
                  </Typography>

                  <Typography variant="h5" sx={{ color: '#ffffff', fontWeight: 700, mt: 0.5 }}>
                    {roleItem.title}
                  </Typography>

                  <Typography variant="body2" sx={{ color: '#94a3b8', mt: 1.5, lineHeight: 1.65 }}>
                    {roleItem.description}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 3.5, pt: 2, borderTop: '1px solid rgba(148, 163, 184, 0.12)' }}>
                  <Typography variant="body2" sx={{ color: '#f8fafc', fontWeight: 600 }}>
                    {visitor === 'guest' ? `Demo as ${roleItem.title}` : visitor === 'signup' ? `Sign up as ${roleItem.title}` : `Enter ${roleItem.title} Portal`}
                  </Typography>
                  <ArrowForward sx={{ color: roleItem.accentColor, fontSize: 18 }} />
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Back Link */}
        <Box sx={{ mt: 5, display: 'flex', justifyContent: 'center' }}>
          <Button
            onClick={() => navigate('/')}
            startIcon={<ArrowBack fontSize="small" />}
            sx={{ color: '#94a3b8', '&:hover': { color: '#ffffff', backgroundColor: 'rgba(255,255,255,0.06)' } }}
          >
            Back to Home
          </Button>
        </Box>
      </Container>

      <Backdrop
        sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1, backdropFilter: 'blur(6px)' }}
        open={loader}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
          <CircularProgress color="primary" />
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{visitor === 'guest' ? 'Signing into EduFlow Demo...' : 'Opening account setup...'}</Typography>
        </Box>
      </Backdrop>

      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </Box>
  );
};

export default ChooseUser;
