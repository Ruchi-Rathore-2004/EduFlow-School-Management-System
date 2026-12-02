// Password reset must not disclose a reset token through an unauthenticated API.
// Enable this workflow only after a verified email delivery provider is configured.
const passwordResetUnavailable = (_req, res) => res.status(503).json({
    message: 'Password reset is unavailable because secure email delivery is not configured. Contact your school administrator.'
});

module.exports = {
    forgotPassword: passwordResetUnavailable,
    resetPassword: passwordResetUnavailable,
};
