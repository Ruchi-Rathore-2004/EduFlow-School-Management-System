const bcrypt = require('bcrypt');
const Teacher = require('../models/teacherSchema.js');
const Student = require('../models/studentSchema.js');
const Subject = require('../models/subjectSchema.js');
const Admin = require('../models/adminSchema.js');
const { issueToken, setAuthCookies } = require('../middleware/auth.js');

const teacherSignUp = async (req, res) => {
    try {
        const name = req.body.name.trim();
        const email = req.body.email.trim().toLowerCase();
        const schoolEmail = req.body.schoolEmail.trim().toLowerCase();
        const school = await Admin.findOne({ email: schoolEmail });
        if (!school) return res.status(404).json({ message: 'No school administrator was found for that email address' });
        if (await Teacher.exists({ email }) || await Student.exists({ email }) || await Admin.exists({ email })) {
            return res.status(409).json({ message: 'An account with this email already exists' });
        }
        await Teacher.create({
            name,
            email,
            password: await bcrypt.hash(req.body.password, 10),
            role: 'Teacher',
            school: school._id,
            registrationStatus: 'pending',
        });
        req.body = { email, password: req.body.password };
        return teacherLogIn(req, res);
    } catch (error) {
        if (error?.code === 11000) return res.status(409).json({ message: 'An account with this email already exists' });
        return res.status(500).json({ message: 'Teacher registration could not be completed' });
    }
};

const getPendingTeachers = async (req, res) => {
    try {
        const teachers = await Teacher.find({ school: req.authUser._id, registrationStatus: 'pending' }).select('name email');
        return res.json(teachers);
    } catch (_error) {
        return res.status(500).json({ message: 'Pending teacher accounts could not be loaded' });
    }
};

const enrollPendingTeacher = async (req, res) => {
    try {
        const [teacher, subject] = await Promise.all([
            Teacher.findOne({ _id: req.body.teacherId, school: req.authUser._id }),
            Subject.findOne({ _id: req.body.teachSubject, school: req.authUser._id }),
        ]);
        if (!teacher) return res.status(404).json({ message: 'Teacher account was not found for this school' });
        if (!subject || String(subject.sclassName) !== String(req.body.teachSclass)) {
            return res.status(400).json({ message: 'Select a subject belonging to the assigned class' });
        }
        if (subject.teacher && String(subject.teacher) !== String(teacher._id)) return res.status(409).json({ message: 'This subject already has an assigned teacher' });
        const previousSubjectId = teacher.teachSubject ? String(teacher.teachSubject) : '';
        teacher.teachSubject = subject._id;
        teacher.teachSclass = subject.sclassName;
        teacher.registrationStatus = 'active';
        await teacher.save();
        if (previousSubjectId && previousSubjectId !== String(subject._id)) {
            await Subject.updateOne({ _id: previousSubjectId, teacher: teacher._id }, { $unset: { teacher: 1 } });
        }
        await Subject.findByIdAndUpdate(subject._id, { teacher: teacher._id });
        return res.json({ message: 'Teacher assigned successfully. Ask the teacher to sign out and sign in again.' });
    } catch (_error) {
        return res.status(500).json({ message: 'Teacher enrollment could not be completed' });
    }
};

const teacherRegister = async (req, res) => {
    const { name, email, password, role, school, teachSubject, teachSclass } = req.body;
    try {
        req.body.email = email.trim().toLowerCase();
        const salt = await bcrypt.genSalt(10);
        const hashedPass = await bcrypt.hash(password, salt);

        const teacher = new Teacher({ name, email: req.body.email, password: hashedPass, role, school, teachSubject, teachSclass });

        const existingTeacherByEmail = await Teacher.findOne({ email: req.body.email });

        if (existingTeacherByEmail) {
            return res.status(409).json({ message: 'An account with this email already exists' });
        }
        else {
            let result = await teacher.save();
            await Subject.findByIdAndUpdate(teachSubject, { teacher: teacher._id });
            result.password = undefined;
            res.send(result);
        }
    } catch (err) {
        if (err?.code === 11000) return res.status(409).json({ message: 'An account with this email already exists' });
        res.status(500).json({ message: 'Internal server error' });
    }
};

const teacherLogIn = async (req, res) => {
    try {
        if (!req.body.email || !req.body.password) return res.status(400).json({ message: 'Email and password are required' });
        let teacher = await Teacher.findOne({ email: req.body.email.trim().toLowerCase() }).select('+password');
        if (teacher) {
            const validated = await bcrypt.compare(req.body.password, teacher.password);
            if (validated) {
                teacher = await teacher.populate("teachSubject", "subName sessions")
                teacher = await teacher.populate("school", "schoolName")
                teacher = await teacher.populate("teachSclass", "sclassName")
                teacher.password = undefined;
                const response = teacher.toObject();
                response.csrfToken = setAuthCookies(res, issueToken(teacher, 'Teacher'), teacher._id);
                res.send(response);
            } else {
                res.status(401).send({ message: "Invalid credentials" });
            }
        } else {
            res.status(401).send({ message: "Invalid credentials" });
        }
    } catch (err) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

const getTeachers = async (req, res) => {
    try {
        let teachers = await Teacher.find({ school: req.params.id })
            .populate("teachSubject", "subName")
            .populate("teachSclass", "sclassName");
        if (teachers.length > 0) {
            let modifiedTeachers = teachers.map((teacher) => {
                return { ...teacher._doc, password: undefined };
            });
            res.send(modifiedTeachers);
        } else {
            res.send({ message: "No teachers found" });
        }
    } catch (err) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

const getTeacherDetail = async (req, res) => {
    try {
        let teacher = await Teacher.findById(req.params.id)
            .populate("teachSubject", "subName sessions")
            .populate("school", "schoolName")
            .populate("teachSclass", "sclassName")
        if (teacher) {
            teacher.password = undefined;
            res.send(teacher);
        }
        else {
            res.send({ message: "No teacher found" });
        }
    } catch (err) {
        res.status(500).json({ message: 'Internal server error' });
    }
}

const updateTeacher = async (req, res) => {
    try {
        if (req.body.password) {
            const salt = await bcrypt.genSalt(10);
            req.body.password = await bcrypt.hash(req.body.password, salt);
        }
        if (req.body.email) req.body.email = req.body.email.trim().toLowerCase();
        let result = await Teacher.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true })
            .populate("teachSubject", "subName sessions")
            .populate("school", "schoolName")
            .populate("teachSclass", "sclassName");
        result.password = undefined;
        res.send(result);
    } catch (err) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

const updateTeacherSubject = async (req, res) => {
    const { teacherId, teachSubject } = req.body;
    try {
        const updatedTeacher = await Teacher.findByIdAndUpdate(
            teacherId,
            { teachSubject },
            { new: true }
        );

        await Subject.findByIdAndUpdate(teachSubject, { teacher: updatedTeacher._id });

        res.send(updatedTeacher);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

const deleteTeacher = async (req, res) => {
    try {
        const deletedTeacher = await Teacher.findByIdAndDelete(req.params.id);

        await Subject.updateOne(
            { teacher: deletedTeacher._id, teacher: { $exists: true } },
            { $unset: { teacher: 1 } }
        );

        res.send(deletedTeacher);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

const deleteTeachers = async (req, res) => {
    try {
        const deletionResult = await Teacher.deleteMany({ school: req.params.id });

        const deletedCount = deletionResult.deletedCount || 0;

        if (deletedCount === 0) {
            res.send({ message: "No teachers found to delete" });
            return;
        }

        const deletedTeachers = await Teacher.find({ school: req.params.id });

        await Subject.updateMany(
            { teacher: { $in: deletedTeachers.map(teacher => teacher._id) }, teacher: { $exists: true } },
            { $unset: { teacher: "" }, $unset: { teacher: null } }
        );

        res.send(deletionResult);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

const deleteTeachersByClass = async (req, res) => {
    try {
        const deletionResult = await Teacher.deleteMany({ sclassName: req.params.id });

        const deletedCount = deletionResult.deletedCount || 0;

        if (deletedCount === 0) {
            res.send({ message: "No teachers found to delete" });
            return;
        }

        const deletedTeachers = await Teacher.find({ sclassName: req.params.id });

        await Subject.updateMany(
            { teacher: { $in: deletedTeachers.map(teacher => teacher._id) }, teacher: { $exists: true } },
            { $unset: { teacher: "" }, $unset: { teacher: null } }
        );

        res.send(deletionResult);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

const teacherAttendance = async (req, res) => {
    const { status, date } = req.body;

    try {
        const teacher = await Teacher.findById(req.params.id);

        if (!teacher) {
            return res.send({ message: 'Teacher not found' });
        }

        const existingAttendance = teacher.attendance.find(
            (a) =>
                a.date.toDateString() === new Date(date).toDateString()
        );

        if (existingAttendance) {
            existingAttendance.status = status;
        } else {
            teacher.attendance.push({ date, status });
        }

        const result = await teacher.save();
        return res.send(result);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

module.exports = {
    teacherSignUp,
    getPendingTeachers,
    enrollPendingTeacher,
    teacherRegister,
    teacherLogIn,
    getTeachers,
    getTeacherDetail,
    updateTeacher,
    updateTeacherSubject,
    deleteTeacher,
    deleteTeachers,
    deleteTeachersByClass,
    teacherAttendance
};
