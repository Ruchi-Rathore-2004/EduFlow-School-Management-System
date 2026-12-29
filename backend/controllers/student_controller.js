const bcrypt = require('bcrypt');
const Student = require('../models/studentSchema.js');
const Sclass = require('../models/sclassSchema.js');
const Subject = require('../models/subjectSchema.js');
const Teacher = require('../models/teacherSchema.js');
const Admin = require('../models/adminSchema.js');
const { issueToken, setAuthCookies } = require('../middleware/auth.js');

const studentSignUp = async (req, res) => {
    try {
        const name = req.body.name.trim();
        const email = req.body.email.trim().toLowerCase();
        const existingAccount = await Promise.all([
            Student.exists({ email }), Teacher.exists({ email }), Admin.exists({ email }),
        ]);
        if (existingAccount.some(Boolean)) return res.status(409).json({ message: 'An account with this email already exists' });

        const student = new Student({
            name,
            email,
            password: await bcrypt.hash(req.body.password, 10),
            role: 'Student',
            enrollmentStatus: 'pending',
        });
        await student.save();

        req.body = { email, password: req.body.password };
        return studentLogIn(req, res);
    } catch (error) {
        if (error?.code === 11000) return res.status(409).json({ message: 'An account with this email already exists' });
        return res.status(500).json({ message: 'Student registration could not be completed' });
    }
};

const enrollPendingStudent = async (req, res) => {
    try {
        const classDoc = await Sclass.findById(req.body.classId);
        if (!classDoc) return res.status(404).json({ message: 'Class not found' });
        if (String(classDoc.school) !== String(req.authUser._id)) return res.status(403).json({ message: 'Class is outside this school' });

        const student = await Student.findOne({ email: req.body.email.trim().toLowerCase(), enrollmentStatus: 'pending' });
        if (!student) return res.status(404).json({ message: 'No pending student account was found for this email' });
        const duplicateRoll = await Student.exists({
            school: req.authUser._id,
            sclassName: classDoc._id,
            rollNum: Number(req.body.rollNum),
        });
        if (duplicateRoll) return res.status(409).json({ message: 'Roll number already exists in this class' });

        student.school = req.authUser._id;
        student.sclassName = classDoc._id;
        student.rollNum = Number(req.body.rollNum);
        student.enrollmentStatus = 'active';
        await student.save();
        return res.json({ message: 'Student enrolled. Ask them to sign out and sign in again.' });
    } catch (_error) {
        return res.status(500).json({ message: 'Student enrollment could not be completed' });
    }
};

const studentRegister = async (req, res) => {
    try {
        req.body.name = req.body.name.trim();
        req.body.rollNum = Number(req.body.rollNum);
        if (typeof req.body.password !== 'string' || req.body.password.length < 8 || req.body.password.length > 200) {
            return res.status(400).json({ message: 'Password must be between 8 and 200 characters' });
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPass = await bcrypt.hash(req.body.password, salt);

        const existingStudent = await Student.findOne({
            rollNum: req.body.rollNum,
            school: req.body.adminID,
            sclassName: req.body.sclassName,
        });

        if (existingStudent) {
            return res.status(409).json({ message: 'Roll number already exists in this class' });
        }
        else {
            const student = new Student({
                ...req.body,
                school: req.body.adminID,
                password: hashedPass
            });

            let result = await student.save();

            result.password = undefined;
            res.send(result);
        }
    } catch (err) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

const studentLogIn = async (req, res) => {
    try {
        const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
        if ((!email && (!req.body.rollNum || !req.body.studentName)) || !req.body.password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }
        let student = email
            ? await Student.findOne({ email }).select('+password')
            : await Student.findOne({ rollNum: req.body.rollNum, name: req.body.studentName }).select('+password');
        if (student) {
            const validated = await bcrypt.compare(req.body.password, student.password);
            if (validated) {
                student = await student.populate("school", "schoolName")
                student = await student.populate("sclassName", "sclassName")
                student.password = undefined;
                student.examResult = undefined;
                student.attendance = undefined;
                const response = student.toObject();
                response.csrfToken = setAuthCookies(res, issueToken(student, 'Student'), student._id);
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

const getStudents = async (req, res) => {
    try {
        let students = await Student.find({ school: req.params.id }).populate("sclassName", "sclassName");
        if (students.length > 0) {
            let modifiedStudents = students.map((student) => {
                return { ...student._doc, password: undefined };
            });
            res.send(modifiedStudents);
        } else {
            res.send({ message: "No students found" });
        }
    } catch (err) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

const getStudentDetail = async (req, res) => {
    try {
        let student = await Student.findById(req.params.id)
            .populate("school", "schoolName")
            .populate("sclassName", "sclassName")
            .populate("examResult.subName", "subName")
            .populate("attendance.subName", "subName sessions");
        if (student) {
            student.password = undefined;
            student.examResult = student.examResult.filter((result) => result.subName);
            student.attendance = student.attendance.filter((entry) => entry.subName);
            if (req.authRole === 'Teacher') {
                student.examResult = student.examResult.filter((result) => String(result.subName?._id || result.subName) === String(req.authUser.teachSubject));
                student.attendance = student.attendance.filter((entry) => String(entry.subName?._id || entry.subName) === String(req.authUser.teachSubject));
            }
            res.send(student);
        }
        else {
            res.send({ message: "No student found" });
        }
    } catch (err) {
        res.status(500).json({ message: 'Internal server error' });
    }
}

const deleteStudent = async (req, res) => {
    try {
        const result = await Student.findByIdAndDelete(req.params.id)
        res.send(result)
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
}

const deleteStudents = async (req, res) => {
    try {
        const result = await Student.deleteMany({ school: req.params.id })
        if (result.deletedCount === 0) {
            res.send({ message: "No students found to delete" })
        } else {
            res.send(result)
        }
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
}

const deleteStudentsByClass = async (req, res) => {
    try {
        const result = await Student.deleteMany({ sclassName: req.params.id })
        if (result.deletedCount === 0) {
            res.send({ message: "No students found to delete" })
        } else {
            res.send(result)
        }
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
}

const updateStudent = async (req, res) => {
    try {
        if (req.body.password) {
            if (typeof req.body.password !== 'string' || req.body.password.length < 8 || req.body.password.length > 200) {
                return res.status(400).json({ message: 'Password must be between 8 and 200 characters' });
            }
            const salt = await bcrypt.genSalt(10)
            req.body.password = await bcrypt.hash(req.body.password, salt)
        }
        let result = await Student.findByIdAndUpdate(req.params.id,
            { $set: req.body },
            { new: true })

        result.password = undefined;
        res.send(result)
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
}

const updateExamResult = async (req, res) => {
    const { subName } = req.body;
    const marksObtained = Number(req.body.marksObtained);
    if (!subName || !Number.isFinite(marksObtained) || marksObtained < 0 || marksObtained > 100) {
        return res.status(400).json({ message: 'Subject and marks from 0 to 100 are required' });
    }

    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.send({ message: 'Student not found' });
        }

        const existingResult = student.examResult.find(
            (result) => result.subName.toString() === subName
        );

        if (existingResult) {
            existingResult.marksObtained = marksObtained;
        } else {
            student.examResult.push({ subName, marksObtained });
        }

        const result = await student.save();
        return res.send(result);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

const studentAttendance = async (req, res) => {
    const { subName, status, date } = req.body;
    if (!subName || !['Present', 'Absent'].includes(status) || !date || Number.isNaN(new Date(date).getTime())) {
        return res.status(400).json({ message: 'Subject, valid date, and attendance status are required' });
    }

    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.send({ message: 'Student not found' });
        }

        const subject = await Subject.findById(subName);
        if (!subject) return res.status(404).json({ message: 'Subject not found' });

        const existingAttendance = student.attendance.find(
            (a) =>
                a.date.toDateString() === new Date(date).toDateString() &&
                a.subName.toString() === subName
        );

        if (existingAttendance) {
            existingAttendance.status = status;
        } else {
            // Check if the student has already attended the maximum number of sessions
            const attendedSessions = student.attendance.filter(
                (a) => a.subName.toString() === subName
            ).length;

            if (attendedSessions >= subject.sessions) {
                return res.send({ message: 'Maximum attendance limit reached' });
            }

            student.attendance.push({ date, status, subName });
        }

        const result = await student.save();
        return res.send(result);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

const clearAllStudentsAttendanceBySubject = async (req, res) => {
    const subName = req.params.id;

    try {
        const result = await Student.updateMany(
            { school: req.scopedDocument.school, 'attendance.subName': subName },
            { $pull: { attendance: { subName } } }
        );
        return res.send(result);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

const clearAllStudentsAttendance = async (req, res) => {
    const schoolId = req.params.id

    try {
        const result = await Student.updateMany(
            { school: schoolId },
            { $set: { attendance: [] } }
        );

        return res.send(result);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

const removeStudentAttendanceBySubject = async (req, res) => {
    const studentId = req.params.id;
    const subName = req.body.subId

    try {
        const result = await Student.updateOne(
            { _id: studentId },
            { $pull: { attendance: { subName: subName } } }
        );

        return res.send(result);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
};


const removeStudentAttendance = async (req, res) => {
    const studentId = req.params.id;

    try {
        const result = await Student.updateOne(
            { _id: studentId },
            { $set: { attendance: [] } }
        );

        return res.send(result);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
};


module.exports = {
    studentSignUp,
    enrollPendingStudent,
    studentRegister,
    studentLogIn,
    getStudents,
    getStudentDetail,
    deleteStudents,
    deleteStudent,
    updateStudent,
    studentAttendance,
    deleteStudentsByClass,
    updateExamResult,

    clearAllStudentsAttendanceBySubject,
    clearAllStudentsAttendance,
    removeStudentAttendanceBySubject,
    removeStudentAttendance,
};
