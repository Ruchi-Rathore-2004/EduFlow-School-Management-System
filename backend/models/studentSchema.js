const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        trim: true,
        lowercase: true,
        unique: true,
        sparse: true,
    },
    rollNum: {
        type: Number,
        required: function () { return this.enrollmentStatus !== 'pending'; },
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    sclassName: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'sclass',
        required: function () { return this.enrollmentStatus !== 'pending'; },
    },
    school: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'admin',
        required: function () { return this.enrollmentStatus !== 'pending'; },
    },
    enrollmentStatus: {
        type: String,
        enum: ['pending', 'active'],
        default: 'active',
    },
    role: {
        type: String,
        default: "Student"
    },
    examResult: [
        {
            subName: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'subject',
            },
            marksObtained: {
                type: Number,
                default: 0
            }
        }
    ],
    attendance: [{
        date: {
            type: Date,
            required: true
        },
        status: {
            type: String,
            enum: ['Present', 'Absent'],
            required: true
        },
        subName: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'subject',
            required: true
        }
    }]
});

module.exports = mongoose.model("student", studentSchema);
