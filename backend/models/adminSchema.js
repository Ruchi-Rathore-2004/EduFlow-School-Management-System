const mongoose = require("mongoose")

const adminSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        unique: true,
        required: true,
    },
    password: {
        type: String,
        required: true,
        select: false,
    },
    role: {
        type: String,
        default: "Admin"
    },
    isDemo: {
        type: Boolean,
        default: false,
        select: false,
    },
    schoolName: {
        type: String,
        unique: true,
        required: true
    }
});

module.exports = mongoose.model("admin", adminSchema)
