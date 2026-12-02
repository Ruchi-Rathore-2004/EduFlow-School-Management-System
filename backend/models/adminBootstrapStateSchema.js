const mongoose = require('mongoose');

const adminBootstrapStateSchema = new mongoose.Schema({
    _id: { type: String, required: true },
    claimedAt: { type: Date, default: Date.now, immutable: true },
}, { versionKey: false });

module.exports = mongoose.model('adminBootstrapState', adminBootstrapStateSchema);