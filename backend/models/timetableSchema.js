const mongoose = require("mongoose");

const timetableSchema = new mongoose.Schema({
    sclass: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'sclass',
        required: true,
    },
    subject: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'subject',
        required: true,
    },
    teacher: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'teacher',
    },
    school: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'admin',
        required: true,
    },
    day: {
        type: String,
        required: true,
    },
    timeSlot: {
        type: String,
        required: true,
    },
    room: {
        type: String,
        default: "Room 101",
    }
}, { timestamps: true });

module.exports = mongoose.model("timetable", timetableSchema);
