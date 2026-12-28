const router = require('express').Router();
const {
    authenticate, requireRoles, schoolScope, modelScope, classScope,
    academicWriteScope, bindSchool, ownIdentity, safeSelfUpdate,
    requireCsrf, getCsrfToken, clearAuthCookies,
} = require('../middleware/auth.js');
const { rateLimit, validateFields } = require('../middleware/security.js');

const Admin = require('../models/adminSchema.js');
const Student = require('../models/studentSchema.js');
const Teacher = require('../models/teacherSchema.js');
const Subject = require('../models/subjectSchema.js');
const Sclass = require('../models/sclassSchema.js');
const Notice = require('../models/noticeSchema.js');
const Complain = require('../models/complainSchema.js');
const Timetable = require('../models/timetableSchema.js');
const Notification = require('../models/notificationSchema.js');

const { adminBootstrap, adminLogIn, getAdminDetail, updateAdmin } = require('../controllers/admin-controller.js');
const { chatWithAI } = require('../controllers/chatController.js');
const { forgotPassword, resetPassword } = require('../controllers/auth-controller.js');
const { demoLogIn } = require('../controllers/demo-controller.js');
const { sclassCreate, sclassList, deleteSclass, deleteSclasses, getSclassDetail, getSclassStudents } = require('../controllers/class-controller.js');
const { complainCreate, complainList } = require('../controllers/complain-controller.js');
const { noticeCreate, noticeList, deleteNotices, deleteNotice, updateNotice } = require('../controllers/notice-controller.js');
const {
    studentSignUp, enrollPendingStudent,
    studentRegister, studentLogIn, getStudents, getStudentDetail, deleteStudents,
    deleteStudent, updateStudent, studentAttendance, deleteStudentsByClass,
    updateExamResult, clearAllStudentsAttendanceBySubject, clearAllStudentsAttendance,
    removeStudentAttendanceBySubject, removeStudentAttendance,
} = require('../controllers/student_controller.js');
const {
    subjectCreate, classSubjects, deleteSubjectsByClass, getSubjectDetail,
    deleteSubject, freeSubjectList, allSubjects, deleteSubjects,
} = require('../controllers/subject-controller.js');
const {
    teacherSignUp, getPendingTeachers, enrollPendingTeacher,
    teacherRegister, teacherLogIn, getTeachers, getTeacherDetail, updateTeacher,
    deleteTeachers, deleteTeachersByClass, deleteTeacher, updateTeacherSubject,
    teacherAttendance,
} = require('../controllers/teacher-controller.js');
const {
    addTimetableItem, getTimetableByClass, getTimetableBySchool, deleteTimetableItem,
} = require('../controllers/timetable-controller.js');
const { createNotification, getNotifications, markNotificationRead } = require('../controllers/notification-controller.js');

const adminSelf = modelScope(Admin, { roles: ['Admin'], kind: 'admin' });
const studentRecord = modelScope(Student, { roles: ['Admin', 'Teacher', 'Student'], kind: 'student' });
const studentAdmin = modelScope(Student, { roles: ['Admin'], kind: 'student' });
const studentProfile = modelScope(Student, { roles: ['Admin', 'Student'], kind: 'student' });
const teacherRecord = modelScope(Teacher, { roles: ['Admin', 'Teacher'], kind: 'teacher' });
const classRecord = classScope(Sclass, { roles: ['Admin', 'Teacher', 'Student'] });
const classRoster = classScope(Sclass, { roles: ['Admin', 'Teacher'] });
const classAdmin = classScope(Sclass, { roles: ['Admin'] });
const subjectRecord = modelScope(Subject, { roles: ['Admin', 'Teacher', 'Student'], kind: 'subject' });
const noticeRecord = modelScope(Notice, { roles: ['Admin'], kind: 'notice' });
const timetableRecord = modelScope(Timetable, { roles: ['Admin'], kind: 'timetable' });
const notificationRecord = modelScope(Notification, { roles: ['Admin', 'Teacher', 'Student'], kind: 'notification' });
const academicWrite = academicWriteScope(Student, Subject);

// Public entry points. Student accounts start pending enrollment; public Admin and Teacher registration stays disabled.
router.get('/CsrfToken', getCsrfToken);
router.post('/AdminReg', rateLimit({ max: 5, windowMs: 60 * 60 * 1000 }), (_req, res) => res.status(403).json({ message: 'Public admin registration is disabled. Use the protected one-time bootstrap process.' }));
router.post('/AdminBootstrap', rateLimit({ max: 3, windowMs: 60 * 60 * 1000 }), validateFields({ name: 'string', email: 'email', password: 'password', schoolName: 'string' }), adminBootstrap);
router.post('/AdminLogin', rateLimit({ max: 10, windowMs: 15 * 60 * 1000 }), validateFields({ email: 'email', password: 'string' }), adminLogIn);
router.post('/TeacherLogin', rateLimit({ max: 10, windowMs: 15 * 60 * 1000 }), validateFields({ email: 'email', password: 'string' }), teacherLogIn);
router.post('/StudentLogin', rateLimit({ max: 10, windowMs: 15 * 60 * 1000 }), (req, res, next) => {
    const rules = req.body?.email
        ? { email: 'email', password: 'password' }
        : { studentName: 'string', rollNum: 'positiveInteger', password: 'password' };
    return validateFields(rules)(req, res, next);
}, studentLogIn);
router.post('/StudentSignUp', rateLimit({ max: 5, windowMs: 60 * 60 * 1000 }), validateFields({ name: 'string', email: 'email', password: 'password' }), studentSignUp);
router.post('/TeacherSignUp', rateLimit({ max: 5, windowMs: 60 * 60 * 1000 }), validateFields({ name: 'string', email: 'email', password: 'password', schoolEmail: 'email' }), teacherSignUp);
router.post('/DemoLogin', rateLimit({ max: 20, windowMs: 15 * 60 * 1000 }), demoLogIn);
router.post('/ForgotPassword', rateLimit({ max: 5, windowMs: 15 * 60 * 1000 }), forgotPassword);
router.post('/ResetPassword', rateLimit({ max: 5, windowMs: 15 * 60 * 1000 }), resetPassword);

// Every route below requires a valid, unexpired server-signed token.
router.use(authenticate, requireCsrf);
router.post('/Logout', (_req, res) => {
    clearAuthCookies(res);
    return res.status(200).json({ message: 'Logged out' });
});
router.post('/EnrollStudent', requireRoles('Admin'), validateFields({ email: 'email', classId: 'string', rollNum: 'positiveInteger' }), enrollPendingStudent);
router.get('/PendingTeachers', requireRoles('Admin'), getPendingTeachers);
router.post('/EnrollTeacher', requireRoles('Admin'), validateFields({ teacherId: 'string', teachSubject: 'string', teachSclass: 'string' }), enrollPendingTeacher);
router.use((req, res, next) => {
    if ((req.authRole === 'Student' && req.authUser.enrollmentStatus === 'pending') || (req.authRole === 'Teacher' && req.authUser.registrationStatus === 'pending')) {
        return res.status(403).json({ message: 'Your account is waiting for school assignment. Contact your school administrator.' });
    }
    return next();
});

router.post('/Chat', rateLimit({ max: 20, windowMs: 60 * 1000 }), (req, _res, next) => { req.body.userRole = req.authRole; next(); }, chatWithAI);

// Admin account/profile
router.get('/Admin/:id', adminSelf, getAdminDetail);
router.put('/Admin/:id', adminSelf, safeSelfUpdate(['name', 'email', 'password', 'schoolName']), updateAdmin);

// Students and academic records
router.post('/StudentReg', requireRoles('Admin'), validateFields({ name: 'string', password: 'password', rollNum: 'positiveInteger' }), bindSchool, (req, res, next) => {
    Sclass.findById(req.body.sclassName).then((classDoc) => {
        if (!classDoc) return res.status(404).json({ message: 'Class not found' });
        if (String(classDoc.school) !== String(req.authUser._id)) return res.status(403).json({ message: 'Class is outside this school' });
        delete req.body.role;
        return next();
    }).catch(() => res.status(404).json({ message: 'Class not found' }));
}, studentRegister);
router.get('/Students/:id', schoolScope('id'), getStudents);
router.get('/Student/:id', studentRecord, getStudentDetail);
router.delete('/Students/:id', schoolScope('id'), deleteStudents);
router.delete('/StudentsClass/:id', classAdmin, deleteStudentsByClass);
router.delete('/Student/:id', studentAdmin, deleteStudent);
router.put('/Student/:id', studentProfile, safeSelfUpdate(['name', 'email', 'password']), (req, res, next) => {
    if (req.authRole !== 'Admin' || !req.body.sclassName) return next();
    Sclass.findById(req.body.sclassName).then((classDoc) => {
        if (!classDoc) return res.status(404).json({ message: 'Class not found' });
        if (String(classDoc.school) !== String(req.authUser._id)) return res.status(403).json({ message: 'Class is outside this school' });
        return next();
    }).catch(() => res.status(404).json({ message: 'Class not found' }));
}, updateStudent);
router.put('/UpdateExamResult/:id', academicWrite, updateExamResult);
router.put('/StudentAttendance/:id', academicWrite, studentAttendance);
router.put('/RemoveAllStudentsSubAtten/:id', requireRoles('Admin'), modelScope(Subject, { roles: ['Admin'], kind: 'subject' }), clearAllStudentsAttendanceBySubject);
router.put('/RemoveAllStudentsAtten/:id', schoolScope('id'), clearAllStudentsAttendance);
router.put('/RemoveStudentSubAtten/:id', academicWrite, removeStudentAttendanceBySubject);
router.put('/RemoveStudentAtten/:id', studentAdmin, removeStudentAttendance);

// Teachers
router.post('/TeacherReg', requireRoles('Admin'), validateFields({ name: 'string', email: 'email', password: 'password' }), bindSchool, (req, res, next) => {
    Promise.all([Sclass.findById(req.body.teachSclass), Subject.findById(req.body.teachSubject)])
        .then(([classDoc, subject]) => {
            if (!classDoc || !subject) return res.status(404).json({ message: 'Class or subject not found' });
            if (String(classDoc.school) !== String(req.authUser._id) || String(subject.school) !== String(req.authUser._id) || String(subject.sclassName) !== String(classDoc._id)) {
                return res.status(403).json({ message: 'Class or subject is outside this school or class' });
            }
            req.body.role = 'Teacher';
            return next();
        }).catch(() => res.status(404).json({ message: 'Class or subject not found' }));
}, teacherRegister);
router.get('/Teachers/:id', schoolScope('id'), getTeachers);
router.get('/Teacher/:id', teacherRecord, getTeacherDetail);
router.delete('/Teachers/:id', schoolScope('id'), deleteTeachers);
router.delete('/TeachersClass/:id', classAdmin, deleteTeachersByClass);
router.delete('/Teacher/:id', requireRoles('Admin'), modelScope(Teacher, { roles: ['Admin'], kind: 'teacher' }), deleteTeacher);
router.put('/Teacher/:id', teacherRecord, safeSelfUpdate(['name', 'email', 'password']), (req, res, next) => {
    if (req.authRole !== 'Admin' || (!req.body.teachSclass && !req.body.teachSubject)) return next();
    const classId = req.body.teachSclass || req.scopedDocument.teachSclass;
    const subjectId = req.body.teachSubject || req.scopedDocument.teachSubject;
    Promise.all([Sclass.findById(classId), subjectId ? Subject.findById(subjectId) : Promise.resolve(null)])
        .then(([classDoc, subject]) => {
            if (!classDoc || (subjectId && !subject)) return res.status(404).json({ message: 'Class or subject not found' });
            if (String(classDoc.school) !== String(req.authUser._id) || (subject && (String(subject.school) !== String(req.authUser._id) || String(subject.sclassName) !== String(classDoc._id)))) {
                return res.status(403).json({ message: 'Teacher assignment is outside this school or class' });
            }
            return next();
        }).catch(() => res.status(404).json({ message: 'Class or subject not found' }));
}, updateTeacher);
router.put('/TeacherSubject', requireRoles('Admin'), (req, res, next) => {
    Promise.all([Teacher.findById(req.body.teacherId), Subject.findById(req.body.teachSubject)])
        .then(([teacher, subject]) => {
            if (!teacher || !subject) return res.status(404).json({ message: 'Teacher or subject not found' });
            if (String(teacher.school) !== String(req.authUser._id) || String(subject.school) !== String(req.authUser._id) || String(teacher.teachSclass) !== String(subject.sclassName)) {
                return res.status(403).json({ message: 'Assignment is outside this school or class' });
            }
            return next();
        }).catch(() => res.status(404).json({ message: 'Teacher or subject not found' }));
}, updateTeacherSubject);
router.post('/TeacherAttendance/:id', requireRoles('Admin'), modelScope(Teacher, { roles: ['Admin'], kind: 'teacher' }), teacherAttendance);

// Timetable
router.post('/Timetable', requireRoles('Admin'), bindSchool, (req, res, next) => {
    Promise.all([Sclass.findById(req.body.sclass), Subject.findById(req.body.subject)])
        .then(([classDoc, subject]) => {
            if (!classDoc || !subject) return res.status(404).json({ message: 'Class or subject not found' });
            if (String(classDoc.school) !== String(req.authUser._id) || String(subject.school) !== String(req.authUser._id) || String(subject.sclassName) !== String(classDoc._id)) {
                return res.status(403).json({ message: 'Timetable class or subject is outside this school' });
            }
            req.body.school = req.authUser._id;
            req.body.teacher = subject.teacher;
            return next();
        }).catch(() => res.status(404).json({ message: 'Class or subject not found' }));
}, addTimetableItem);
router.get('/Timetable/Class/:id', classRecord, getTimetableByClass);
router.get('/Timetable/School/:id', schoolScope('id'), getTimetableBySchool);
router.delete('/Timetable/:id', timetableRecord, deleteTimetableItem);

// Notifications
router.post('/Notification', requireRoles('Admin'), bindSchool, createNotification);
router.get('/Notifications/:schoolId', schoolScope('schoolId', ['Admin', 'Teacher', 'Student']), (req, _res, next) => { req.query.role = req.authRole; next(); }, getNotifications);
router.put('/Notification/read/:id', notificationRecord, (req, _res, next) => { req.body.userId = req.authUser._id; next(); }, markNotificationRead);

// Notices
router.post('/NoticeCreate', requireRoles('Admin'), bindSchool, noticeCreate);
router.get('/NoticeList/:id', schoolScope('id', ['Admin', 'Teacher', 'Student']), noticeList);
router.delete('/Notices/:id', schoolScope('id'), deleteNotices);
router.delete('/Notice/:id', noticeRecord, deleteNotice);
router.put('/Notice/:id', noticeRecord, safeSelfUpdate(['title', 'details', 'date']), updateNotice);

// Complaints
router.post('/ComplainCreate', requireRoles('Teacher', 'Student'), ownIdentity, complainCreate);
router.get('/ComplainList/:id', schoolScope('id'), complainList);

// Classes
router.post('/SclassCreate', requireRoles('Admin'), bindSchool, sclassCreate);
router.get('/SclassList/:id', schoolScope('id'), sclassList);
router.get('/Sclass/:id', classRecord, getSclassDetail);
router.get('/Sclass/Students/:id', classRoster, getSclassStudents);
router.delete('/Sclasses/:id', schoolScope('id'), deleteSclasses);
router.delete('/Sclass/:id', classAdmin, deleteSclass);

// Subjects
router.post('/SubjectCreate', requireRoles('Admin'), bindSchool, (req, res, next) => {
    if (!Array.isArray(req.body.subjects) || req.body.subjects.length === 0 || req.body.subjects.length > 100 || req.body.subjects.some((subject) => !subject || typeof subject.subName !== 'string' || !subject.subName.trim() || typeof subject.subCode !== 'string' || !subject.subCode.trim() || !/^\d+$/.test(String(subject.sessions)) || Number(subject.sessions) <= 0)) {
        return res.status(400).json({ message: 'Provide 1–100 valid subjects with positive session counts' });
    }
    Sclass.findById(req.body.sclassName).then((classDoc) => {
        if (!classDoc) return res.status(404).json({ message: 'Class not found' });
        if (String(classDoc.school) !== String(req.authUser._id)) return res.status(403).json({ message: 'Class is outside this school' });
        return next();
    }).catch(() => res.status(404).json({ message: 'Class not found' }));
}, subjectCreate);
router.get('/AllSubjects/:id', schoolScope('id'), allSubjects);
router.get('/ClassSubjects/:id', classRecord, classSubjects);
router.get('/FreeSubjectList/:id', classAdmin, freeSubjectList);
router.get('/Subject/:id', subjectRecord, getSubjectDetail);
router.delete('/Subject/:id', requireRoles('Admin'), modelScope(Subject, { roles: ['Admin'], kind: 'subject' }), deleteSubject);
router.delete('/Subjects/:id', schoolScope('id'), deleteSubjects);
router.delete('/SubjectsClass/:id', classAdmin, deleteSubjectsByClass);

module.exports = router;
