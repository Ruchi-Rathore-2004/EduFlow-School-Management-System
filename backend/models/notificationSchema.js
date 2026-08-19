const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
    school: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'admin',
        required: true,
    },
    recipientRole: {
        type: String,
        enum: ['All', 'Teacher', 'Student'],
        default: 'All',
    },
    title: {
        type: String,
        required: true,
    },
    message: {
        type: String,
        required: true,
    },
    readBy: [{
        type: mongoose.Schema.Types.ObjectId,
    }],
}, { timestamps: true });

module.exports = mongoose.model("notification", notificationSchema);
