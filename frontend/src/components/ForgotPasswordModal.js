import React, { useState } from 'react';
import {
    Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button,
    Typography, Box, Alert, CircularProgress, Stack
} from '@mui/material';
import LockResetIcon from '@mui/icons-material/LockReset';

const ForgotPasswordModal = ({ open, onClose }) => {
    const [step, setStep] = useState(1); // 1: Email, 2: Reset
    const [email, setEmail] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [resetToken, setResetToken] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleRequestToken = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const baseUrl = process.env.REACT_APP_BASE_URL || 'http://localhost:5000';
            const res = await fetch(`${baseUrl}/ForgotPassword`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });
            const data = await res.json();
            if (res.ok) {
                setResetToken(data.resetToken);
                setMessage({ type: 'success', text: `Reset token generated: ${data.resetToken}. Please enter your new password below.` });
                setStep(2);
            } else {
                setMessage({ type: 'error', text: data.message || 'Email not found.' });
            }
        } catch (err) {
            setMessage({ type: 'error', text: 'Network error. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const baseUrl = process.env.REACT_APP_BASE_URL || 'http://localhost:5000';
            const res = await fetch(`${baseUrl}/ResetPassword`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, newPassword, resetToken })
            });
            const data = await res.json();
            if (res.ok) {
                setMessage({ type: 'success', text: 'Password reset successfully! You can now log in.' });
                setTimeout(() => {
                    handleCloseModal();
                }, 2000);
            } else {
                setMessage({ type: 'error', text: data.message || 'Password reset failed.' });
            }
        } catch (err) {
            setMessage({ type: 'error', text: 'Network error. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    const handleCloseModal = () => {
        setStep(1);
        setEmail('');
        setNewPassword('');
        setResetToken('');
        setMessage({ type: '', text: '' });
        onClose();
    };

    return (
        <Dialog open={open} onClose={handleCloseModal} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '20px', p: 1 } }}>
            <DialogTitle>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <LockResetIcon sx={{ color: '#4f46e5', fontSize: 28 }} />
                    <Typography variant="h6" sx={{ fontWeight: 800 }}>
                        {step === 1 ? 'Forgot Password' : 'Reset Password'}
                    </Typography>
                </Box>
            </DialogTitle>

            <DialogContent>
                {message.text && (
                    <Alert severity={message.type} sx={{ mb: 2, borderRadius: '10px' }}>
                        {message.text}
                    </Alert>
                )}

                {step === 1 ? (
                    <form onSubmit={handleRequestToken}>
                        <Stack spacing={2} sx={{ mt: 1 }}>
                            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                Enter your registered account email address to receive a password reset token.
                            </Typography>
                            <TextField
                                label="Email Address"
                                type="email"
                                fullWidth
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <Button
                                type="submit"
                                variant="contained"
                                fullWidth
                                disabled={loading}
                                sx={{ py: 1.2, fontWeight: 700 }}
                            >
                                {loading ? <CircularProgress size={22} color="inherit" /> : 'Request Reset Token'}
                            </Button>
                        </Stack>
                    </form>
                ) : (
                    <form onSubmit={handleResetPassword}>
                        <Stack spacing={2} sx={{ mt: 1 }}>
                            <TextField
                                label="Reset Token"
                                fullWidth
                                value={resetToken}
                                disabled
                            />
                            <TextField
                                label="New Password"
                                type="password"
                                fullWidth
                                required
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                            />
                            <Button
                                type="submit"
                                variant="contained"
                                fullWidth
                                disabled={loading}
                                sx={{ py: 1.2, fontWeight: 700 }}
                            >
                                {loading ? <CircularProgress size={22} color="inherit" /> : 'Update Password'}
                            </Button>
                        </Stack>
                    </form>
                )}
            </DialogContent>

            <DialogActions sx={{ px: 3, pb: 2 }}>
                <Button onClick={handleCloseModal} sx={{ color: 'text.secondary' }}>
                    Cancel
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ForgotPasswordModal;
