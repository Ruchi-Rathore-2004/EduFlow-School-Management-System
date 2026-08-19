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
} from '@mui/material';
import { AdminPanelSettings, School, CoPresent, ArrowForward, ArrowBack } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../redux/userRelated/userHandle';
import Popup from '../components/Popup';
import EduFlowLogo from '../components/EduFlowLogo';

const ChooseUser = ({ visitor }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const password = "zxc";

  const { status, currentUser, currentRole } = useSelector(state => state.user);

  const [loader, setLoader] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");

  const navigateHandler = (user) => {
    if (user === "Admin") {
      if (visitor === "guest") {
        const email = "yogendra@12";
        const fields = { email, password };
        setLoader(true);
        dispatch(loginUser(fields, user));
      } else {
        navigate('/Adminlogin');
      }
    } else if (user === "Student") {
      if (visitor === "guest") {
        const rollNum = "1";
        const studentName = "Dipesh Awasthi";
        const fields = { rollNum, studentName, password };
        setLoader(true);
        dispatch(loginUser(fields, user));
      } else {
        navigate('/Studentlogin');
      }
    } else if (user === "Teacher") {
      if (visitor === "guest") {
        const email = "tony@12";
        const fields = { email, password };
        setLoader(true);
        dispatch(loginUser(fields, user));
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
    } else if (status === 'error') {
      setLoader(false);
      setMessage("Network Error / Invalid Credentials");
      setShowPopup(true);
    }
  }, [status, currentRole, navigate, currentUser]);

  const roles = [
    {
      title: "Admin",
      subtitle: "Institutional Control Center",
      description: "Manage school settings, add classes, register faculty and students, and oversee system records.",
      icon: <AdminPanelSettings sx={{ fontSize: 44, color: '#6366f1' }} />,
      bgGradient: 'linear-gradient(135deg, rgba(99,102,241,0.1) 0%, rgba(79,70,229,0.05) 100%)',
      accentColor: '#6366f1',
    },
    {
      title: "Teacher",
      subtitle: "Faculty Workspace",
      description: "Take daily attendance, assess student performance, assign marks, and provide feedback.",
      icon: <CoPresent sx={{ fontSize: 44, color: '#3b82f6' }} />,
      bgGradient: 'linear-gradient(135deg, rgba(59,130,246,0.1) 0%, rgba(29,78,216,0.05) 100%)',
      accentColor: '#3b82f6',
    },
    {
      title: "Student",
      subtitle: "Student Portal",
      description: "View academic marks, check attendance records, view class notices, and submit complaints.",
      icon: <School sx={{ fontSize: 44, color: '#10b981' }} />,
      bgGradient: 'linear-gradient(135deg, rgba(16,185,129,0.1) 0%, rgba(5,150,105,0.05) 100%)',
      accentColor: '#10b981',
    },
  ];

  return (
    <Box
      sx={{
        backgroundColor: '#0f172a',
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
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 6, textAlign: 'center' }}>
          <EduFlowLogo size="large" color="light" />
          <Typography
            variant="h4"
            sx={{
              mt: 3,
              fontWeight: 800,
              color: '#ffffff',
              letterSpacing: '-0.02em',
            }}
          >
            Choose Your Workspace
          </Typography>
          <Typography variant="body1" sx={{ color: '#94a3b8', mt: 1, maxWidth: 500 }}>
            {visitor === "guest"
              ? "Select a role to experience EduFlow in instant Guest Demo mode."
              : "Select your portal to log into your EduFlow account."}
          </Typography>

          {visitor === "guest" && (
            <Chip
              label="⚡ Instant Guest Demo Mode Enabled"
              sx={{
                mt: 2,
                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                color: '#818cf8',
                border: '1px solid rgba(99, 102, 241, 0.4)',
                fontWeight: 700,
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
                sx={{
                  p: 4,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  backgroundColor: '#1e293b',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  overflow: 'hidden',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    borderColor: roleItem.accentColor,
                    boxShadow: `0 20px 40px -10px ${roleItem.accentColor}33`,
                  },
                }}
              >
                <Box>
                  <Box
                    sx={{
                      width: 72,
                      height: 72,
                      borderRadius: '16px',
                      background: roleItem.bgGradient,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 3,
                    }}
                  >
                    {roleItem.icon}
                  </Box>

                  <Typography variant="h5" sx={{ color: '#ffffff', fontWeight: 800, mb: 0.5 }}>
                    {roleItem.title}
                  </Typography>

                  <Typography variant="caption" sx={{ color: roleItem.accentColor, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {roleItem.subtitle}
                  </Typography>

                  <Typography variant="body2" sx={{ color: '#94a3b8', mt: 2, lineHeight: 1.6 }}>
                    {roleItem.description}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 4, pt: 2, borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <Typography variant="button" sx={{ color: '#ffffff', fontWeight: 700, fontSize: '0.875rem' }}>
                    Enter {roleItem.title} Portal
                  </Typography>
                  <ArrowForward sx={{ color: roleItem.accentColor, fontSize: 20 }} />
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Back Link */}
        <Box sx={{ mt: 6, textCenter: 'center', display: 'flex', justifyContent: 'center' }}>
          <Button
            onClick={() => navigate('/')}
            startIcon={<ArrowBack />}
            sx={{ color: '#94a3b8', '&:hover': { color: '#ffffff' } }}
          >
            Back to Home
          </Button>
        </Box>
      </Container>

      <Backdrop
        sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1, backdropFilter: 'blur(4px)' }}
        open={loader}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
          <CircularProgress color="primary" />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>Logging into EduFlow Demo...</Typography>
        </Box>
      </Backdrop>

      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </Box>
  );
};

export default ChooseUser;