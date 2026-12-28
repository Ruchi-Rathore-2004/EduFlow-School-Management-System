const bcrypt = require('bcrypt');
const Admin = require('../models/adminSchema.js');
const Teacher = require('../models/teacherSchema.js');
const Student = require('../models/studentSchema.js');
const { issueToken, setAuthCookies } = require('../middleware/auth.js');
const AdminBootstrapState = require('../models/adminBootstrapStateSchema.js');

const adminBootstrap = async (req, res) => {
    const configuredSecret = process.env.BOOTSTRAP_SECRET || '';
    const providedSecret = req.get('x-admin-bootstrap-key') || '';
    const configuredBytes = Buffer.from(configuredSecret, 'utf8');
    const providedBytes = Buffer.from(providedSecret, 'utf8');
    if (configuredBytes.length < 32) return res.status(503).json({ message: 'Admin bootstrap is not configured' });
    if (configuredBytes.length !== providedBytes.length || !require('crypto').timingSafeEqual(configuredBytes, providedBytes)) {
        return res.status(401).json({ message: 'Invalid bootstrap credentials' });
    }

    let claimAcquired = false;
    try {
        if (await Admin.exists({ isDemo: { $ne: true } })) return res.status(409).json({ message: 'Admin bootstrap is already closed' });
        await AdminBootstrapState.deleteOne({ _id: 'initial-admin', claimedAt: { $lt: new Date(Date.now() - 15 * 60 * 1000) } });
        try {
            await AdminBootstrapState.create({ _id: 'initial-admin' });
            claimAcquired = true;
        } catch (error) {
            if (error && error.code === 11000) return res.status(409).json({ message: 'Admin bootstrap is already claimed' });
            throw error;
        }
        if (await Admin.exists({ isDemo: { $ne: true } })) {
            await AdminBootstrapState.deleteOne({ _id: 'initial-admin' });
            claimAcquired = false;
            return res.status(409).json({ message: 'Admin bootstrap is already closed' });
        }

        const email = req.body.email.trim().toLowerCase();
        const schoolName = req.body.schoolName.trim();
        if (await Teacher.exists({ email }) || await Student.exists({ email })) {
            await AdminBootstrapState.deleteOne({ _id: 'initial-admin' });
            claimAcquired = false;
            return res.status(409).json({ message: 'An account with this email already exists' });
        }
        const password = await bcrypt.hash(req.body.password, 10);
        const admin = new Admin({ name: req.body.name.trim(), email, schoolName, password, role: 'Admin' });
        await admin.save();
        claimAcquired = false;
        const response = admin.toObject();
        delete response.password;
        response.csrfToken = setAuthCookies(res, issueToken(admin, 'Admin'), admin._id);
        return res.status(201).json(response);
    } catch (error) {
        if (claimAcquired && !(await Admin.exists({ isDemo: { $ne: true } }).catch(() => true))) {
            await AdminBootstrapState.deleteOne({ _id: 'initial-admin' }).catch(() => {});
        }
        if (error && error.code === 11000) return res.status(409).json({ message: 'An admin with these details already exists' });
        return res.status(500).json({ message: 'Admin bootstrap could not be completed' });
    }
};


const adminRegister = async (req, res) => {
    try {
        if (!req.body.password || req.body.password.length < 8) {
            return res.status(400).json({ message: 'Password must be at least 8 characters long' });
        }
        req.body.email = req.body.email.trim().toLowerCase();
        req.body.schoolName = req.body.schoolName.trim();
        const password = await bcrypt.hash(req.body.password, 10);
        const admin = new Admin({
            ...req.body,
            password,
            role: 'Admin'
        });

        const existingAdminByEmail = await Admin.findOne({ email: req.body.email });
        const existingSchool = await Admin.findOne({ schoolName: req.body.schoolName });

        if (existingAdminByEmail) {
            res.send({ message: 'Email already exists' });
        }
        else if (existingSchool) {
            res.send({ message: 'School name already exists' });
        }
        else {
            let result = await admin.save();
            result.password = undefined;
            result = result.toObject();
            result.csrfToken = setAuthCookies(res, issueToken(result, 'Admin'), result._id);
            res.send(result);
        }
    } catch (err) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

const adminLogIn = async (req, res) => {
    try {
        if (req.body.email && req.body.password) {
            req.body.email = req.body.email.trim().toLowerCase();
            let admin = await Admin.findOne({ email: req.body.email }).select('+password');
            if (admin) {
                const isHashed = /^\$2[aby]\$/.test(admin.password);
                const validPassword = isHashed
                    ? await bcrypt.compare(req.body.password, admin.password)
                    : req.body.password === admin.password;
                if (validPassword) {
                    if (!isHashed) {
                        admin.password = await bcrypt.hash(req.body.password, 10);
                        await admin.save();
                    }
                    admin.password = undefined;
                    const response = admin.toObject();
                    response.csrfToken = setAuthCookies(res, issueToken(admin, 'Admin'), admin._id);
                    return res.send(response);
                }
                return res.status(401).send({ message: "Invalid credentials" });
            }
            return res.status(401).send({ message: "Invalid credentials" });
        }
        return res.status(400).send({ message: "Email and password are required" });
    } catch (err) {
        res.status(500).json({ message: 'Unable to sign in' });
    }
};

const getAdminDetail = async (req, res) => {
    try {
        let admin = await Admin.findById(req.params.id);
        if (admin) {
            admin.password = undefined;
            res.send(admin);
        }
        else {
            res.send({ message: "No admin found" });
        }
    } catch (err) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

const updateAdmin = async (req, res) => {
    try {
        if (req.body.password) {
            if (req.body.password.length < 8) {
                return res.status(400).json({ message: 'Password must be at least 8 characters long' });
            }
            req.body.password = await bcrypt.hash(req.body.password, 10);
        }
        if (req.body.email) req.body.email = req.body.email.trim().toLowerCase();
        if (req.body.schoolName) req.body.schoolName = req.body.schoolName.trim();
        if (req.body.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(req.body.email)) {
            return res.status(400).json({ message: 'A valid email address is required' });
        }
        let result = await Admin.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
        result.password = undefined;
        res.send(result);
    } catch (err) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

module.exports = { adminRegister, adminBootstrap, adminLogIn, getAdminDetail, updateAdmin };
