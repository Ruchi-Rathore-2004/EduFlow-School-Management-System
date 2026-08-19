const bcrypt = require('bcrypt');
const Admin = require('../models/adminSchema.js');
const Teacher = require('../models/teacherSchema.js');
const Student = require('../models/studentSchema.js');

const forgotPassword = async (req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.status(400).json({ message: "Email is required" });
    }

    try {
        let user = await Admin.findOne({ email });
        let role = "Admin";

        if (!user) {
            user = await Teacher.findOne({ email });
            role = "Teacher";
        }
        if (!user) {
            user = await Student.findOne({ email });
            role = "Student";
        }

        if (!user) {
            return res.status(404).json({ message: "No user found with this email address." });
        }

        // Return token/OTP for verification
        return res.status(200).json({
            message: "Reset token generated successfully.",
            resetToken: `EDURST-${user._id.toString().substring(0, 8)}`,
            email: user.email,
            role: role
        });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

const resetPassword = async (req, res) => {
    const { email, newPassword, resetToken } = req.body;

    if (!email || !newPassword) {
        return res.status(400).json({ message: "Email and new password are required" });
    }

    try {
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        let user = await Admin.findOne({ email });
        if (user) {
            user.password = hashedPassword;
            await user.save();
            return res.status(200).json({ message: "Password updated successfully! You can now log in." });
        }

        user = await Teacher.findOne({ email });
        if (user) {
            user.password = hashedPassword;
            await user.save();
            return res.status(200).json({ message: "Password updated successfully! You can now log in." });
        }

        user = await Student.findOne({ email });
        if (user) {
            user.password = hashedPassword;
            await user.save();
            return res.status(200).json({ message: "Password updated successfully! You can now log in." });
        }

        return res.status(404).json({ message: "User not found." });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

module.exports = { forgotPassword, resetPassword };
