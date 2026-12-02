import React from 'react';
import {
    Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, Box, Alert
} from '@mui/material';
import LockResetIcon from '@mui/icons-material/LockReset';

const ForgotPasswordModal = ({ open, onClose }) => (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ pb: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                <LockResetIcon color="primary" />
                <Typography variant="h6" sx={{ fontWeight: 700 }}>Reset Password</Typography>
            </Box>
        </DialogTitle>
        <DialogContent>
            <Alert severity="info">
                Self-service password reset is currently unavailable because secure email delivery is not configured. Contact your school administrator.
            </Alert>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={onClose} color="inherit">Close</Button>
        </DialogActions>
    </Dialog>
);

export default ForgotPasswordModal;
