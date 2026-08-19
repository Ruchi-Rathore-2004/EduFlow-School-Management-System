import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Paper, Typography, Avatar, Divider, Chip, Grid, Button, TextField, Stack, Alert } from '@mui/material';
import { Person, School, Class, Badge, Email, Phone, LocationOn, Edit, Save, Cancel } from '@mui/icons-material';
import { updateUser } from '../../redux/userRelated/userHandle';

const StudentProfile = () => {
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);

  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(currentUser?.name || '');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const sclassName = currentUser?.sclassName;
  const studentSchool = currentUser?.school;

  const handleSave = (e) => {
    e.preventDefault();
    const fields = password ? { name, password } : { name };
    dispatch(updateUser(fields, currentUser._id, "Student"));
    setMessage("Profile updated successfully!");
    setEditMode(false);
  };

  const nameInitial = currentUser?.name ? String(currentUser.name).charAt(0).toUpperCase() : 'S';

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', py: 2 }}>
      <Paper
        elevation={0}
        sx={{
          p: 4,
          borderRadius: '20px',
          border: '1px solid #e2e8f0',
          backgroundColor: 'background.paper',
          mb: 3,
        }}
      >
        {message && <Alert severity="success" sx={{ mb: 3, borderRadius: '10px' }}>{message}</Alert>}

        {/* Profile Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4, flexWrap: 'wrap', gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
            <Avatar
              sx={{
                width: 84,
                height: 84,
                background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                fontSize: '2.2rem',
                fontWeight: 800,
                boxShadow: '0 10px 25px -5px rgba(99, 102, 241, 0.4)',
              }}
            >
              {nameInitial}
            </Avatar>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
                <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
                  {currentUser?.name || 'Student'}
                </Typography>
                <Chip
                  label={`Roll No: ${currentUser?.rollNum || 'N/A'}`}
                  size="small"
                  sx={{
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    color: '#4f46e5',
                    fontWeight: 700,
                    fontSize: '0.75rem',
                  }}
                />
              </Box>
              <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                Class: {sclassName?.sclassName || 'N/A'} — {studentSchool?.schoolName || 'EduFlow Academy'}
              </Typography>
            </Box>
          </Box>

          <Button
            variant={editMode ? "outlined" : "contained"}
            startIcon={editMode ? <Cancel /> : <Edit />}
            onClick={() => setEditMode(!editMode)}
            color={editMode ? "error" : "primary"}
          >
            {editMode ? "Cancel" : "Edit Profile"}
          </Button>
        </Box>

        <Divider sx={{ mb: 4 }} />

        {editMode ? (
          <Box component="form" onSubmit={handleSave}>
            <Stack spacing={3}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Edit Account Details</Typography>
              <TextField
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                fullWidth
                required
              />
              <TextField
                label="New Password (Optional)"
                type="password"
                placeholder="Leave blank to keep current password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                fullWidth
              />
              <Button
                type="submit"
                variant="contained"
                startIcon={<Save />}
                sx={{ py: 1.2, fontWeight: 700 }}
              >
                Save Changes
              </Button>
            </Stack>
          </Box>
        ) : (
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <Paper elevation={0} sx={{ p: 2.5, backgroundColor: 'rgba(99, 102, 241, 0.05)', border: '1px solid #f1f5f9', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: 2 }}>
                <Person sx={{ color: '#4f46e5', fontSize: 28 }} />
                <Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase' }}>
                    Full Name
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {currentUser?.name || 'N/A'}
                  </Typography>
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Paper elevation={0} sx={{ p: 2.5, backgroundColor: 'rgba(2, 132, 199, 0.05)', border: '1px solid #f1f5f9', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: 2 }}>
                <Badge sx={{ color: '#0284c7', fontSize: 28 }} />
                <Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase' }}>
                    Roll Number
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {currentUser?.rollNum || 'N/A'}
                  </Typography>
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Paper elevation={0} sx={{ p: 2.5, backgroundColor: 'rgba(5, 150, 105, 0.05)', border: '1px solid #f1f5f9', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: 2 }}>
                <Class sx={{ color: '#059669', fontSize: 28 }} />
                <Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase' }}>
                    Class Grade
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {sclassName?.sclassName || 'N/A'}
                  </Typography>
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Paper elevation={0} sx={{ p: 2.5, backgroundColor: 'rgba(217, 119, 6, 0.05)', border: '1px solid #f1f5f9', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: 2 }}>
                <School sx={{ color: '#d97706', fontSize: 28 }} />
                <Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase' }}>
                    School Institution
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {studentSchool?.schoolName || 'N/A'}
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        )}
      </Paper>
    </Box>
  );
};

export default StudentProfile;